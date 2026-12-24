import type { Page } from "@/lib/sv/page";

import { KINDS, meOf, type Kind, type Role } from "./examples";
import { AFFILIATE, FRANCHISE, RESELLER } from "./pages/kinds-a";
import { DISTRIBUTOR, INFLUENCER, REFERRAL } from "./pages/kinds-b";
import { MASTER } from "./pages/master";
import { sharedPages } from "./pages/shared";

/** The 3D icon of each area, by area id. */
const ICONS = import.meta.glob<string>("../../assets/icon-*.webp.asset.json", {
  eager: true,
  import: "url",
});
const iconOf = (id: string) => ICONS[`../../assets/icon-${id}.webp.asset.json`] ?? "";

/** One icon on the rail: Master Partner Management, a partner dashboard, or the common pages. */
export type Area = {
  id: string;
  n: string;
  name: string;
  short: string;
  icon: string;
  /** The example partner whose dashboard this is. */
  me?: string;
  pages: Page[];
};

const KIND_PAGES: Record<Kind, Page[]> = {
  franchise: FRANCHISE,
  reseller: RESELLER,
  affiliate: AFFILIATE,
  distributor: DISTRIBUTOR,
  influencer: INFLUENCER,
  referral: REFERRAL,
};

export const ROLES: { id: Role; name: string }[] = [
  { id: "office", name: "Head office" },
  ...KINDS.map((k) => ({ id: k.id as Role, name: `${k.name} partner` })),
];
export const isKind = (s: string): s is Kind => KINDS.some((k) => k.id === s);
/** Anything that is not a partner type is the head office. */
export const readRole = (s: string | undefined): Role => (s && isKind(s) ? s : "office");

const cache = new Map<Role, Area[]>();

/**
 * The areas a role may open. The head office gets Master Partner Management, all six
 * dashboards and the common pages; a partner gets its own dashboard and the common pages.
 */
export function areasFor(role: Role): Area[] {
  const hit = cache.get(role);
  if (hit) return hit;
  const kinds = KINDS.filter((k) => role === "office" || k.id === role);
  const list: Omit<Area, "n">[] = [
    ...(role === "office"
      ? [{ id: "master", name: "Master Partner Management", short: "Master", icon: iconOf("master"), pages: MASTER }]
      : []),
    ...kinds.map((k) => ({
      id: k.id,
      name: `${k.name} Dashboard`,
      short: k.name,
      icon: iconOf(k.id),
      me: meOf(k.id),
      pages: KIND_PAGES[k.id],
    })),
    { id: "common", name: "Common Management", short: "Common", icon: iconOf("shared"), pages: sharedPages(role) },
  ];
  const areas = list.map((a, i) => ({ ...a, n: String(i + 1).padStart(2, "0") }));
  cache.set(role, areas);
  return areas;
}

/**
 * A view is "<area>/<page>". A view the role may not open, or that does not exist,
 * becomes the first page of the role's first area.
 */
export function readView(role: Role, view: string | undefined) {
  const areas = areasFor(role);
  const [id = "", pageId] = (view ?? "").split("/");
  const area = areas.find((a) => a.id === id) ?? areas[0]!;
  const page = area.pages.find((p) => p.id === pageId) ?? area.pages[0]!;
  return { view: `${area.id}/${page.id}`, area, page };
}
