import { Button } from "@/components/ui/button";

// Plain links (a full page load) on purpose: the client-side version of this
// filter failed intermittently in browser tests, and the cause is not known.
export function RangeFilter({ path, days }: { path: string; days: number }) {
  return (
    <nav aria-label="Date range" className="mb-4 flex gap-2">
      {[30, 90, 180].map((d) => (
        <Button key={d} asChild variant={d === days ? "primary" : "ghost"}>
          <a href={`${path}?days=${d}`} aria-current={d === days ? "true" : undefined}>{d} days</a>
        </Button>
      ))}
    </nav>
  );
}
