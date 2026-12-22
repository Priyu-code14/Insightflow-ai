import { cookies } from "next/headers";
import { cache } from "react";
import { getAuthed } from "@/lib/auth/server";
import { aiFacts, rangeView, summarise } from "@/lib/metrics";

export const getContext = cache(async () => {
  const { supabase, user } = await getAuthed();
  if (!supabase || !user) return null;
  const { data: rows } = await supabase.from("workspace_members").select("workspace_id, role").eq("user_id", user.id);
  const chosen = (await cookies()).get("workspace")?.value;
  // Default to your own workspace, so being added elsewhere never switches your view.
  const data = rows?.find((r) => r.workspace_id === chosen) ?? rows?.find((r) => r.role === "owner") ?? rows?.[0];
  if (!data) return null;
  return { supabase, userId: user.id, email: user.email, role: data.role as string, memberships: rows!.map((r) => r.workspace_id as string), workspaceId: data.workspace_id as string, canUseAi: data.role !== "viewer" };
});

export type Context = NonNullable<Awaited<ReturnType<typeof getContext>>>;

export async function getSummary({ supabase, workspaceId }: Context) {
  const { data, error } = await supabase.from("daily_metrics").select("date, total_users, new_users, revenue")
    .eq("workspace_id", workspaceId).order("date", { ascending: false }).limit(180);
  if (error) throw new Error("Could not load metrics");
  return { ...summarise(data), facts: aiFacts(data) };
}

export async function getRange({ supabase, workspaceId }: Context, days: number) {
  const { data, error } = await supabase.from("daily_metrics").select("date, total_users, new_users, revenue")
    .eq("workspace_id", workspaceId).order("date", { ascending: false }).limit(days * 2);
  if (error) throw new Error("Could not load metrics");
  return rangeView(data, days);
}
