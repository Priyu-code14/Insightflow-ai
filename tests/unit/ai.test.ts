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
