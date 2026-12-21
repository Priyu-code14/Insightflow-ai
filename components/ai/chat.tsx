"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type Message = { role: "user" | "assistant"; content: string };
const prompts = ["Summarise the last 30 days", "Why did revenue change?", "Suggest three next steps"];

export function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("/api/ai/chat").then(async (r) => (r.ok ? setMessages(await r.json()) : setError((await r.json()).error)))
      .catch(() => setError("Could not load the conversation."));
  }, []);

  async function ask(text: string) {
    if (!text.trim() || busy) return;
    setBusy(true); setError(""); setInput("");
    const base: Message[] = [...messages, { role: "user", content: text }];
    setMessages(base);
    try {
      const response = await fetch("/api/ai/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: text }) });
      if (!response.ok || !response.body) throw new Error((await response.json()).error);
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      let answer = "";
      for (let part = await reader.read(); !part.done; part = await reader.read()) {
        answer += part.value;
        setMessages([...base, { role: "assistant", content: answer }]);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setInput(text);
    }
    setBusy(false);
  }

  async function clear() {
    const response = await fetch("/api/ai/chat", { method: "DELETE" });
    if (response.ok) setMessages([]);
    else setError("Could not clear the conversation.");
  }

  const submit = (event: FormEvent) => { event.preventDefault(); void ask(input); };

  return (
    <Card>
      <div aria-live="polite" className="mb-4 space-y-3">
        {messages.length === 0 && <p className="text-muted">No messages yet.</p>}
        {messages.map((m, i) => (
          <p key={i} className={`w-fit max-w-[85%] whitespace-pre-wrap rounded-card border border-border p-3 text-sm ${m.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-background"}`}>{m.content}</p>
        ))}
        {busy && <p className="text-sm text-muted">Thinking…</p>}
      </div>
      <p role="alert" className="mb-2 text-sm text-danger">{error}</p>
      <div className="mb-3 flex flex-wrap gap-2">
        {prompts.map((p) => <Button key={p} variant="ghost" disabled={busy} onClick={() => ask(p)}>{p}</Button>)}
        <Button variant="ghost" disabled={busy || messages.length === 0} onClick={clear}>Clear conversation</Button>
      </div>
      <form onSubmit={submit} className="flex gap-2">
        <input aria-label="Your question" value={input} maxLength={1000} onChange={(e) => setInput(e.target.value)} className="h-10 min-w-0 flex-1 rounded-control border border-border bg-background px-3" />
        <Button type="submit" disabled={busy || !input.trim()}>Send</Button>
      </form>
    </Card>
  );
}
