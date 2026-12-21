import { describe, expect, it } from "vitest";
import { isDemoMode, parseEnv } from "@/lib/env";

describe("parseEnv", () => {
  it("applies defaults when nothing is set", () => {
    const env = parseEnv({});
    expect(env.GEMINI_MODEL).toBe("gemini-3.8-flash");
    expect(env.AI_RATE_LIMIT_PER_MINUTE).toBe(5);
  });

  it("treats an empty key as demo mode", () => {
    expect(isDemoMode(parseEnv({ GEMINI_API_KEY: "" }))).toBe(true);
    expect(isDemoMode(parseEnv({ GEMINI_API_KEY: "test-value" }))).toBe(false);
  });

  it("rejects a secret key used as the publishable key", () => {
    expect(() => parseEnv({ NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "sb_secret_x" })).toThrow(
      "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY",
    );
  });

  it("does not leak values in error messages", () => {
    expect(() => parseEnv({ SUPABASE_SECRET_KEY: "private123" })).toThrow(
      /^Invalid environment variables: SUPABASE_SECRET_KEY$/,
    );
  });
});
