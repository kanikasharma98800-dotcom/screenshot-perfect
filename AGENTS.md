<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Partner Management structure

- The look is the SOFTWARE VALA design system from the `design-before-code` repo: tokens and utilities in `src/styles.css`, shared pieces in `src/components/sv/` (`kit.tsx`, `blocks.tsx`); reuse them rather than styling a screen by hand, so every dashboard stays identical.
- Pages are plain data in `src/lib/partners/pages/` built with the helpers in `src/lib/sv/page.ts`; add a block type in `blocks.tsx` rather than a hand-written view.
- Areas and who may open them are declared once in `src/lib/partners/areas.ts` (`areasFor`, `readView`); the rail, side panel, search and AYRA panel all read from it, so access is decided in one place.
- The common management pages are one set, `sharedPages(role)`, filtered by partner type; never copy them into a dashboard.
- Example records live in `src/lib/partners/examples.ts` until logic is connected; approval wording comes from `stagePill` so every screen describes the AYRA and Boss route the same way.
- The open page and the signed-in role live in the URL (`v`, `as`). Views use container queries (`@3xl:`), not screen breakpoints, because panes are resizable.
- An area's 3D icon is the asset `src/assets/icon-<area id>.webp.asset.json` (`shared` for the common pages).

- AYRA answers through a server-only AI Gateway call, with context assembled from `areasFor(role)`; this keeps her reference material aligned with the displayed partner screens. The URL role selector is a demo, not an authentication boundary; never attach private live records without server-verified identity.
