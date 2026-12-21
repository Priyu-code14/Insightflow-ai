import { redirect } from "next/navigation";
import type { ReactNode } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { Button } from "@/components/ui/button";
import { logout } from "@/lib/auth/actions";
import { createClient } from "@/lib/auth/server";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const supabase = await createClient();
  const user = supabase ? (await supabase.auth.getUser()).data.user : null;
  if (!supabase || !user) redirect("/login");
  const { data } = await supabase.from("workspaces").select("name").limit(1).maybeSingle();

  return (
    <AppShell
      actions={
        <>
          <span className="truncate text-sm text-muted">{data?.name ?? "No workspace"} · {user.email}</span>
          <form action={logout}><Button type="submit" variant="ghost">Log out</Button></form>
        </>
      }
    >
      {children}
    </AppShell>
  );
}
