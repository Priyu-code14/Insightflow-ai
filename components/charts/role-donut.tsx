"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/card";

const colors: Record<string, string> = { owner: "var(--primary)", admin: "var(--accent)", analyst: "var(--warning)", viewer: "var(--muted)" };

export function RoleDonut({ data }: { data: { role: string; count: number }[] }) {
  const total = data.reduce((sum, d) => sum + d.count, 0);
  return (
    <Card>
      <h2 className="mb-2 font-semibold">Team by role</h2>
      <div className="relative h-44" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart accessibilityLayer={false}>
            <Pie rootTabIndex={-1} data={data} dataKey="count" nameKey="role" innerRadius="62%" outerRadius="92%" paddingAngle={3} stroke="none" isAnimationActive={false}>
              {data.map((d) => <Cell key={d.role} fill={colors[d.role] ?? "var(--muted)"} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <p className="absolute inset-0 grid place-items-center text-2xl font-semibold"><span className="text-center">{total}<small className="block text-xs font-normal text-muted">members</small></span></p>
      </div>
      <ul className="mt-3 grid grid-cols-2 gap-2 text-sm">
        {data.map((d) => (
          <li key={d.role} className="flex items-center gap-2"><span className="size-2.5 rounded-full" style={{ background: colors[d.role] ?? "var(--muted)" }} aria-hidden="true" />{d.role}: {d.count}</li>
        ))}
      </ul>
    </Card>
  );
}
