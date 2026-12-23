"use client";

import { useId } from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Card } from "@/components/ui/card";
import type { Period } from "@/lib/metrics";

export function TrendChart({ title, dataKey, data }: { title: string; dataKey: "revenue" | "users"; data: Period[] }) {
  const gid = `t${useId().replace(/:/g, "")}`;
  const first = data[0]?.[dataKey];
  const last = data.at(-1)?.[dataKey];
  return (
    <Card>
      <h2 className="mb-4 font-semibold">{title}</h2>
      <p className="sr-only">{`${title} went from ${first} in the first period to ${last} in the latest.`}</p>
      <div className="h-64" aria-hidden="true">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} accessibilityLayer={false}>
            <defs>
              <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="var(--primary)" stopOpacity={0.45} />
                <stop offset="100%" stopColor="var(--primary)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="var(--border)" vertical={false} />
            <XAxis dataKey="month" stroke="var(--muted)" fontSize={12} />
            <YAxis stroke="var(--muted)" fontSize={12} />
            <Tooltip contentStyle={{ background: "var(--surface)", borderColor: "var(--border)" }} />
            <Area dataKey={dataKey} stroke="var(--primary)" strokeWidth={2.5} fill={`url(#${gid})`} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
