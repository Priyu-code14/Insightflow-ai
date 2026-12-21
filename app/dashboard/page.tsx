import { TrendChart } from "@/components/charts/trend-chart";
import { StatCard } from "@/components/dashboard/stat-card";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { getContext, getSummary } from "@/services/workspace";

export default async function DashboardPage() {
  const context = await getContext();
  if (!context) return <p>No workspace is linked to this account.</p>;
  const [summary, projects, activities] = await Promise.all([
    getSummary(context),
    context.supabase.from("projects").select("id", { count: "exact", head: true }).eq("workspace_id", context.workspaceId).eq("status", "active"),
    context.supabase.from("activities").select("id, action").eq("workspace_id", context.workspaceId).order("created_at", { ascending: false }).limit(5),
  ]);
  return (
    <>
      <PageHeader title="Dashboard" note="Sample data from your workspace. Date filtering arrives in Phase 6." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total users" value={summary.users.toLocaleString("en-US")} />
        <StatCard label="Revenue (30 days)" value={`$${summary.revenue.toLocaleString("en-US")}`} />
        <StatCard label="Growth rate" value={summary.growth === null ? "N/A" : `${summary.growth.toFixed(1)}%`} />
        <StatCard label="Active projects" value={String(projects.count ?? 0)} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2"><TrendChart title="Revenue" dataKey="revenue" data={summary.periods} /></div>
        <Card>
          <h2 className="mb-4 font-semibold">Recent activity</h2>
          {!activities.data?.length && <p className="text-sm text-muted">No activity yet.</p>}
          <ul className="space-y-3 text-sm text-muted">{activities.data?.map((a) => <li key={a.id}>{a.action}</li>)}</ul>
        </Card>
      </div>
    </>
  );
}
