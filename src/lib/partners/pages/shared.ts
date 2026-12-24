import { bars, fields, list, log, meters, page, stats, switches, table, type Page } from "@/lib/sv/page";

import {
  AGREEMENTS,
  APPROVALS,
  EARNINGS,
  EVENTS,
  TICKETS,
  agreementCell,
  approvalRow,
  eventRow,
  inr,
  isWaiting,
  kindName,
  mine,
  ticketPill,
  type Kind,
  type Role,
} from "../examples";
import { ayraRoute } from "./route";

const TEMPLATES: [Kind, string, string][] = [
  ["franchise", "Franchise agreement", "Starter, Growth and Regional plans"],
  ["reseller", "Reseller agreement", "Silver, Gold and Platinum plans"],
  ["distributor", "Distribution agreement", "By zone"],
  ["affiliate", "Affiliate terms", "Accepted online"],
  ["influencer", "Creator agreement", "For influencers"],
  ["referral", "Referral programme terms", "Accepted online"],
];
const RATES: [Kind, string][] = [
  ["franchise", "30% of sales; 35% on the Regional plan"],
  ["reseller", "18%, 22% or 26% margin by plan"],
  ["distributor", "10% to 12% of volume"],
  ["affiliate", "15% per sale; more during a campaign"],
  ["influencer", "A fee per content piece, and 8% per sale"],
  ["referral", "₹2,000 for each customer"],
];

const sum = (ns: number[]) => ns.reduce((a, b) => a + b, 0);

/**
 * The common management pages. Every role gets the same eight pages; a partner's copy
 * holds only its own partner type's records, the head office's holds them all.
 */
export function sharedPages(role: Role): Page[] {
  const office = role === "office";
  const from = office ? "The partner dashboard" : `${kindName(role)} dashboard`;
  const approvals = mine(APPROVALS, role);
  const waiting = approvals.filter(isWaiting);
  const agreements = mine(AGREEMENTS, role);
  const earnings = mine(EARNINGS, role);
  const tickets = mine(TICKETS, role);
  const events = mine(EVENTS, role);
  const earned = sum(earnings.map((e) => e.earned));
  const paid = sum(earnings.map((e) => e.paid));
  const wallet = sum(earnings.map((e) => e.wallet));

  return [
    page(
      "approvals",
      "Universal Approval Center",
      stats(
        ["Waiting", String(waiting.length)],
        ["With AYRA", String(waiting.filter((a) => a.stage === "ayra").length)],
        ["With the Boss", String(waiting.filter((a) => a.stage === "boss").length), "Critical"],
        ["Decided", String(approvals.length - waiting.length)],
      ),
      ayraRoute(from),
      [
        list("Waiting for a decision", waiting.map(approvalRow), office ? { act: "Open" } : { add: "New request" }),
        list("Returned by AYRA", approvals.filter((a) => !isWaiting(a)).map(approvalRow), {
          note: "Each decision is shown again on the dashboard that asked.",
        }),
      ],
      list("What counts as critical", [
        ["A new franchise or a new territory", "Changes who may sell where", "Boss", "lime"],
        ["A discount above 15%, or an order above 100 seats", "Changes the price", "Boss", "lime"],
        ["One payout above ₹1,00,000, or a higher credit limit", "Moves a large amount", "Boss", "lime"],
        ["Lifting a hold on a partner", "After unpaid invoices or a complaint", "Boss", "lime"],
        ["Everything else", "Registrations, renewals, content checks, small rewards", "AYRA", "mint"],
      ]),
    ),
    page(
      "agreements",
      "Agreement Management",
      stats(
        ["Agreements", String(agreements.length)],
        ["Signed", String(agreements.filter((a) => a.status === "Signed").length)],
        ["Awaiting signature", String(agreements.filter((a) => a.status === "Awaiting signature").length)],
        ["Expiring soon", String(agreements.filter((a) => a.status === "Expiring soon").length)],
      ),
      table(
        "Agreements",
        ["Partner", "Type", "Agreement", "Valid until", "Status"],
        agreements.map((a) => [a.partner, kindName(a.kind), a.name, a.until, agreementCell(a.status)]),
        office ? { add: "New agreement" } : {},
      ),
      list(
        "Agreement templates",
        TEMPLATES.filter((t) => office || t[0] === role).map(([, name, detail]) => [name, detail]),
        { act: "View" },
      ),
    ),
    page(
      "commissions",
      "Commission Management",
      stats(["Earned this month", inr(earned)], ["Paid", inr(paid)], ["Still to pay", inr(earned - paid)], ["Partners earning", String(earnings.length)]),
      table(
        "Commission this month",
        ["Partner", "Type", "Rate", "Earned", "Paid", "To pay"],
        earnings.map((e) => [e.partner, kindName(e.kind), e.rate, inr(e.earned), inr(e.paid), inr(e.earned - e.paid)]),
      ),
      list(
        "Commission rules",
        RATES.filter((t) => office || t[0] === role).map(([kind, detail]) => [kindName(kind), detail]),
      ),
    ),
    page(
      "wallet",
      "Wallet & Payments",
      stats(["In wallets", inr(wallet)], ["Paid this month", inr(paid)], ["Payouts waiting", office ? "3" : "1"], ["On hold", inr(0)]),
      [
        list(
          "Wallets",
          earnings.map((e) => [e.partner, `${kindName(e.kind)}. Paid ${inr(e.paid)} this month`, inr(e.wallet), e.wallet ? "mint" : "plain"]),
          { mono: true, ...(office ? {} : { add: "Ask for a payout" }) },
        ),
        list("How payouts are decided", [
          ["Up to ₹1,00,000", "AYRA approves and the payment is sent", "AYRA", "mint"],
          ["Above ₹1,00,000", "Critical: AYRA sends it to the Boss", "Boss", "lime"],
          ["Paid by", "Bank transfer or UPI, within 2 working days", "", "plain"],
        ]),
      ],
    ),
    page("notifications", "Notifications", [
      log("Notifications", events.map(eventRow)),
      switches("Tell me about", [
        ["Decisions returned by AYRA", "Approved or rejected requests", true],
        ["Payments and payouts", "Money added to or paid from a wallet", true],
        ["Agreements", "To sign, or about to end", true],
        ["Support replies", "When a ticket gets an answer", true],
        ["Weekly summary", "Every Monday morning", false],
      ]),
    ]),
    page(
      "support",
      "Support Center",
      stats(
        ["Open", String(tickets.filter((t) => t.status === "Open").length)],
        ["Waiting for partner", String(tickets.filter((t) => t.status === "Waiting for partner").length)],
        ["Solved", String(tickets.filter((t) => t.status === "Solved").length)],
        ["First reply in", "2 h", "Average"],
      ),
      [
        list(
          "Tickets",
          tickets.map((t) => [t.title, `${t.partner}, ${kindName(t.kind)}. ${t.when}`, ...ticketPill(t.status)]),
          { act: office ? "Reply" : "Open" },
        ),
        fields("New ticket", [["Subject", ""], ["About", "Licenses, payments, agreements or something else"], ["What happened", ""]]),
      ],
    ),
    page(
      "reports",
      "Reports & Analytics",
      [
        bars("Earned this month, in ₹ thousand", earnings.map((e) => [e.partner.split(" ")[0] ?? e.partner, Math.round(e.earned / 1000)])),
        meters("Requests decided", [
          ["Decided by AYRA", 64, "Ordinary requests"],
          ["Decided by the Boss", 36, "Critical requests"],
          ["Decided within a day", 81, ""],
        ]),
      ],
      list("Reports", [
        ["Sales and commission, December 2026", "By partner and product", "Monthly", "plain"],
        ["Approvals, December 2026", "Every request with its route and decision", "Monthly", "plain"],
        ["Payouts, October to December 2026", "With bank references", "Quarterly", "plain"],
        ["Agreements ending in the next 90 days", "", "Live", "mint"],
      ], { act: "Download" }),
    ),
    page(
      "audit",
      "Activity & Audit History",
      table(
        "Audit history",
        ["When", "Who", "What", "Result"],
        approvals.map((a) => [
          a.when,
          a.stage === "ayra" ? a.partner.split(",")[0] ?? a.partner : a.stage === "boss" ? "AYRA" : a.critical ? "Boss" : "AYRA",
          a.stage === "ayra" ? `Asked: ${a.title}` : a.stage === "boss" ? `Sent to the Boss: ${a.title}` : `Decided: ${a.title}`,
          a.stage === "approved" ? ["Approved", "mint"] : a.stage === "rejected" ? ["Rejected", "red"] : a.stage === "boss" ? ["With the Boss", "lime"] : ["With AYRA", "mint"],
        ]),
        { note: "Nothing here can be changed or removed." },
      ),
      log("Activity", events.map(eventRow)),
    ),
  ];
}
