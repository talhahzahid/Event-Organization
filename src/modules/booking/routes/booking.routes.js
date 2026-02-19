import express from "express";
import { reserveBookingController } from "../controller/booking.controller.js";
import validate from "../../../middleware/validate.js";
import { bookingSchema } from "../../../schema/bookingSchema.js";

const router = express.Router();

router.post("/bookings", reserveBookingController);

export default router;
