import Stripe from "stripe";
import Booking from "../modules/booking/model/booking.model.js";
import dotenv from "dotenv";
dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const handleStripeWebhook = async (req, res) => {
  console.log("i check confirmation");
  const sig = req.headers["stripe-signature"];
  let event;
  try {
    event = stripe.webhooks.constructEvent(
      req.body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET,
    );
  } catch (err) {
    console.log(`⚠️ Webhook Error: ${err.message}`);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  if (event.type === "payment_intent.succeeded") {
    const paymentIntent = event.data.object;

    const bookingId = paymentIntent.metadata.booking_id;

    if (bookingId) {
      await Booking.update(
        { status: "CONFIRMED" },
        { where: { id: bookingId } },
      );
      console.log(`✅ Booking ${bookingId} Paid & Confirmed!`);
    }
  }
  res.json({ received: true });
};
