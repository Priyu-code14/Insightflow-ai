import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings" note="Saving arrives in Phase 6. The theme button in the top bar works now." />
      <Card className="max-w-md space-y-4">
        <label className="block text-sm">Full name
          <input disabled className="mt-1 h-10 w-full rounded-control border border-border bg-background px-3" />
        </label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" disabled /> Email notifications</label>
        <Button disabled>Save changes</Button>
      </Card>
    </>
  );
}
