import { areasFor } from "./areas";
import type { Role } from "./examples";

/**
 * Everything AYRA may answer from, as text: the pages the signed-in role can open, and nothing
 * else. It is built from areasFor, so what she knows always matches what that role can see.
 */
export function ayraBrief(role: Role): string {
  return areasFor(role)
    .map((area) => {
      const pages = area.pages.map(
        (p) => `### ${p.name}\n${p.rows.flat().map((block) => JSON.stringify(block)).join("\n")}`,
      );
      return `## ${area.name}${area.me ? `, the dashboard of ${area.me}` : ""}\n${pages.join("\n")}`;
    })
    .join("\n\n");
}
