import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function ReportsPage() {
  return (
    <>
      <PageHeader title="Reports" note="Report generation arrives in Phase 5." />
      <Card>
        <p className="mb-4 text-muted">No reports yet.</p>
        <Button disabled>Generate report</Button>
      </Card>
    </>
  );
}
