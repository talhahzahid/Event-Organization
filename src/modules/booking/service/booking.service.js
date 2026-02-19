import Stripe from "stripe";
import sequelize from "../../../config/database.js";
import Booking from "../../booking/model/booking.model.js";
import User from "../../user/models/user.model.js";
import Event from "../../event/model/event.model.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const reserveBookingService = async (bookingData) => {
  const { user_id, event_id, bookedTicket, totalAmount } = bookingData;
  const user = await User.findOne({
    where: { id: user_id },
  });
  const userInfo = {
    name: user?.name,
    email: user?.email,
  };
  console.log(userInfo, "user information");
  // return;
  const ticketCount = parseInt(bookedTicket, 10);
  if (!ticketCount || ticketCount <= 0) {
    const error = new Error("Invalid ticket quantity");
    error.statusCode = 400;
    throw error;
  }

  const finalAmount = parseFloat(totalAmount);
  if (!finalAmount || isNaN(finalAmount)) {
    const error = new Error("Invalid total amount");
    error.statusCode = 400;
    throw error;
  }

  const t = await sequelize.transaction();

  // decrement available slot
  await Event.decrement("availableSlots", {
    by: parseInt(bookedTicket, 10),
    where: { id: event_id },
  });

  // create booking
  try {
    const newBooking = await Booking.create(
      {
        user_id,
        userName: userInfo?.name,
        email: userInfo?.email,
        event_id,
        bookedTicket: ticketCount.toString(),
        totalAmount: finalAmount,
        status: "PENDING",
        expiresAt: new Date(Date.now() + 15 * 60 * 1000),
      },
      { transaction: t },
    );

    // stripe payment
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(finalAmount * 100),
      currency: "pkr",
      metadata: {
        booking_id: newBooking.id,
        user_id: user_id,
      },
    });

    // 4. Update Payment Intent ID
    newBooking.paymentIntentId = paymentIntent.id;
    await newBooking.save({ transaction: t });
    await t.commit();

    return {
      success: true,
      booking: newBooking,
      clientSecret: paymentIntent.client_secret,
    };
  } catch (error) {
    await t.rollback();
    console.error("Payment Service Error:", error);
    throw error;
  }
};
