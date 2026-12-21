"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function GenerateReport() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function generate() {
    setBusy(true); setError("");
    const response = await fetch("/api/reports", { method: "POST" }).catch(() => null);
    if (response?.ok) router.refresh();
    else setError((await response?.json().catch(() => null))?.error ?? "Could not generate the report.");
    setBusy(false);
  }

  return (
    <div className="mb-4">
      <Button onClick={generate} disabled={busy}>{busy ? "Generating…" : "Generate report"}</Button>
      <p role="alert" className="mt-2 text-sm text-danger">{error}</p>
    </div>
  );
}
