import { z } from "zod";

// An empty line such as KEY= in .env.local counts as "not set".
const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === "" ? undefined : value), schema.optional());

const serverSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: optional(z.url()),
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: optional(z.string().startsWith("sb_publishable_")),
  SUPABASE_SECRET_KEY: optional(z.string().startsWith("sb_secret_")),
  GEMINI_API_KEY: optional(z.string().min(1)),
  GEMINI_MODEL: z.string().min(1).default("gemini-3.8-flash"),
  AI_RATE_LIMIT_PER_MINUTE: z.coerce.number().int().positive().default(5),
  NEXT_PUBLIC_APP_URL: z.url().default("http://localhost:3000"),
});

export type ServerEnv = z.infer<typeof serverSchema>;

/** Server-only. Reports the names of bad variables, never their values. */
export function parseEnv(source: Record<string, string | undefined>): ServerEnv {
  const result = serverSchema.safeParse(source);
  if (!result.success) {
    const names = result.error.issues.map((issue) => issue.path.join(".")).join(", ");
    throw new Error(`Invalid environment variables: ${names}`);
  }
  return result.data;
}

export const isDemoMode = (env: ServerEnv): boolean => !env.GEMINI_API_KEY;
