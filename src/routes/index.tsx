import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";

import { PartnerShell } from "@/components/partners/shell";

const title = "Partner Management | Software Vala";
const description =
  "Master Partner Management, six partner dashboards and the common pages of Software Vala, with every approval routed by AYRA.";

export const Route = createFileRoute("/")({
  // v: the open page, as "<area>/<page>". as: the partner type signed in; none means the head office.
  validateSearch: z.object({
    v: z.string().optional().catch(undefined),
    as: z.string().optional().catch(undefined),
  }),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PartnerShell,
});
