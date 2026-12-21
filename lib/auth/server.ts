import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { parseEnv } from "@/lib/env";

/** Returns null when Supabase keys are missing, so callers can fail closed. */
export async function createClient() {
  const store = await cookies();
  const env = parseEnv(process.env);
  if (!env.NEXT_PUBLIC_SUPABASE_URL || !env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY) return null;
  return createServerClient(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Server Components cannot set cookies; proxy.ts refreshes the session.
        }
      },
    },
  });
}
