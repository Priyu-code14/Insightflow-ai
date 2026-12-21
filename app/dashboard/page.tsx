import { TrendChart } from "@/components/charts/trend-chart";
import { StatCard } from "@/components/dashboard/stat-card";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { activities, growthRate, monthly } from "@/lib/sample-data";

export default function DashboardPage() {
  const current = monthly.at(-1)!;
  const previous = monthly.at(-2)!;
  const growth = growthRate(current.revenue, previous.revenue);
  return (
    <>
      <PageHeader title="Dashboard" note="Sample data. Date filtering arrives in Phase 6." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total users" value={current.users.toLocaleString("en-US")} />
        <StatCard label="Revenue (Dec)" value={`$${current.revenue.toLocaleString("en-US")}`} />
        <StatCard label="Growth rate" value={growth === null ? "N/A" : `${growth.toFixed(1)}%`} />
        <StatCard label="Active projects" value="4" />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2"><TrendChart title="Revenue" dataKey="revenue" /></div>
        <Card>
          <h2 className="mb-4 font-semibold">Recent activity</h2>
          <ul className="space-y-3 text-sm text-muted">{activities.map((item) => <li key={item}>{item}</li>)}</ul>
        </Card>
      </div>
    </>
  );
}
