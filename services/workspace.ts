import { createClient } from "@/lib/auth/server";
import { summarise } from "@/lib/metrics";

export async function getContext() {
  const supabase = await createClient();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;
  if (!supabase || !user) return null;
  const { data } = await supabase.from("workspace_members").select("workspace_id, role").eq("user_id", user.id).limit(1).maybeSingle();
  if (!data) return null;
  return { supabase, userId: user.id, workspaceId: data.workspace_id as string, canUseAi: data.role !== "viewer" };
}

export type Context = NonNullable<Awaited<ReturnType<typeof getContext>>>;

export async function getSummary({ supabase, workspaceId }: Context) {
  const { data, error } = await supabase.from("daily_metrics").select("date, total_users, revenue")
    .eq("workspace_id", workspaceId).order("date", { ascending: false }).limit(180);
  if (error) throw new Error("Could not load metrics");
  return summarise(data);
}
