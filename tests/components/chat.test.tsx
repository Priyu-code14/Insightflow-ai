// @vitest-environment jsdom
import { cleanup, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GenerateReport } from "@/components/ai/generate-report";
import { Chat } from "@/components/ai/chat";

vi.mock("next/navigation", () => ({ useRouter: () => ({ refresh: vi.fn() }) }));
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status });

describe("AI chat", () => {
  it("shows the question and the streamed answer", async () => {
    vi.stubGlobal("fetch", vi.fn(async (_url: string, init?: RequestInit) => (init?.method === "POST" ? new Response("Revenue grew 7%.") : json([]))));
    render(<Chat />);
    await userEvent.type(screen.getByLabelText("Your question"), "How did we do?");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect(await screen.findByText("Revenue grew 7%.")).toBeTruthy();
    expect(screen.getByText("How did we do?")).toBeTruthy();
  });

  it("shows the server error and keeps the question", async () => {
    vi.stubGlobal("fetch", vi.fn(async (_url: string, init?: RequestInit) => (init?.method === "POST" ? json({ error: "Too many requests. Wait a minute." }, 429) : json([]))));
    render(<Chat />);
    await userEvent.type(screen.getByLabelText("Your question"), "Again");
    await userEvent.click(screen.getByRole("button", { name: "Send" }));
    expect((await screen.findByRole("alert")).textContent).toContain("Too many requests");
    await waitFor(() => expect((screen.getByLabelText("Your question") as HTMLInputElement).value).toBe("Again"));
  });
});

describe("Generate report", () => {
  it("shows the error when generation fails", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => json({ error: "The AI service failed. Nothing was saved. Try again." }, 502)));
    render(<GenerateReport />);
    await userEvent.click(screen.getByRole("button", { name: "Generate report" }));
    expect((await screen.findByRole("alert")).textContent).toContain("Nothing was saved");
  });
});
