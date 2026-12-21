import { z } from "zod";

const email = z.email("Enter a valid email address");
const password = z.string().min(8, "Password needs at least 8 characters").max(72);

export const schemas = {
  login: z.object({ email, password: z.string().min(1, "Enter your password") }),
  signup: z.object({ name: z.string().trim().min(2, "Enter your name").max(80), email, password }),
  forgot: z.object({ email }),
  reset: z.object({ password }),
};
