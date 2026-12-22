import Link from "next/link";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { addMember, changeMember } from "@/lib/actions/workspace";
import { queryMembers } from "@/lib/members";
import { getContext } from "@/services/workspace";

const field = "h-10 rounded-control border border-border bg-background px-3 text-sm";
const roles = ["admin", "analyst", "viewer"].map((r) => <option key={r} value={r}>{r}</option>);

export default async function UsersPage({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const context = await getContext();
  if (!context) return <p>No workspace is linked to this account.</p>;
  const { q = "", sort = "name", page = "1", message } = await searchParams;
  const { data } = await context.supabase.from("workspace_members").select("user_id, role, profiles(full_name)").eq("workspace_id", context.workspaceId);
  const members = (data ?? []).map((row) => {
    const profile = row.profiles as unknown as { full_name: string } | null;
    return { id: row.user_id as string, role: row.role as string, name: profile?.full_name || "Unnamed" };
  });
  const view = queryMembers(members, q, sort, Number(page));
  const canManage = ["owner", "admin"].includes(context.role);
  const link = (n: number) => `?${new URLSearchParams({ q, sort, page: String(n) })}`;

  return (
    <>
      <PageHeader title="Users" note="Members of this workspace." />
      <p role="status" className="mb-3 text-sm">{message}</p>
      <form className="mb-4 flex flex-wrap gap-2">
        <input name="q" defaultValue={q} aria-label="Search by name" placeholder="Search by name" className={field} />
        <select name="sort" defaultValue={sort} aria-label="Sort by" className={field}><option value="name">Sort by name</option><option value="role">Sort by role</option></select>
        <Button type="submit">Apply</Button>
      </form>
      <Card>
        {view.rows.length === 0 && <p className="text-muted">No members match.</p>}
        <ul className="divide-y divide-border">
          {view.rows.map((m) => (
            <li key={m.id} className="flex flex-wrap items-center justify-between gap-2 py-3">
              <span>{m.name} <span className="text-sm text-muted">({m.role})</span></span>
              {canManage && m.role !== "owner" && (
                <form action={changeMember} className="flex gap-2">
                  <input type="hidden" name="id" value={m.id} />
                  <select name="role" defaultValue={m.role} aria-label={`Role for ${m.name}`} className={field}>{roles}</select>
                  <Button type="submit">Save</Button>
                  <Button type="submit" name="intent" value="remove" variant="ghost">Remove</Button>
                </form>
              )}
            </li>
          ))}
        </ul>
        <nav aria-label="Pages" className="mt-4 flex items-center gap-4 text-sm">
          {view.page > 1 && <Link href={link(view.page - 1)}>Previous</Link>}
          <span>Page {view.page} of {view.pages}</span>
          {view.page < view.pages && <Link href={link(view.page + 1)}>Next</Link>}
        </nav>
      </Card>
      {canManage && (
        <form action={addMember} className="mt-4 flex flex-wrap gap-2">
          <input name="email" type="email" required aria-label="Member email" placeholder="Email of an existing account" className={field} />
          <select name="role" aria-label="New member role" defaultValue="viewer" className={field}>{roles}</select>
          <Button type="submit">Add member</Button>
        </form>
      )}
    </>
  );
}
