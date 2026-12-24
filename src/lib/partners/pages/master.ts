import { bars, fields, list, log, meters, page, stats, switches, table, type Page } from "@/lib/sv/page";

import {
  AGREEMENTS,
  APPROVALS,
  EVENTS,
  KINDS,
  PARTNERS,
  agreementCell,
  approvalRow,
  eventRow,
  isWaiting,
  kindName,
  statusCell,
} from "../examples";
import { ayraRoute } from "./route";

const count = (k: string) => PARTNERS.filter((p) => p.kind === k).length;
const active = PARTNERS.filter((p) => p.status === "Active");
const pending = PARTNERS.filter((p) => p.status === "Pending");
const waiting = APPROVALS.filter(isWaiting);

/** Master Partner Management: the head office's view over every partner type. */
export const MASTER: Page[] = [
  page(
    "overview",
    "Partner Overview",
    stats(
      ["Partners", String(PARTNERS.length), "Across six partner types"],
      ["Active", String(active.length)],
      ["Waiting for approval", String(waiting.length), "Routed by AYRA"],
      ["Sales this month", "₹48.6L", "Through partners"],
    ),
    [
      bars(
        "Partners by type",
        KINDS.map((k) => [k.name, count(k.id)]),
      ),
      log("Latest partner activity", EVENTS.slice(0, 5).map(eventRow)),
    ],
    [
      list("Needs attention", [
        ["3 critical approvals are with the Boss", "Franchise, Reseller and Distributor", "Critical", "lime"],
        ["Bluepeak Systems agreement ends on 31 Jan 2027", "Reseller", "Expiring soon", "red"],
        ["3 agreements wait for a signature", "Franchise, Affiliate and Influencer", "Agreements", "plain"],
        ["Zenware Solutions is on hold", "Two invoices unpaid", "On hold", "red"],
      ]),
      meters("Target reached this month", [
        ["Franchise", 82, "₹12.3L of ₹15L"],
        ["Reseller", 64, "₹9.6L of ₹15L"],
        ["Distributor", 91, "₹18.2L of ₹20L"],
        ["Affiliate, Influencer and Referral", 71, "₹8.5L of ₹12L"],
      ]),
    ],
  ),
  page(
    "all",
    "All Partners",
    stats(
      ["Franchise", String(count("franchise"))],
      ["Reseller", String(count("reseller"))],
      ["Distributor", String(count("distributor"))],
      ["Affiliate, Influencer, Referral", String(count("affiliate") + count("influencer") + count("referral"))],
    ),
    table(
      "Partner directory",
      ["Partner", "Type", "Place", "Partner since", "Score", "Status"],
      PARTNERS.map((p) => [p.name, kindName(p.kind), p.place, p.since, p.score ? `${p.score}/100` : "Not rated", statusCell(p.status)]),
      { add: "Add partner", note: "Every partner of every type, in one list." },
    ),
  ),
  page(
    "registration",
    "Partner Registration",
    [
      fields("Register a partner", [
        ["Business or person name", ""],
        ["Partner type", "Franchise"],
        ["Contact person", ""],
        ["Phone", ""],
        ["Email", ""],
        ["City and state", ""],
        ["GST or PAN number", ""],
      ]),
      list(
        "Registrations in progress",
        pending.map((p) => [p.name, `${kindName(p.kind)}, ${p.place}`, "Documents received", "lime"]),
        { note: "A saved registration moves to Verification.", act: "Open" },
      ),
    ],
    list("What each registration needs", [
      ["Identity proof", "PAN, Aadhaar or company registration", "Required", "mint"],
      ["Tax details", "GST number, or a declaration when not registered", "Required", "mint"],
      ["Bank account", "Cancelled cheque or bank letter, for payouts", "Required", "mint"],
      ["Address proof", "Needed for Franchise and Distributor", "By type", "plain"],
      ["Social accounts", "Needed for Affiliate and Influencer", "By type", "plain"],
    ]),
  ),
  page(
    "verification",
    "Verification",
    stats(["To verify", "3"], ["Verified this week", "5"], ["Sent back", "1", "Documents unclear"], ["Average time", "1.5 days"]),
    [
      list(
        "Waiting for verification",
        [
          ["Coastal IT Centre", "Franchise. Identity, tax and bank details checked; address proof pending", "3 of 4 checks", "lime"],
          ["SaaS Picks Daily", "Affiliate. Identity checked; traffic proof pending", "1 of 3 checks", "lime"],
          ["Code with Kabir", "Influencer. Social accounts confirmed; bank details pending", "2 of 3 checks", "lime"],
        ],
        { acts: ["Mark verified", "Send back"] },
      ),
      switches(
        "Checks before approval",
        [
          ["Identity proof matches the name", "PAN, Aadhaar or company registration", true],
          ["Tax number is valid", "GST number checked", true],
          ["Bank account belongs to the partner", "Name on the account matches", true],
          ["Office address visited", "Franchise and Distributor only", false],
        ],
        "A verified partner is sent to AYRA for approval.",
      ),
    ],
  ),
  page(
    "approvals",
    "Approval Center",
    stats(
      ["Waiting", String(waiting.length)],
      ["With AYRA", String(waiting.filter((a) => a.stage === "ayra").length)],
      ["With the Boss", String(waiting.filter((a) => a.stage === "boss").length), "Critical"],
      ["Returned", String(APPROVALS.length - waiting.length), "This week"],
    ),
    ayraRoute("The partner dashboard"),
    [
      list("Waiting for a decision", waiting.map(approvalRow), { act: "Open" }),
      list(
        "Returned by AYRA",
        APPROVALS.filter((a) => !isWaiting(a)).map(approvalRow),
        { note: "Each decision is shown again on the dashboard that asked." },
      ),
    ],
  ),
  page(
    "agreements",
    "Agreements",
    stats(
      ["Agreements", String(AGREEMENTS.length)],
      ["Signed", String(AGREEMENTS.filter((a) => a.status === "Signed").length)],
      ["Awaiting signature", String(AGREEMENTS.filter((a) => a.status === "Awaiting signature").length)],
      ["Expiring soon", String(AGREEMENTS.filter((a) => a.status === "Expiring soon").length)],
    ),
    table(
      "Partner agreements",
      ["Partner", "Type", "Agreement", "Valid until", "Status"],
      AGREEMENTS.map((a) => [a.partner, kindName(a.kind), a.name, a.until, agreementCell(a.status)]),
      { add: "New agreement" },
    ),
  ),
  page(
    "activities",
    "Partner Activities",
    [
      log("Activity across all partners", EVENTS.map(eventRow)),
      bars("Actions per day, this week", [
        ["Mon", 42],
        ["Tue", 51],
        ["Wed", 38],
        ["Thu", 64],
        ["Fri", 47],
        ["Sat", 22],
        ["Sun", 9],
      ]),
    ],
  ),
  page(
    "analytics",
    "Performance Analytics",
    stats(
      ["Sales through partners", "₹48.6L", "This month"],
      ["New customers", "312"],
      ["Commission paid", "₹18.2L"],
      ["Average partner score", "82"],
    ),
    [
      bars(
        "Sales by month, in ₹ lakh",
        [
          ["Jul", 31],
          ["Aug", 34],
          ["Sep", 38],
          ["Oct", 41],
          ["Nov", 44],
          ["Dec", 49],
        ],
      ),
      meters("Share of sales by partner type", [
        ["Distributor", 37, "₹18.2L"],
        ["Franchise", 25, "₹12.3L"],
        ["Reseller", 20, "₹9.6L"],
        ["Affiliate", 9, "₹4.4L"],
        ["Influencer", 6, "₹2.9L"],
        ["Referral", 3, "₹1.2L"],
      ]),
    ],
    list(
      "Top partners this month",
      [...active]
        .sort((a, b) => b.score - a.score)
        .slice(0, 5)
        .map((p) => [p.name, `${kindName(p.kind)}, ${p.place}`, `${p.score}/100`, "mint"]),
      { mono: true },
    ),
  ),
];
