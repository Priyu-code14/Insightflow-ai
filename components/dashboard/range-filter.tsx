import Link from "next/link";
import { Button } from "@/components/ui/button";

export function RangeFilter({ path, days }: { path: string; days: number }) {
  return (
    <nav aria-label="Date range" className="mb-4 flex gap-2">
      {[30, 90, 180].map((d) => (
        <Button key={d} asChild variant={d === days ? "primary" : "ghost"}>
          <Link href={`${path}?days=${d}`} prefetch={false} aria-current={d === days ? "true" : undefined}>{d} days</Link>
        </Button>
      ))}
    </nav>
  );
}
