import { TrendChart } from "@/components/charts/trend-chart";
import { PageHeader } from "@/components/layout/page-header";
import { getContext, getSummary } from "@/services/workspace";

export default async function AnalyticsPage() {
  const context = await getContext();
  if (!context) return <p>No workspace is linked to this account.</p>;
  const { periods } = await getSummary(context);
  return (
    <>
      <PageHeader title="Analytics" note="Sample data from your workspace. Filters and comparisons arrive in Phase 6." />
      <div className="grid gap-4 lg:grid-cols-2">
        <TrendChart title="Revenue" dataKey="revenue" data={periods} />
        <TrendChart title="Users" dataKey="users" data={periods} />
      </div>
    </>
  );
}
