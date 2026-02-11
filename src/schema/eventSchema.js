import { z } from "zod";

const timeRegex = /^([01]\d|2[0-3]):([0-5]\d)$/;

export const eventSchema = z.object({
  body: z.object({
    title: z.string().min(5, "Title must be at least 5 characters"),

    description: z
      .string()
      .min(10, "Description must be at least 10 characters"),
    // date : z.string(),
    date: z.string().refine((val) => {
      const eventDate = new Date(val);
      const now = new Date();
      return !isNaN(eventDate.getTime()) && eventDate > now;
    }, "Event date must be a valid future date"),

    time: z.string().regex(timeRegex, "Time must be in HH:mm format (24-hour)"),

    location: z.string().min(3, "Location must be at least 3 characters"),

    category: z.enum(["Music", "Tech", "Workshop", "Business", "Other"], {
      required_error: "Category is required",
    }),

    totalCapacity: z
      .number()
      .int("Total capacity must be an integer")
      .positive("Total capacity must be greater than 0"),

    // availableSlots: z
    //   .number()
    //   .int("Available slots must be an integer")
    //   .nonnegative("Available slots cannot be negative"),

    availableSlots: z.string().optional(),

    ticketPrice: z.number().nonnegative("Ticket price cannot be negative"),

    orgId: z.string().uuid("Invalid organization ID"),

    createdBy: z.string().uuid("Invalid user ID"),
  }),
});
