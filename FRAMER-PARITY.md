# Framer parity checklist

Use the published Framer site and its current layer definitions as the reference. Work through this queue without waiting for another page request. Compare at 390, 810 and 1200 px in both themes. Check visual layout, hidden layers, media, links, motion and keyboard/touch behavior where applicable. Mark a route complete only after its browser checks pass on the Vercel preview.

## Shared components

- [x] Remove the hidden intro icon from the 16 generated pages and check system light and dark defaults, system changes and session overrides.
- [ ] Verify the sticky headers, phone menu, theme persistence, footer ticker and focus/reduced-motion behavior.
- [ ] Compare project and writing cards, hover states and the phone-only 15-word/three-line cap.
- [ ] Check shared typography, token resolution, horizontal alignment and breakpoint boundaries.

Compared the open phone menu at 390 px and matched the navigation inset, link rows, and 44 px contact-link targets. Measured footer heights on desktop, tablet and mobile and applied the page-specific sizes.

## Static routes

- [ ] `/` — verify hero typography and portrait motion, scroll cue and section spacing.
- [ ] `/about` — implementation shipped. Check portrait and bio alignment, testimonial controls, skills grid and Spotify across widths.
- [ ] `/work` — compare card order, gutters, captions, overlays and links.
- [ ] `/writing` — compare title/date rows, separators, spacing and hover states.
- [ ] `/history` — chronology and tools components rebuilt from the Framer definitions. Browser comparison pending.
- [ ] `/contact` — form layout and social links rebuilt. The form opens an email draft while direct delivery is unconfigured.
- [ ] `/404` — match the original typography, viewport spacing and inline Work link. Verify an unknown route returns HTTP 404.

Verified the mobile 404 layout and HTTP 404 for an unknown route. Compared About’s desktop sections and mobile card heights, and exercised the desktop testimonial controls. History’s desktop chronology matches the source once its entrance animation settles.

## Project detail routes

- [ ] `/work/better`
- [ ] `/work/fanndrop-wallet`
- [ ] `/work/fanndrop-create`
- [ ] `/work/blish-pay`
- [ ] `/work/upace`

Check each route's content and media order, visibility, responsive layout, playback and Read Next links. Keep the hidden BlishPay FigJam embed out.

Desktop media and Read Next destinations were compared across all five projects. BlishPay's Read Next now points to Better, as in published Framer.

## Article detail routes

- [ ] `/writing/as-ai-makes-creation-easier-taste-becomes-everything`
- [ ] `/writing/navigating-friction-with-stakeholders-as-a-designer`
- [ ] `/writing/understanding-onboarding-in-product-design`
- [ ] `/writing/your-marketing-team-shouldn-t-need-permission-to-move`

Check title and metadata, hero media, rich text and related-post ordering on each route.

Recent-post destinations and ordering match all four published articles. The static build verifies rich-text content across the five projects and four articles.

## Release checks

- [ ] Build all 16 routes and check internal links, assets and metadata.
- [ ] Confirm the published Vercel preview and record remaining differences or external blockers.
- [ ] Leave domain cutover for review. The draft-only Framer Education page is outside the public route list.
