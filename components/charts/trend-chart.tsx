"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/card";
import { monthly } from "@/lib/sample-data";

export function TrendChart({ title, dataKey }: { title: string; dataKey: "revenue" | "users" }) {
  const first = monthly[0]?.[dataKey];
  const last = monthly.at(-1)?.[dataKey];
  return (
    <Card>
      <h2 className="mb-4 font-semibold">{title}</h2>
      <p className="sr-only">{`${title} went from ${first} in July to ${last} in December.`}</p>
      <div className="h-64" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={monthly}>
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" stroke="var(--muted)" fontSize={12} />
            <YAxis stroke="var(--muted)" fontSize={12} />
            <Tooltip contentStyle={{ background: "var(--surface)", borderColor: "var(--border)" }} />
            <Area dataKey={dataKey} stroke="var(--primary)" fill="var(--primary)" fillOpacity={0.15} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
