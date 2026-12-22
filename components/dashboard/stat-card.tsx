import type { LucideIcon } from "lucide-react";
import { Sparkline } from "@/components/charts/sparkline";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Props = { icon: LucideIcon; label: string; value: string; trend?: number[]; tone?: "success" | "danger" };

export function StatCard({ icon: Icon, label, value, trend, tone }: Props) {
  return (
    <Card className="transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <p className="text-sm text-muted">{label}</p>
        <span className="grid size-9 shrink-0 place-items-center rounded-control bg-primary/10 text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
      </div>
      <p className={cn("mt-2 text-3xl font-semibold", tone === "success" && "text-success", tone === "danger" && "text-danger")}>{value}</p>
      {trend && trend.length > 1 && <Sparkline data={trend} />}
    </Card>
  );
}
