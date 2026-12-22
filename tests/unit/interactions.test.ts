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
