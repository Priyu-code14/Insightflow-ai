import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-semibold">InsightFlow AI</h1>
      <p className="my-4 text-muted">The landing page is built in Phase 3.</p>
      <Button asChild><Link href="/dashboard">Preview the app layout</Link></Button>
    </main>
  );
}
