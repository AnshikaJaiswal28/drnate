<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

- Keep supplied page markup in sanitized content modules and render it through a shared React adapter so the five original layouts remain faithful while controls use the design system.
- Define every public page as a TanStack leaf route, with shared navigation and footer in the root shell, to preserve distinct shareable pages.
- Show explicit unavailable states for missing recordings, downloads, and form delivery; never imply a message was sent without a connected service.
- Keep generated editorial photos in an imported image registry mapped to supplied markup slots, and visibly distinguish them from documented events or actual Instagram posts to preserve source layouts without false provenance.
- Human Operating System content lives in src/content/hos.ts and renders through React components (not pages.json), so both the HOS page and home spotlight share one source of copy.
- AI Action Plan: generation and lead saving run in one server function (src/lib/action-plan.functions.ts); leads table has no public access, so contact details are only written server-side.
- Netlify-sourced brand copy (industries, 5 steps, keynotes, chapters, FAQ, AI questions) lives in src/content/brand-story.ts and renders via src/components/brand-sections.tsx, injected into supplied pages keeping dark/light alternation.
- /human-ai and /industries are TanStack leaf routes built from src/content/brand-story.ts; RegionBanner and CagesMatrix in brand-sections.tsx are shared so US/UAE and cages copy stays single-sourced.
- Site-wide motion lives in src/components/site-motion.tsx (mounted in __root): it marks below-the-fold elements only after page load so SSR hydration never sees altered DOM, and content stays visible without JS or with reduced motion.
- Page photography lives in src/components/page-photos.tsx (pagePhotos registry + HeroSplit, PhotoStory, PhotoStrip) so hero/inline photos share alt text, sizing and lazy loading across React pages and the frameworks adapter.
- The bright theme is a token remap at the end of src/styles.css (palette variables, `.vault` dark scopes, serif heading fonts) rather than per-component colour classes, so supplied markup and React pages restyle together.
- Site copy for the public pages (Home, About, Human OS, Human + AI, Industries, Keynotes, Media, Contact) lives in src/content/site.ts and renders through shared components in src/components/nate.tsx. Real photos are in src/assets/nate; the home hero video is public/videos/hero.mp4 and the Instagram reels are public/reels. Do not replace these with generated images.
- The contact form opens the visitor's email app addressed to consult@aretex.ai; no form backend is connected.

## Brand colours

- The site uses six brand colours only, defined once as HEX tokens in the **BRAND PALETTE** block of `src/styles.css`: `--brand-white` #FFFFFF, `--brand-navy` #001F4D, `--brand-aqua-light` #B3E8F5, `--brand-aqua` #00C6D7, `--brand-slate` #45566D, `--brand-mist` #F3F6FA. Every older token (gold, royal, ink, navy-surface, shadcn `--primary` etc.) is mapped onto them there. Do not add new hex, oklch or gradient colours in components.
- Section backgrounds are chosen with classes on each `<section>`: `hos-light` (white), `nate-soft` (off-white), `surface-aqua` (light aqua), `vault` (navy, used only for the home quote band). Page heroes (`hos-hero`) are white. Keep white dominant.
- Aqua Splash is about 2:1 against white, so never use it for text on light backgrounds; use it for rules, rings, icons and focus. Primary buttons are navy with white text; secondary buttons are white with a navy border.
