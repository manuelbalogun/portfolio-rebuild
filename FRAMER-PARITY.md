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


## 2026-11-22 scheduled audit (Africa/Lagos)

Published fix: `24fa9cef8f363f742dee534640f925ab574ebb13` replaces the browser's fixed 40px project bullet indentation with Framer's 2ch inset and copy-edge bullet markers. Scope: unordered lists in the five project detail routes only; article list styles and deliberately different link treatments remain unchanged.

Build: all 16 routes generated successfully from main 03788d2 plus this patch. Vercel reported successful production deployment. Live Better list text offsets match Framer: desktop 24.6238px, tablet 21.888px, phone 19.152px. Actual live screenshots inspected at each width, including dark theme.

Coverage: discovered 15 linked routes plus /404. Collected rendered DOM typography and geometry on both sites for 16 routes at CSS widths 1363, 1090 and 454, in light and dark themes. Font readiness was checked; an early phone-light sample taken while fonts were loading was repeated. Browser zoom provided the narrower CSS viewports; this does not verify real touch-device behavior. Compared selected real screenshots, rather than claiming a full screenshot review of every route/state.

Desktop About testimonials: next-card settled author alignment matches the reference (Kimberly x=295.75); production final card reaches x=1138, flush with the component right edge, and Next disables at the end. Theme switching exercised on both sites. Settled phone home typography and portrait were visually compared.

Still open: full entry/exit motion sampling, cold-cache hero reload, reduced-motion interaction verification, hover/focus coverage across all components, all breakpoint boundaries and full-page settled screenshot comparisons. Rich-text list surrounding margins also differ (Better reference 12/22px list margins vs native 18/16/14px defaults); this release only corrects indentation. Absolute downstream coordinates can shift as video metadata and lazy media arrive, so transient offsets were not treated as confirmed spacing errors. No unchecked route or interaction above is certified as passing. Recurring audit remains active.


## 2026-11-22 work-card entrance animation

Confirmed the missing behavior in Cards.astro: Home and Work archive cards had no entrance animation. Read the Framer Project Item instances for all three breakpoints: opacity 0, translateY 40px, duration 1s, cubic-bezier(0.4, 0, 0, 1), viewport entry with no replay. Added the matching one-shot reveal to Home and Work only. Read Next, article cards and hover overlays are unchanged. Cards remain visible without JavaScript or IntersectionObserver, bypass animation for reduced motion, and reveal immediately on keyboard focus.

Verification: all 16 pages build; actual compiled JS and CSS passed Chromium runtime checks at 1440, 1024 and 390px, with and without reduced motion. Verified intermediate opacity, 1000ms/easing parameters, fully visible settled state, no scroll-back replay, preference changes, keyboard focus and progressive visibility. Local browser rendering used built-page fixtures with external requests blocked; this is not a live side-by-side comparison. Live-site browser navigation failed with ERR_NETWORK_ACCESS_DENIED in the Windows workspace. Production deployment and HTTP-delivered Home/Work animation payload must be checked after publication.
