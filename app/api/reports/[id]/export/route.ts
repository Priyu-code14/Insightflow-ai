import { toCsv, toMarkdown } from "@/lib/export";
import { fail, reportSchema } from "@/services/ai";
import { getContext } from "@/services/workspace";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const context = await getContext();
  if (!context) return fail(401, "Please log in.");
  const { data } = await context.supabase.from("reports").select("content, is_demo").eq("id", (await params).id).eq("workspace_id", context.workspaceId).maybeSingle();
  const report = reportSchema.safeParse(data?.content);
  if (!report.success) return fail(404, "Report not found.");
  const csv = new URL(request.url).searchParams.get("format") === "csv";
  return new Response(csv ? toCsv(report.data) : toMarkdown(report.data), {
    headers: { "Content-Type": csv ? "text/csv; charset=utf-8" : "text/markdown; charset=utf-8", "Content-Disposition": `attachment; filename="report.${csv ? "csv" : "md"}"` },
  });
}
