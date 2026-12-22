import { GenerateReport } from "@/components/ai/generate-report";
import { PageHeader } from "@/components/layout/page-header";
import { Card } from "@/components/ui/card";
import { reportSchema } from "@/services/ai";
import { getContext } from "@/services/workspace";

export default async function ReportsPage() {
  const context = await getContext();
  const { data } = context
    ? await context.supabase.from("reports").select("id, content, is_demo, created_at").eq("workspace_id", context.workspaceId).order("created_at", { ascending: false }).limit(20)
    : { data: null };
  return (
    <>
      <PageHeader title="Reports" note="Built from sample data. Download as CSV or Markdown." />
      {context?.canUseAi && <GenerateReport />}
      {!data?.length && <Card><p className="text-muted">No reports yet.</p></Card>}
      <div className="space-y-4">
        {data?.map((row) => {
          const report = reportSchema.safeParse(row.content);
          if (!report.success) return null;
          const { title, summary, highlights, recommendations } = report.data;
          return (
            <Card key={row.id}>
              <h2 className="font-semibold">{title}</h2>
              <p className="mb-2 text-sm text-muted">{String(row.created_at).slice(0, 10)} · {row.is_demo ? "Demo, not AI" : "AI generated"}</p>
              <p>{summary}</p>
              <ul className="mt-2 list-disc pl-5 text-sm">{[...highlights, ...recommendations].map((item, i) => <li key={i}>{item}</li>)}</ul>
              <p className="mt-3 flex gap-4 text-sm text-primary">
                <a href={`/api/reports/${row.id}/export?format=csv`}>Download CSV</a>
                <a href={`/api/reports/${row.id}/export?format=md`}>Download Markdown</a>
              </p>
            </Card>
          );
        })}
      </div>
    </>
  );
}
