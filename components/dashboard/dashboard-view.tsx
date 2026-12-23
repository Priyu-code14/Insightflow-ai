import { FolderKanban, TrendingDown, TrendingUp, Users, Wallet } from "lucide-react";
import Link from "next/link";
import { NewUsersChart } from "@/components/charts/new-users-chart";
import { RoleDonut } from "@/components/charts/role-donut";
import { TrendChart } from "@/components/charts/trend-chart";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { addProject } from "@/lib/actions/workspace";
import type { RangeSummary } from "@/lib/metrics";
import { RangeFilter } from "./range-filter";
import { StatCard } from "./stat-card";

type Props = {
  days: number;
  summary: RangeSummary;
  projects: number;
  activities: { id: string; action: string }[];
  roles: { role: string; count: number }[];
  reports: { id: string; title: string | null; created_at: string; is_demo: boolean }[];
  canAddProject: boolean;
};

export function DashboardView({ days, summary, projects, activities, roles, reports, canAddProject }: Props) {
  const { growth, periods } = summary;
  return (
    <>
      <PageHeader title="Dashboard" note="Sample data from your workspace." />
      <RangeFilter path="/dashboard" days={days} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Total users" value={summary.users.toLocaleString("en-US")} trend={periods.map((p) => p.users)} />
        <StatCard icon={Wallet} label={`Revenue (${days} days)`} value={`$${summary.revenue.toLocaleString("en-US")}`} trend={periods.map((p) => p.revenue)} />
        <StatCard
          icon={growth !== null && growth < 0 ? TrendingDown : TrendingUp}
          label="Growth rate"
          value={growth === null ? "N/A" : `${growth.toFixed(1)}%`}
          tone={growth === null ? undefined : growth < 0 ? "danger" : "success"}
        />
        <StatCard icon={FolderKanban} label="Active projects" value={String(projects)} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2"><TrendChart title="Revenue" dataKey="revenue" data={periods} /></div>
        <RoleDonut data={roles} />
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <div className="min-w-0 lg:col-span-2"><NewUsersChart data={periods} /></div>
        <Card>
          <h2 className="mb-4 font-semibold">Recent activity</h2>
          {activities.length === 0 && <p className="text-sm text-muted">No activity yet.</p>}
          <ul className="space-y-3 text-sm text-muted">{activities.map((a) => <li key={a.id}>{a.action}</li>)}</ul>
        </Card>
      </div>
      <div className="mt-4 grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <h2 className="mb-2 font-semibold">Recent reports</h2>
          {reports.length === 0 && <p className="text-sm text-muted">No reports yet.</p>}
          <ul className="divide-y divide-border text-sm">
            {reports.map((r) => (
              <li key={r.id} className="flex justify-between gap-3 py-2">
                <span className="truncate">{r.title ?? "Untitled report"}</span>
                <span className="shrink-0 text-muted">{r.created_at.slice(0, 10)} · {r.is_demo ? "Demo" : "AI"}</span>
              </li>
            ))}
          </ul>
          <Link href="/dashboard/reports" className="mt-3 inline-block text-sm text-primary">View all reports</Link>
        </Card>
        {canAddProject && (
          <Card>
            <h2 className="mb-4 font-semibold">Add a project</h2>
            <form action={addProject} className="flex gap-2">
              <input name="name" required minLength={2} maxLength={80} aria-label="New project name" placeholder="Project name" className="h-10 min-w-0 flex-1 rounded-control border border-border bg-background px-3 text-sm" />
              <Button type="submit">Add</Button>
            </form>
          </Card>
        )}
      </div>
    </>
  );
}
