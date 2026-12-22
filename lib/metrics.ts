import { growthRate } from "./sample-data";

export type MetricRow = { date: string; total_users: number; revenue: number | string };
export type Period = { month: string; revenue: number; users: number };

/** Rows must be newest first. Uses 30-day periods so part-months do not distort growth. */
export function summarise(rows: MetricRow[]) {
  const periods: Period[] = [];
  for (let i = 0; i < rows.length; i += 30) {
    const chunk = rows.slice(i, i + 30);
    periods.unshift({
      month: chunk[0]!.date.slice(5),
      revenue: Math.round(chunk.reduce((sum, row) => sum + Number(row.revenue), 0)),
      users: chunk[0]!.total_users,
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
    periods.unshift({ month: chunk[0]!.date.slice(5), revenue: total(chunk), users: chunk[0]!.total_users });
  }
  const revenue = total(window);
  const previous = before.length === days ? total(before) : null;
  return { periods, revenue, previous, users: window[0]?.total_users ?? 0, growth: previous === null ? null : growthRate(revenue, previous) };
}
