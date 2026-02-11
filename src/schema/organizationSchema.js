import z from "zod";

export const organizationSchema = z.object({
  body: z.object({
    name: z.string().min(3, "Organization name is required"),
    slug: z.string().min(3, "Slug is required"),
    description: z.string().min(3, "Description name is required"),
    ownerId: z.string().min(1, "Owner id is missing"),
  }),
});
