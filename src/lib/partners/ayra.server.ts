import { GatewayError, PaymentRequiredError, RateLimitError, streamResponse } from "@lovable.dev/ai-gateway";

import { ROLES } from "./areas";
import { ayraBrief } from "./ayra-brief";
import type { Role } from "./examples";

export type AyraAnswer = { answer: string } | { answer: null; error: string };

const RULES = `You are AYRA, the assistant inside SOFTWARE VALA Partner Management. You are calm, warm and positive.

These are the current example records displayed by this app, not verified live business records. Identify them as example records when quoting partner-specific figures or statuses. Never claim that chat changes records.
Answer only from the records and rules given below. They are everything the signed-in person is allowed to see.
- If the answer is not in them, say plainly that you do not have that record. Never invent a partner, an amount, a date or a rule.
- How approvals travel: every request comes to you first. You decide ordinary requests yourself. A critical request goes on to the Boss, and his decision returns through you to the dashboard that asked.
- You only explain. You cannot approve, reject, pay or change anything from this chat; say so kindly when asked to.
- Reply in the language the person wrote in, including Hindi written in English letters.
- Speak in plain sentences: no lists, no headings, no symbols for formatting. At most 60 words.
- Write amounts in rupees with Indian grouping, such as ₹1,84,000.`;

/** Asks the model one question for one role and returns her full answer, or a line she can say instead. */
export async function answerAsAyra(role: Role, open: string, question: string): Promise<AyraAnswer> {
  const who = ROLES.find((r) => r.id === role)?.name ?? "Head office";
  try {
    const stream = await streamResponse({
      model: "openai/gpt-6.1-sol",
      instructions: `${RULES}\n\nSigned in as: ${who}. Open on screen: ${open}.\n\n# Records and rules\n${ayraBrief(role)}`,
      input: question,
      reasoning: { effort: "low" },
    });
    let text = "";
    let complete = false;
    for await (const event of stream) {
      if (event.type === "response.output_text.delta") text += event.delta;
      else if (event.type === "response.completed") complete = true;
    }
    const answer = text.trim();
    if (!complete || !answer) return { answer: null, error: "I could not finish that answer. Please ask me again." };
    return { answer };
  } catch (err) {
    if (!(err instanceof GatewayError)) throw err;
    console.error("AYRA answer failed", err.toJSON());
    if (err instanceof PaymentRequiredError)
      return { answer: null, error: "I cannot answer right now because AI usage is blocked. The workspace owner needs to check its AI credits." };
    if (err instanceof RateLimitError)
      return { answer: null, error: "Too many questions reached me at once. Please ask again in a moment." };
    return { answer: null, error: "I could not answer just now. Please ask me again." };
  }
}
