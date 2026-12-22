"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { profileSchema, type Profile } from "@/lib/validations";
import { getContext } from "@/services/workspace";

const uuid = z.guid();
const role = z.enum(["admin", "analyst", "viewer"]);
const back = (message: string) => redirect(`/dashboard/users?message=${encodeURIComponent(message)}`);

async function manager() {
  const context = await getContext();
  if (!context) redirect("/login");
  if (!["owner", "admin"].includes(context.role)) back("Only owners and admins can manage members.");
  return context;
}

export async function addMember(form: FormData) {
  const context = await manager();
  const input = z.object({ email: z.email(), role }).safeParse(Object.fromEntries(form));
  if (!input.success) back("Enter a valid email and role.");
  const { data, error } = await context.supabase.rpc("add_member", { ws: context.workspaceId, member_email: input.data!.email, member_role: input.data!.role });
  back(!error && data ? "Member added." : "Could not add. They need an account and must not already be a member.");
}

export async function changeMember(form: FormData) {
  const context = await manager();
  const id = uuid.safeParse(form.get("id"));
  const next = role.safeParse(form.get("role"));
  const remove = form.get("intent") === "remove";
  if (!id.success || (!remove && !next.success)) back("Invalid request.");
  const table = context.supabase.from("workspace_members");
  const query = remove ? table.delete() : table.update({ role: next.data });
  const { data } = await query.eq("workspace_id", context.workspaceId).eq("user_id", id.data!).select();
  back(data?.length ? "Saved." : "Not allowed.");
}

export async function addProject(form: FormData) {
  const context = await getContext();
  const name = z.string().trim().min(2).max(80).safeParse(form.get("name"));
  if (context && name.success) await context.supabase.from("projects").insert({ workspace_id: context.workspaceId, name: name.data });
  revalidatePath("/dashboard");
}

export async function switchWorkspace(form: FormData) {
  const context = await getContext();
  const id = String(form.get("workspace"));
  if (context?.memberships.includes(id)) (await cookies()).set("workspace", id, { httpOnly: true, sameSite: "lax", path: "/" });
  redirect("/dashboard");
}

export async function saveProfile(input: Profile) {
  const context = await getContext();
  const parsed = profileSchema.safeParse(input);
  if (!context || !parsed.success) return "Check the form and try again.";
  const { error } = await context.supabase.from("profiles").update(parsed.data).eq("id", context.userId);
  return error ? "Could not save." : "Saved.";
}
