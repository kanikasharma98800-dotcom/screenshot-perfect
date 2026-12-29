import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { answerAsAyra } from "./ayra.server";

const Ask = z.object({
  question: z.string().trim().min(1).max(600),
  role: z.enum(["office", "franchise", "reseller", "affiliate", "distributor", "influencer", "referral"]),
  open: z.string().max(80),
});

/** One question to AYRA, answered from the pages the given role may open. */
export const askAyra = createServerFn({ method: "POST" })
  .inputValidator((d) => Ask.parse(d))
  .handler(async ({ data }) => answerAsAyra(data.role, data.open, data.question));
