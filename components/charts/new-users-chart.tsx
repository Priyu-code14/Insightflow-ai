"use client";

import { useId } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/card";
import type { Period } from "@/lib/metrics";

export function NewUsersChart({ data }: { data: Period[] }) {
  const gid = `b${useId().replace(/:/g, "")}`;
  const total = data.reduce((sum, p) => sum + p.newUsers, 0);
  return (
    <Card>
      <h2 className="mb-4 font-semibold">New users</h2>
      <p className="sr-only">{`${total} new users in the selected period.`}</p>
      <div className="h-64" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} accessibilityLayer={false}>
            <defs>
              <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--accent)" />
                <stop offset="100%" stopColor="var(--primary)" />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" stroke="var(--muted)" fontSize={12} />
            <YAxis stroke="var(--muted)" fontSize={12} />
            <Tooltip cursor={{ fill: "var(--border)" }} contentStyle={{ background: "var(--surface)", borderColor: "var(--border)" }} />
            <Bar dataKey="newUsers" name="New users" fill={`url(#${gid})`} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
