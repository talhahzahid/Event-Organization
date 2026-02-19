import { z } from "zod";

export const bookingSchema = z.object({
  body: z.object({
    user_id: z.string().min(1, "User id is required"),
    event_id: z.string().min(1, "Event id is required"),
    bookedTicket: z.string().min(1, "Booked ticket count is required"),
  }),
});
