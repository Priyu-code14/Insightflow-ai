import { Chat } from "@/components/ai/chat";
import { PageHeader } from "@/components/layout/page-header";

export default function AssistantPage() {
  return (
    <>
      <PageHeader title="AI Assistant" note="Answers use your workspace's sample data. AI can be wrong, so check important figures." />
      <Chat />
    </>
  );
}
