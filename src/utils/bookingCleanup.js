import cron from "node-cron";
import Booking from "../modules/booking/model/booking.model.js";
import Event from "../modules/event/model/event.model.js";
import { Op } from "sequelize";

cron.schedule("* * * * *", async () => {
  console.log("running cron jon for background");
  const now = new Date();

  // check where time less than now time

  const expiredBookings = await Booking.findAll({
    where: {
      status: "PENDING",
      expiresAt: { [Op.lt]: now },
    },
  });

  // revert status expired

  for (let booking of expiredBookings) {
    booking.status = "EXPIRED";
    await booking.save();

    // revert all ticket back

    await Event.increment("availableSlots", {
      by: parseInt(booking.bookedTicket),
      where: { id: booking.event_id },
    });
  }
});
