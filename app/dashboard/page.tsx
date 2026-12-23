import { DashboardView } from "@/components/dashboard/dashboard-view";
import { parseDays } from "@/lib/metrics";
import { getContext, getRange } from "@/services/workspace";

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  const days = parseDays((await searchParams).days);
  const context = await getContext();
  if (!context) return <p>No workspace is linked to this account.</p>;
  const [summary, projects, activities, members, reports] = await Promise.all([
    getRange(context, days),
    context.supabase.from("projects").select("id", { count: "exact", head: true }).eq("workspace_id", context.workspaceId).eq("status", "active"),
    context.supabase.from("activities").select("id, action").eq("workspace_id", context.workspaceId).order("created_at", { ascending: false }).limit(5),
    context.supabase.from("workspace_members").select("role").eq("workspace_id", context.workspaceId),
    context.supabase.from("reports").select("id, created_at, is_demo, title:content->>title").eq("workspace_id", context.workspaceId).order("created_at", { ascending: false }).limit(4),
  ]);
  const counts: Record<string, number> = {};
  for (const m of members.data ?? []) counts[m.role as string] = (counts[m.role as string] ?? 0) + 1;
  const roles = ["owner", "admin", "analyst", "viewer"].filter((r) => counts[r]).map((role) => ({ role, count: counts[role]! }));
  return <DashboardView days={days} summary={summary} projects={projects.count ?? 0} activities={activities.data ?? []} roles={roles} reports={(reports.data ?? []) as { id: string; title: string | null; created_at: string; is_demo: boolean }[]} canAddProject={context.role !== "viewer"} />;
}
