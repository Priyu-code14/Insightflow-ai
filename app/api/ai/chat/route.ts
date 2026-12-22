import { z } from "zod";
import { DEMO, fail, getGemini, systemPrompt, takeSlot, withRetry } from "@/services/ai";
import { getContext, getSummary, type Context } from "@/services/workspace";

const body = z.object({ message: z.string().trim().min(1).max(1000) });

async function conversationId({ supabase, userId, workspaceId }: Context) {
  const found = await supabase.from("conversations").select("id").eq("user_id", userId).eq("workspace_id", workspaceId).limit(1).maybeSingle();
  if (found.data) return found.data.id as string;
  const made = await supabase.from("conversations").insert({ user_id: userId, workspace_id: workspaceId, title: "Chat" }).select("id").single();
  if (made.error) throw new Error("Could not start a conversation");
  return made.data.id as string;
}

async function history(context: Context, id: string) {
  const { data } = await context.supabase.from("messages").select("role, content").eq("conversation_id", id).order("created_at", { ascending: false }).limit(20);
  return (data ?? []).reverse() as { role: "user" | "assistant"; content: string }[];
}

export async function GET() {
  const context = await getContext();
  if (!context) return fail(401, "Please log in.");
  if (!context.canUseAi) return fail(403, "Viewers cannot use the assistant.");
  return Response.json(await history(context, await conversationId(context)));
}

export async function DELETE() {
  const context = await getContext();
  if (!context) return fail(401, "Please log in.");
  const { error } = await context.supabase.from("conversations").delete().eq("user_id", context.userId);
  return error ? fail(500, "Could not clear the conversation.") : new Response(null, { status: 204 });
}

export async function POST(request: Request) {
  const context = await getContext();
  if (!context) return fail(401, "Please log in.");
  if (!context.canUseAi) return fail(403, "Viewers cannot use the assistant.");
  const parsed = body.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return fail(400, "Enter a question of up to 1000 characters.");
  if (!(await takeSlot(context))) return fail(429, "Too many requests. Wait a minute.");

  const id = await conversationId(context);
  const past = await history(context, id);
  const save = (role: "user" | "assistant", content: string, status = "complete") =>
    context.supabase.from("messages").insert({ conversation_id: id, role, content, status });
  const question = parsed.data.message;
  await save("user", question);

  const gemini = getGemini();
  let stream;
  try {
    const systemInstruction = systemPrompt(await getSummary(context));
    stream = gemini && (await withRetry(() => gemini.ai.models.generateContentStream({
      model: gemini.model,
      contents: [...past, { role: "user" as const, content: question }].map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
      config: { systemInstruction, maxOutputTokens: 2048 },
    })));
  } catch (error) {
    console.error("Gemini request failed", error instanceof Error ? error.message : "");
  }
  if (!stream) {
    const text = `${DEMO} ${gemini ? "The AI service is unavailable." : "No API key is configured."} With AI connected, your question would be answered from your workspace figures.`;
    await save("assistant", text, "demo");
    return new Response(text);
  }

  const encoder = new TextEncoder();
  return new Response(new ReadableStream({
    async start(controller) {
      let answer = "";
      let status = "complete";
      const send = (text: string) => { answer += text; controller.enqueue(encoder.encode(text)); };
      try {
        for await (const chunk of stream) if (chunk.text) send(chunk.text);
        if (!answer) send("No answer was returned. Try rephrasing your question.");
      } catch {
        status = "error";
        send("\n[The response was interrupted.]");
      }
      await save("assistant", answer.slice(0, 8000), status);
      controller.close();
    },
  }), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
