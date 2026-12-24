import type { Cell, Level, ListRow, Tone } from "@/lib/sv/page";

/** Stand-in records shown until the real logic is connected. Every partner screen reads from here or from pages/. */
export const KINDS = [
  { id: "franchise", name: "Franchise", me: "Kiran Software Hub, Pune" },
  { id: "reseller", name: "Reseller", me: "Bluepeak Systems, Jaipur" },
  { id: "affiliate", name: "Affiliate", me: "TechDeals India" },
  { id: "distributor", name: "Distributor", me: "Northline Distribution, Delhi" },
  { id: "influencer", name: "Influencer", me: "Riya Malhotra" },
  { id: "referral", name: "Referral", me: "Arjun Mehta" },
] as const;

export type Kind = (typeof KINDS)[number]["id"];
/** Who is signed in: the head office sees everything, a partner sees only its own dashboard. */
export type Role = "office" | Kind;

export const kindName = (k: Kind) => KINDS.find((x) => x.id === k)?.name ?? k;
export const meOf = (k: Kind) => KINDS.find((x) => x.id === k)?.me ?? "";
export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;
/** Keeps the records one partner type may see; the head office sees them all. */
export const mine = <T extends { kind: Kind }>(rows: T[], role: Role) =>
  role === "office" ? rows : rows.filter((r) => r.kind === role);

export type Partner = {
  name: string;
  kind: Kind;
  place: string;
  status: "Active" | "Pending" | "On hold";
  since: string;
  score: number;
};

export const PARTNERS: Partner[] = [
  { name: "Kiran Software Hub", kind: "franchise", place: "Pune", status: "Active", since: "Mar 2025", score: 92 },
  { name: "Lakeview Tech Point", kind: "franchise", place: "Bhopal", status: "Active", since: "Aug 2025", score: 81 },
  { name: "Coastal IT Centre", kind: "franchise", place: "Kochi", status: "Pending", since: "Dec 2026", score: 0 },
  { name: "Bluepeak Systems", kind: "reseller", place: "Jaipur", status: "Active", since: "Jan 2025", score: 88 },
  { name: "Orbit Infotech", kind: "reseller", place: "Surat", status: "Active", since: "Jun 2026", score: 74 },
  { name: "Zenware Solutions", kind: "reseller", place: "Lucknow", status: "On hold", since: "Feb 2026", score: 41 },
  { name: "TechDeals India", kind: "affiliate", place: "Online", status: "Active", since: "Sep 2025", score: 79 },
  { name: "SaaS Picks Daily", kind: "affiliate", place: "Online", status: "Pending", since: "Dec 2026", score: 0 },
  { name: "Northline Distribution", kind: "distributor", place: "Delhi", status: "Active", since: "Nov 2024", score: 95 },
  { name: "Deccan Channel Partners", kind: "distributor", place: "Hyderabad", status: "Active", since: "Apr 2026", score: 83 },
  { name: "Riya Malhotra", kind: "influencer", place: "Instagram, YouTube", status: "Active", since: "May 2026", score: 86 },
  { name: "Code with Kabir", kind: "influencer", place: "YouTube", status: "Pending", since: "Dec 2026", score: 0 },
  { name: "Arjun Mehta", kind: "referral", place: "Ahmedabad", status: "Active", since: "Jul 2026", score: 77 },
  { name: "Sneha Iyer", kind: "referral", place: "Chennai", status: "Active", since: "Oct 2026", score: 69 },
];

const STATUS_TONE: Record<Partner["status"], Tone> = { Active: "mint", Pending: "lime", "On hold": "red" };
export const statusCell = (s: Partner["status"]): Cell => [s, STATUS_TONE[s]];

/**
 * One approval request. AYRA receives every request; a critical one goes on to the Boss,
 * and his decision comes back through AYRA to the dashboard that asked.
 */
export type Approval = {
  kind: Kind;
  title: string;
  partner: string;
  detail: string;
  when: string;
  critical: boolean;
  stage: "ayra" | "boss" | "approved" | "rejected";
};

export const APPROVALS: Approval[] = [
  { kind: "franchise", title: "New franchise: Coastal IT Centre", partner: "Coastal IT Centre, Kochi", detail: "Exclusive territory for Ernakulam district", when: "Today, 11:20 AM", critical: true, stage: "boss" },
  { kind: "franchise", title: "Add a second branch in Pimpri", partner: "Kiran Software Hub, Pune", detail: "Branch under the existing agreement", when: "Today, 9:05 AM", critical: false, stage: "ayra" },
  { kind: "franchise", title: "Renew the yearly franchise plan", partner: "Lakeview Tech Point, Bhopal", detail: "Growth plan, 12 months", when: "Yesterday, 4:40 PM", critical: false, stage: "approved" },
  { kind: "reseller", title: "Extra 12% discount for a 200-seat order", partner: "Bluepeak Systems, Jaipur", detail: "Above the 8% a reseller may give", when: "Today, 10:02 AM", critical: true, stage: "boss" },
  { kind: "reseller", title: "Reseller registration", partner: "Orbit Infotech, Surat", detail: "Documents verified", when: "Yesterday, 2:15 PM", critical: false, stage: "approved" },
  { kind: "reseller", title: "Lift the hold on the account", partner: "Zenware Solutions, Lucknow", detail: "Two invoices still unpaid", when: "22 Dec, 6:30 PM", critical: true, stage: "rejected" },
  { kind: "affiliate", title: "Affiliate registration", partner: "SaaS Picks Daily", detail: "Website and traffic proof attached", when: "Today, 8:48 AM", critical: false, stage: "ayra" },
  { kind: "affiliate", title: "Payout of ₹1,84,000", partner: "TechDeals India", detail: "Above the ₹1,00,000 limit for one payout", when: "Yesterday, 5:10 PM", critical: true, stage: "approved" },
  { kind: "distributor", title: "Add Telangana to the territory", partner: "Deccan Channel Partners, Hyderabad", detail: "Overlaps one reseller territory", when: "Today, 12:14 PM", critical: true, stage: "boss" },
  { kind: "distributor", title: "Credit limit raised to ₹25,00,000", partner: "Northline Distribution, Delhi", detail: "Was ₹15,00,000", when: "21 Dec, 3:00 PM", critical: true, stage: "approved" },
  { kind: "influencer", title: "Influencer registration", partner: "Code with Kabir", detail: "YouTube, 2,10,000 subscribers", when: "Today, 9:40 AM", critical: false, stage: "ayra" },
  { kind: "influencer", title: "Launch video for the billing app", partner: "Riya Malhotra", detail: "Content waiting for brand check", when: "Yesterday, 7:25 PM", critical: false, stage: "approved" },
  { kind: "referral", title: "Reward for 5 referrals in one week", partner: "Arjun Mehta, Ahmedabad", detail: "Bonus reward of ₹10,000", when: "Today, 10:50 AM", critical: false, stage: "ayra" },
  { kind: "referral", title: "Referral registration", partner: "Sneha Iyer, Chennai", detail: "Identity verified", when: "20 Dec, 1:00 PM", critical: false, stage: "approved" },
];

export const isWaiting = (a: Approval) => a.stage === "ayra" || a.stage === "boss";

/** Where a request is, in the words every dashboard uses. */
export function stagePill(a: Approval): [string, Tone] {
  if (a.stage === "ayra") return ["With AYRA", "mint"];
  if (a.stage === "boss") return ["Critical: with the Boss", "lime"];
  const by = a.critical ? "the Boss, returned by AYRA" : "AYRA";
  return a.stage === "approved" ? [`Approved by ${by}`, "mint"] : [`Rejected by ${by}`, "red"];
}

export const approvalRow = (a: Approval): ListRow => [
  a.title,
  `${a.partner}. ${a.detail}. ${a.when}`,
  ...stagePill(a),
];

export type Agreement = { kind: Kind; partner: string; name: string; until: string; status: "Signed" | "Awaiting signature" | "Expiring soon" };
export const AGREEMENTS: Agreement[] = [
  { kind: "franchise", partner: "Kiran Software Hub", name: "Franchise agreement, Growth plan", until: "28 Feb 2028", status: "Signed" },
  { kind: "franchise", partner: "Coastal IT Centre", name: "Franchise agreement, Starter plan", until: "After approval", status: "Awaiting signature" },
  { kind: "reseller", partner: "Bluepeak Systems", name: "Reseller agreement", until: "31 Jan 2027", status: "Expiring soon" },
  { kind: "reseller", partner: "Orbit Infotech", name: "Reseller agreement", until: "30 Jun 2027", status: "Signed" },
  { kind: "affiliate", partner: "TechDeals India", name: "Affiliate terms", until: "No end date", status: "Signed" },
  { kind: "affiliate", partner: "SaaS Picks Daily", name: "Affiliate terms", until: "After approval", status: "Awaiting signature" },
  { kind: "distributor", partner: "Northline Distribution", name: "Distribution agreement, North zone", until: "30 Nov 2027", status: "Signed" },
  { kind: "distributor", partner: "Deccan Channel Partners", name: "Distribution agreement, South zone", until: "31 Mar 2028", status: "Signed" },
  { kind: "influencer", partner: "Riya Malhotra", name: "Creator agreement", until: "30 Apr 2027", status: "Signed" },
  { kind: "influencer", partner: "Code with Kabir", name: "Creator agreement", until: "After approval", status: "Awaiting signature" },
  { kind: "referral", partner: "Arjun Mehta", name: "Referral programme terms", until: "No end date", status: "Signed" },
  { kind: "referral", partner: "Sneha Iyer", name: "Referral programme terms", until: "No end date", status: "Signed" },
];
const AGREEMENT_TONE: Record<Agreement["status"], Tone> = { Signed: "mint", "Awaiting signature": "lime", "Expiring soon": "red" };
export const agreementCell = (s: Agreement["status"]): Cell => [s, AGREEMENT_TONE[s]];

/** What each partner earned this month and what is still to be paid out. */
export type Earning = { kind: Kind; partner: string; rate: string; earned: number; paid: number; wallet: number };
export const EARNINGS: Earning[] = [
  { kind: "franchise", partner: "Kiran Software Hub", rate: "30% of sales", earned: 412000, paid: 300000, wallet: 112000 },
  { kind: "franchise", partner: "Lakeview Tech Point", rate: "30% of sales", earned: 188000, paid: 188000, wallet: 0 },
  { kind: "reseller", partner: "Bluepeak Systems", rate: "22% margin", earned: 264000, paid: 150000, wallet: 114000 },
  { kind: "reseller", partner: "Orbit Infotech", rate: "18% margin", earned: 96000, paid: 60000, wallet: 36000 },
  { kind: "affiliate", partner: "TechDeals India", rate: "15% per sale", earned: 231000, paid: 184000, wallet: 47000 },
  { kind: "distributor", partner: "Northline Distribution", rate: "12% of volume", earned: 780000, paid: 500000, wallet: 280000 },
  { kind: "distributor", partner: "Deccan Channel Partners", rate: "10% of volume", earned: 342000, paid: 342000, wallet: 0 },
  { kind: "influencer", partner: "Riya Malhotra", rate: "₹40,000 per video, 8% per sale", earned: 128000, paid: 80000, wallet: 48000 },
  { kind: "referral", partner: "Arjun Mehta", rate: "₹2,000 per customer", earned: 26000, paid: 16000, wallet: 10000 },
  { kind: "referral", partner: "Sneha Iyer", rate: "₹2,000 per customer", earned: 8000, paid: 0, wallet: 8000 },
];

export type Ticket = { kind: Kind; partner: string; title: string; when: string; status: "Open" | "Waiting for partner" | "Solved" };
export const TICKETS: Ticket[] = [
  { kind: "franchise", partner: "Kiran Software Hub", title: "License keys for the new branch are missing", when: "Today, 10:30 AM", status: "Open" },
  { kind: "reseller", partner: "Bluepeak Systems", title: "Invoice shows the wrong tax number", when: "Today, 9:12 AM", status: "Open" },
  { kind: "reseller", partner: "Orbit Infotech", title: "How do I deploy for a customer with 3 offices?", when: "Yesterday", status: "Solved" },
  { kind: "affiliate", partner: "TechDeals India", title: "Two sales were not counted on my link", when: "Yesterday", status: "Waiting for partner" },
  { kind: "distributor", partner: "Northline Distribution", title: "Stock report does not match the last order", when: "22 Dec", status: "Open" },
  { kind: "influencer", partner: "Riya Malhotra", title: "Need the product logo in a larger size", when: "21 Dec", status: "Solved" },
  { kind: "referral", partner: "Arjun Mehta", title: "My reward is not in the wallet yet", when: "Today, 8:05 AM", status: "Open" },
];
const TICKET_TONE: Record<Ticket["status"], Tone> = { Open: "lime", "Waiting for partner": "plain", Solved: "mint" };
export const ticketPill = (s: Ticket["status"]): [string, Tone] => [s, TICKET_TONE[s]];

export type PartnerEvent = { kind: Kind; text: string; actor: string; when: string; level: Level };
export const EVENTS: PartnerEvent[] = [
  { kind: "distributor", text: "AYRA sent the Telangana territory request to the Boss", actor: "AYRA", when: "Today, 12:14 PM", level: "warn" },
  { kind: "franchise", text: "AYRA sent the Coastal IT Centre application to the Boss", actor: "AYRA", when: "Today, 11:20 AM", level: "warn" },
  { kind: "referral", text: "Arjun Mehta referred his fifth customer this week", actor: "Arjun Mehta", when: "Today, 10:50 AM", level: "good" },
  { kind: "reseller", text: "Bluepeak Systems asked for an extra 12% discount", actor: "Bluepeak Systems", when: "Today, 10:02 AM", level: "info" },
  { kind: "influencer", text: "Code with Kabir applied to join as an influencer", actor: "Code with Kabir", when: "Today, 9:40 AM", level: "info" },
  { kind: "affiliate", text: "The Boss approved the ₹1,84,000 payout; AYRA returned it to the Affiliate dashboard", actor: "AYRA", when: "Yesterday, 5:10 PM", level: "good" },
  { kind: "franchise", text: "Lakeview Tech Point renewed its yearly plan", actor: "Lakeview Tech Point", when: "Yesterday, 4:40 PM", level: "good" },
  { kind: "reseller", text: "The Boss rejected lifting the hold on Zenware Solutions; AYRA returned it to the Reseller dashboard", actor: "AYRA", when: "22 Dec, 6:30 PM", level: "critical" },
  { kind: "distributor", text: "Northline Distribution placed an order for 1,200 licenses", actor: "Northline Distribution", when: "22 Dec, 11:00 AM", level: "info" },
  { kind: "influencer", text: "Riya Malhotra published the billing app launch video", actor: "Riya Malhotra", when: "21 Dec, 7:00 PM", level: "good" },
  { kind: "affiliate", text: "TechDeals India started the Year End Offer campaign", actor: "TechDeals India", when: "20 Dec, 10:00 AM", level: "info" },
  { kind: "referral", text: "Sneha Iyer joined the referral programme", actor: "Sneha Iyer", when: "20 Dec, 1:00 PM", level: "good" },
];
export const eventRow = (e: PartnerEvent): [string, string, string, Level] => [e.text, e.actor, e.when, e.level];
