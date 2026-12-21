import { TrendChart } from "@/components/charts/trend-chart";
import { PageHeader } from "@/components/layout/page-header";

export default function AnalyticsPage() {
  return (
    <>
      <PageHeader title="Analytics" note="Sample data. Filters and comparisons arrive in Phase 6." />
      <div className="grid gap-4 lg:grid-cols-2">
        <TrendChart title="Revenue" dataKey="revenue" />
        <TrendChart title="Users" dataKey="users" />
      </div>
    </>
  );
}
