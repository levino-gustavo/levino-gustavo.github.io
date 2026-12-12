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

## Portfolio
- All portfolio content lives in src/data/*.ts typed by src/types/portfolio.ts; sections render from data so new items need no layout edits.
- Never invent personal data; empty fields/lists are hidden or shown as "em breve" notes.
- Theme: Day/Night via data-theme on <html> ("morning" default, "night"); all colors are oklch tokens in src/styles.css overridden per theme, so components only use semantic classes.
- Choice persists in localStorage key coffee-theme; an inline script in __root.tsx applies it before paint to avoid a flash.
- Day/Night switch is a continuous dawn/dusk, not a cut: every theme color token is registered with @property in src/styles.css, so the browser interpolates them over --shift-ms (2200 ms, same as THEME_SHIFT_MS in useTheme.ts and AUDIO_FADE_MS in useAmbientAudio.ts). New color tokens MUST be added to the @property list and to the :root transition-property list, or they will jump instead of fade.
- Scene is layered (.scene-shaft/.sun/.moon/.lamps/.overlay) and driven by --day-k (1 day, 0 night); during a switch a transient .horizon-wash (gold at dawn, orange→indigo at dusk) plays. Do not add `transition` to body or to elements that use theme tokens with long durations: it fights the root interpolation. prefers-reduced-motion makes the switch instant. Pixel art only for small decorative details.
- Contrast: text tokens were tuned to WCAG AA (4.5:1) over every scene position and over cards in both themes (--muted-foreground, --subtle). Re-check if you change tokens or scene colors.
- First-visit door intro lives in src/components/coffee/EntryIntro.tsx; the __root inline script sets html[data-intro="show"] before paint (skipped when seen or reduced motion), so returning visitors never see a flash.
- Page sections live in src/components/coffee/CoffeeSections.tsx; titles/metaphors/one-liners come from src/data/nav.ts (metaphor always shown with the clear title).
- Music player: src/components/coffee/MusicPlayer.tsx; tracks per theme configured in src/assets/music/tracks.ts; never autoplays; volume in localStorage key coffee-volume.
- Audio logic is isolated in src/components/coffee/useAmbientAudio.ts (UI-free); MusicPlayer.tsx is only the view. Two <audio> elements crossfade between Day/Night tracks; volume and fade are independent (changing volume never cancels a track switch). Covered by useAmbientAudio.test.tsx. Note: iOS Safari ignores HTMLMediaElement.volume (device volume only).

## Deploy (GitHub Pages)
- GitHub Pages only serves static files. `.github/workflows/deploy-pages.yml` builds with `DEPLOY_TARGET=github-pages`, which makes vite.config.ts prerender the pages to static HTML (dist/client) with nitro disabled. Without that variable (Lovable, Vercel, Netlify, Cloudflare) the build is unchanged.
- Repo Settings > Pages > Source must be "GitHub Actions". Audio files must live in the repo (public/music/); the placeholder /__l5e/ URLs only work inside Lovable.
