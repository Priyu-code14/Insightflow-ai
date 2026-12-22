import { growthRate } from "./sample-data";

export type MetricRow = { date: string; total_users: number; new_users?: number; revenue: number | string };
export type Period = { month: string; revenue: number; users: number; newUsers: number };

/** Rows must be newest first. Uses 30-day periods so part-months do not distort growth. */
export function summarise(rows: MetricRow[]) {
  const periods: Period[] = [];
  for (let i = 0; i < rows.length; i += 30) {
    const chunk = rows.slice(i, i + 30);
    periods.unshift({
      month: chunk[0]!.date.slice(5),
      revenue: Math.round(chunk.reduce((sum, row) => sum + Number(row.revenue), 0)),
      users: chunk[0]!.total_users,
      newUsers: chunk.reduce((sum, row) => sum + (row.new_users ?? 0), 0),
    });
  }
  const current = periods.at(-1);
  const previous = periods.at(-2);
  return {
    periods,
    users: current?.users ?? 0,
    revenue: current?.revenue ?? 0,
    growth: current && previous ? growthRate(current.revenue, previous.revenue) : null,
  };
}

export const parseDays = (value: unknown) => (value === "90" ? 90 : value === "180" ? 180 : 30);

/** Totals for the latest `days` rows against the `days` before them. Rows are newest first. */
export function rangeView(rows: MetricRow[], days: number) {
  const total = (list: MetricRow[]) => Math.round(list.reduce((sum, row) => sum + Number(row.revenue), 0));
  const window = rows.slice(0, days);
  const before = rows.slice(days, days * 2);
  const size = days === 30 ? 1 : days === 90 ? 7 : 30;
  const periods: Period[] = [];
  for (let i = 0; i < window.length; i += size) {
    const chunk = window.slice(i, i + size);
    periods.unshift({ month: chunk[0]!.date.slice(5), revenue: total(chunk), users: chunk[0]!.total_users, newUsers: chunk.reduce((sum, row) => sum + (row.new_users ?? 0), 0) });
  }
  const revenue = total(window);
  const previous = before.length === days ? total(before) : null;
  return { periods, revenue, previous, users: window[0]?.total_users ?? 0, growth: previous === null ? null : growthRate(revenue, previous) };
}

/** Totals calculated in code, so the AI looks figures up instead of adding them. Rows are newest first. */
export function aiFacts(rows: MetricRow[]) {
  const sum = (days: number) => Math.round(rows.slice(0, days).reduce((total, row) => total + Number(row.revenue), 0));
  const revenue_totals: Record<string, number> = {};
  for (const days of [30, 60, 90, 120, 150, 180]) if (rows.length >= days) revenue_totals[`last_${days}_days`] = sum(days);
  const growth = rows.length >= 60 ? growthRate(sum(30), sum(60) - sum(30)) : null;
  return { latest_total_users: rows[0]?.total_users ?? 0, revenue_totals, growth_last_30_vs_previous_30_percent: growth === null ? null : Number(growth.toFixed(2)) };
}

export type RangeSummary = ReturnType<typeof rangeView>;
