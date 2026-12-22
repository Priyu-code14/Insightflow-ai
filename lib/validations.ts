import { z } from "zod";

export const profileSchema = z.object({
  full_name: z.string().trim().min(2, "Enter at least 2 characters").max(80),
  email_notifications: z.boolean(),
});
export type Profile = z.infer<typeof profileSchema>;
