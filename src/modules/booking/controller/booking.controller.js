import { reserveBookingService } from "../service/booking.service.js";

export const reserveBookingController = async (req, res) => {
  console.log(req.body, "data");
  try {
    const result = await reserveBookingService(req.body);
    console.log(result, "result");
    return res.status(201).json({
      message: "Booking Created Successfully",
      data: result,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      message: error.message || "Internal Server Error",
    });
  }
};
