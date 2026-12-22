import { describe, expect, it } from "vitest";
import { toCsv } from "@/lib/export";
import { queryMembers } from "@/lib/members";
import { rangeView } from "@/lib/metrics";
import { profileSchema } from "@/lib/validations";

const members = Array.from({ length: 7 }, (_, i) => ({ id: String(i), name: `User ${i}`, role: "viewer" }));

describe("Phase 6", () => {
  it("searches and paginates members", () => {
    expect(queryMembers(members, "", "name", 2).rows).toHaveLength(2);
    expect(queryMembers(members, "user 3", "name", 9)).toMatchObject({ page: 1, pages: 1 });
  });
  it("has no growth without a full previous period", () => {
    const rows = Array.from({ length: 180 }, () => ({ date: "2026-12-01", total_users: 1, revenue: 10 }));
    expect(rangeView(rows, 180).growth).toBeNull();
    expect(rangeView(rows, 30)).toMatchObject({ revenue: 300, previous: 300, growth: 0 });
  });
  it("neutralises spreadsheet formulas", () => {
    expect(toCsv({ title: "=1+1", summary: "ok", highlights: [], recommendations: [] })).toContain(`"'=1+1"`);
  });
  it("rejects a short name", () => {
    expect(profileSchema.safeParse({ full_name: "a", email_notifications: true }).success).toBe(false);
  });
});

describe("AI facts", () => {
  it("calculates totals in code (regression: model once added 4 periods wrongly)", async () => {
    const { aiFacts } = await import("@/lib/metrics");
    const rows = Array.from({ length: 180 }, (_, d) => ({ date: "2026-12-01", total_users: 1300 - d * 3, revenue: 1500 + (180 - d) * 6 + (d % 7) * 40 }));
    const facts = aiFacts(rows);
    expect(facts.revenue_totals.last_120_days).toBe(281040);
    expect(facts.revenue_totals.last_180_days).toBe(389140);
    expect(facts.latest_total_users).toBe(1300);
    expect(facts.growth_last_30_vs_previous_30_percent).toBeCloseTo(7.18, 2);
  });
});

describe("new users per period", () => {
  it("adds new users inside each period", async () => {
    const { rangeView } = await import("@/lib/metrics");
    const rows = Array.from({ length: 60 }, () => ({ date: "2026-12-01", total_users: 10, new_users: 2, revenue: 1 }));
    expect(rangeView(rows, 30).periods.reduce((sum, p) => sum + p.newUsers, 0)).toBe(60);
  });
});
