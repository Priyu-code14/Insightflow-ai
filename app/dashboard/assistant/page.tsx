import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const prompts = ["Summarise this month", "Why did revenue change?", "Suggest three next steps"];

export default function AssistantPage() {
  return (
    <>
      <PageHeader title="AI Assistant" note="Not connected yet. AI replies arrive in Phase 5." />
      <Card>
        <p className="mb-4 text-muted">No messages yet.</p>
        <div className="mb-4 flex flex-wrap gap-2">
          {prompts.map((prompt) => <Button key={prompt} variant="ghost" disabled>{prompt}</Button>)}
        </div>
        <div className="flex gap-2">
          <input aria-label="Your question" placeholder="Ask about your data" disabled className="h-10 min-w-0 flex-1 rounded-control border border-border bg-background px-3" />
          <Button disabled>Send</Button>
        </div>
      </Card>
    </>
  );
}
