import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/auth/actions";
import { switchWorkspace } from "@/lib/actions/workspace";
import { getAuthed } from "@/lib/auth/server";
import { getContext } from "@/services/workspace";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const { supabase, user } = await getAuthed();
  if (!supabase || !user) redirect("/login");
  const context = await getContext();
  const { data } = await supabase.from("workspaces").select("id, name, created_by").order("name");

  return (
    <AppShell
      actions={
        <>
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full bg-linear-to-br from-primary to-primary-2 text-sm font-semibold text-primary-foreground">{(user.email ?? "?").charAt(0).toUpperCase()}</span>
          {(data?.length ?? 0) > 1 ? (
            <form action={switchWorkspace} className="flex gap-1">
              <select key={context?.workspaceId} name="workspace" aria-label="Workspace" defaultValue={context?.workspaceId} className="h-10 min-w-0 rounded-control border border-border bg-surface text-sm">
                {data!.map((w) => <option key={w.id} value={w.id}>{w.name}{w.created_by === user.id ? " (yours)" : " (shared)"}</option>)}
              </select>
              <Button type="submit" variant="ghost">Switch</Button>
            </form>
          ) : (
            <span className="truncate text-sm text-muted">{data?.[0]?.name ?? "No workspace"}</span>
          )}
          <form action={logout}><Button type="submit" variant="ghost">Log out</Button></form>
        </>
      }
    >
      {children}
    </AppShell>
  );
}
