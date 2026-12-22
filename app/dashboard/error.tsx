"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function DashboardError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => console.error("Dashboard error", error.digest), [error]);
  return (
    <Card role="alert" className="max-w-md space-y-3">
      <h1 className="text-xl font-semibold">Something went wrong</h1>
      <p className="text-muted">This page could not be loaded. Try again.</p>
      {error.digest && <p className="text-sm text-muted">Reference: {error.digest}</p>}
      <Button onClick={reset}>Try again</Button>
    </Card>
  );
}
