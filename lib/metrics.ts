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
