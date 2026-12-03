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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- NOVA site is a single page with anchor sections (src/components/nova); nav uses IntersectionObserver for active state — user asked for in-page smooth scroll.
- Hero 3D scene (R3F) lives in src/components/nova/HeroScene.tsx, lazy-loaded after mount so the Canvas never server-renders.
- Countdown math lives in src/lib/countdown.ts (pure, tested); event start is fixed in IST so it's correct in any visitor timezone.
- Highlights section lives in src/components/nova/Highlights.tsx; its photos are bundled imports in src/assets/highlights, pre-resized to 960x720 and lazy-loaded — keeps the page light.
- Poster section (src/components/nova/Poster.tsx) shows a 1080x1920 canvas drawn by src/lib/poster.ts; the PNG download exports that same canvas, so change poster text/layout only in poster.ts.
- Contact and footer live in a dedicated Contact module; enquiry previews stay in React state without network or storage writes so the demonstration cannot send personal details.
