import { DashboardView } from "@/components/dashboard/dashboard-view";
import { parseDays } from "@/lib/metrics";
import { getContext, getRange } from "@/services/workspace";

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const days = parseDays((await searchParams).days);
  const context = await getContext();
  if (!context) return <p>No workspace is linked to this account.</p>;
  const [summary, projects, activities] = await Promise.all([
    getRange(context, days),
    context.supabase.from("projects").select("id", { count: "exact", head: true }).eq("workspace_id", context.workspaceId).eq("status", "active"),
    context.supabase.from("activities").select("id, action").eq("workspace_id", context.workspaceId).order("created_at", { ascending: false }).limit(5),
  ]);
  return <DashboardView days={days} summary={summary} projects={projects.count ?? 0} activities={activities.data ?? []} canAddProject={context.role !== "viewer"} />;
}
