import { describe, expect, it, vi } from "vitest";

const { stream } = vi.hoisted(() => ({ stream: vi.fn() }));
vi.mock("@lovable.dev/ai-gateway", async (original) => ({
  ...(await original<typeof import("@lovable.dev/ai-gateway")>()),
  streamResponse: stream,
}));
import { answerAsAyra } from "@/lib/partners/ayra.server";

describe("AYRA answers", () => {
  it("reads the actual question and only the selected partner type's records", async () => {
    stream.mockResolvedValue((async function* () {
      yield { type: "response.output_text.delta", delta: "The order has 200 seats, so the Boss decides." };
      yield { type: "response.completed" };
    })());
    const question = "Who decides Bluepeak's discount request?";
    expect(await answerAsAyra("reseller", "Reseller dashboard", question)).toEqual({
      answer: "The order has 200 seats, so the Boss decides.",
    });
    const payload = stream.mock.calls[0]?.[0];
    expect(payload.input).toBe(question);
    expect(payload.instructions).toContain("Bluepeak Systems");
    expect(payload.instructions).not.toContain("Northline Distribution");
    expect(payload.instructions).toContain("You cannot approve, reject, pay or change anything");
    expect(payload.instructions).toContain("Never invent a partner");
    expect(payload.instructions).toContain("example records");
  });
  it("does not present an unfinished stream as an answer", async () => {
    stream.mockResolvedValue((async function* () {
      yield { type: "response.output_text.delta", delta: "Unfinished" };
    })());
    expect((await answerAsAyra("reseller", "Reseller dashboard", "Help")).answer).toBeNull();
  });
});
