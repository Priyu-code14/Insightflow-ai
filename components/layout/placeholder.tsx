import { Card } from "@/components/ui/card";

export function Placeholder({ title }: { title: string }) {
  return (
    <>
      <h1 className="mb-6 text-2xl font-semibold">{title}</h1>
      <Card><p className="text-muted">Not built yet. This page arrives in Phase 3.</p></Card>
    </>
  );
}
