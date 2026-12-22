import { describe, expect, it } from "vitest";
import { summarise } from "@/lib/metrics";
import { reportSchema } from "@/services/ai";

describe("metrics and report checks", () => {
  it("compares 30-day periods", () => {
    const rows = Array.from({ length: 60 }, (_, i) => ({ date: "2026-12-01", total_users: 100 - i, revenue: i < 30 ? "110" : "100" }));
    const result = summarise(rows);
    expect(result.revenue).toBe(3300);
    expect(result.growth).toBeCloseTo(10);
    expect(result.users).toBe(100);
  });

  it("handles no data", () => {
    expect(summarise([])).toMatchObject({ revenue: 0, growth: null, periods: [] });
  });

  it("rejects a malformed AI report", () => {
    expect(reportSchema.safeParse({ title: "x" }).success).toBe(false);
  });
});

describe("withRetry", () => {
  it("retries a busy service and then succeeds", async () => {
    const { withRetry } = await import("@/services/ai");
    let calls = 0;
    const result = await withRetry(async () => { if (++calls < 3) throw Object.assign(new Error("busy"), { status: 503 }); return "ok"; }, 0);
    expect([result, calls]).toEqual(["ok", 3]);
  });

  it("does not retry other errors, and gives up after 3 tries", async () => {
    const { withRetry } = await import("@/services/ai");
    let bad = 0;
    await expect(withRetry(async () => { bad++; throw Object.assign(new Error("bad key"), { status: 400 }); }, 0)).rejects.toThrow("bad key");
    let busy = 0;
    await expect(withRetry(async () => { busy++; throw Object.assign(new Error("busy"), { status: 503 }); }, 0)).rejects.toThrow("busy");
    expect([bad, busy]).toEqual([1, 3]);
  });
});
