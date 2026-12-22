import { DEMO, fail, getGemini, reportSchema, systemPrompt, takeSlot, withRetry } from "@/services/ai";
import { getContext, getSummary } from "@/services/workspace";

export async function POST() {
  const context = await getContext();
  if (!context) return fail(401, "Please log in.");
  if (!context.canUseAi) return fail(403, "Viewers cannot create reports.");
  if (!(await takeSlot(context))) return fail(429, "Too many requests. Wait a minute.");

  const gemini = getGemini();
  let report = { title: "Example report", summary: `${DEMO} No API key is configured.`, highlights: [] as string[], recommendations: [] as string[] };
  if (gemini) {
    try {
      const systemInstruction = systemPrompt(await getSummary(context));
      const result = await withRetry(() => gemini.ai.models.generateContent({
        model: gemini.model,
        contents: "Write a report on the latest 30 days. Reply as JSON with keys title, summary, highlights (strings) and recommendations (strings).",
        config: { systemInstruction, responseMimeType: "application/json" },
      }));
      report = reportSchema.parse(JSON.parse(result.text ?? ""));
    } catch (error) {
      console.error("Report generation failed", error instanceof Error ? error.message : "");
      return fail(502, "The AI service failed. Nothing was saved. Try again.");
    }
  }
  const { error } = await context.supabase.from("reports").insert({
    workspace_id: context.workspaceId, author_id: context.userId, title: report.title, period: "Last 30 days", content: report, is_demo: !gemini,
  });
  return error ? fail(500, "Could not save the report.") : Response.json(report, { status: 201 });
}
