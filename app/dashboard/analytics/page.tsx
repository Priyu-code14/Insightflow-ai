import { RangeFilter } from "@/components/dashboard/range-filter";
import { parseDays } from "@/lib/metrics";
import { StatCard } from "@/components/dashboard/stat-card";
import { History, Wallet } from "lucide-react";
import { TrendChart } from "@/components/charts/trend-chart";
import { PageHeader } from "@/components/layout/page-header";
import { getContext, getRange } from "@/services/workspace";

export default async function AnalyticsPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const days = parseDays((await searchParams).days);
  const context = await getContext();
  if (!context) return <p>No workspace is linked to this account.</p>;
  const { periods, revenue, previous } = await getRange(context, days);
  return (
    <>
      <PageHeader title="Analytics" note="Sample data from your workspace." />
      <RangeFilter path="/dashboard/analytics" days={days} />
      <div className="mb-4 grid gap-4 sm:grid-cols-2">
        <StatCard icon={Wallet} label={`Revenue, last ${days} days`} value={`$${revenue.toLocaleString("en-US")}`} />
        <StatCard icon={History} label={`Previous ${days} days`} value={previous === null ? "Not enough data" : `$${previous.toLocaleString("en-US")}`} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <TrendChart title="Revenue" dataKey="revenue" data={periods} />
        <TrendChart title="Users" dataKey="users" data={periods} />
      </div>
    </>
  );
}
