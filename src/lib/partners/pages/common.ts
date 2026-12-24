import { list, log, page, stats, type Block, type Page } from "@/lib/sv/page";

import { APPROVALS, EVENTS, approvalRow, eventRow, isWaiting, kindName, type Kind } from "../examples";
import { ayraRoute } from "./route";

/** The latest activity of one partner type. */
export const feed = (kind: Kind): Block =>
  log("Latest activity", EVENTS.filter((e) => e.kind === kind).map(eventRow));

/**
 * The registration and approvals page every partner dashboard has, so all six read the same:
 * where the registration stands, the route through AYRA, and this partner type's requests.
 */
export function approvalsPage(kind: Kind, id: string, name: string, joined: string): Page {
  const all = APPROVALS.filter((a) => a.kind === kind);
  const waiting = all.filter(isWaiting);
  return page(
    id,
    name,
    stats(
      ["Requests waiting", String(waiting.length)],
      ["With AYRA", String(waiting.filter((a) => a.stage === "ayra").length)],
      ["With the Boss", String(waiting.filter((a) => a.stage === "boss").length), "Critical"],
      ["Decided", String(all.length - waiting.length)],
    ),
    ayraRoute(`${kindName(kind)} dashboard`),
    [
      list("Registration", [
        ["Registration submitted", joined, "Done", "mint"],
        ["Documents verified", "Identity, tax and bank details", "Done", "mint"],
        ["Approved", "Decision returned by AYRA", "Done", "mint"],
        ["Agreement signed", "Access to this dashboard opened", "Done", "mint"],
      ]),
      list("Requests and decisions", all.map(approvalRow), {
        add: "New request",
        note: "Every request goes to AYRA first.",
      }),
    ],
  );
}
