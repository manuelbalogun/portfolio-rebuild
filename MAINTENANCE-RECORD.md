# Ayodeji Balogun Portfolio — Project History and Maintenance Record

**Record created:** 22 November 2026  
**Last updated:** 18 December 2026 — Clean Editorial homepage hero, theme-responsive About Polaroid, uniform theme toggle & mobile header polish, project reorder, public Spotify embed, and daily Vercel Cron parity check  
**Timezone for dates and times:** Africa/Lagos (UTC+1)  
**Coverage:** Initial Framer connection on 13 November 2026 through the latest confirmed change on 18 December 2026  
**Owner:** Ayodeji Balogun  
**Purpose:** A durable reference for the work, decisions, implementation history, verification, rollback options, and unfinished items.

## 1. How to read this record

This document combines the conversation history, retrieved earlier project context, the GitHub commit history, the current Framer project state, and saved project artifacts.

Evidence labels used below:

- **Verified this session:** A change, deployment, source state, or test result directly observed during the recent work recorded in this conversation.
- **Repository history:** A change recorded by a commit. The commit subject establishes the recorded implementation intent; it does not establish that every device, theme, route, and interaction passed a complete audit.
- **Conversation history:** Earlier work and decisions reconstructed from our discussions and retrieved context. Exact dates and deployment IDs are omitted where they could not be established.
- **Historical artifact:** A saved report, model, or rollback snapshot. Its measurements and conclusions apply to that artifact/version, not automatically to later versions.
- **Open:** Requested work, a known discrepancy, or verification that has not been completed.

This is a reconstructed project history, not a complete transcript or a claim that every earlier action has a recoverable audit trail. Abandoned experiments are included where they explain the final implementation. The full available GitHub log appears in Appendix A.

## 2. Project map

| Resource | Identifier or location | Role |
| --- | --- | --- |
| Live production portfolio (Vercel) | https://ayodejibalogun.com (`www.ayodejibalogun.com` 308 → apex) | Primary public domain cut over to Vercel Astro build on 25 November 2026 |
| Published Framer reference | https://wondrous-perspective-211470.framer.app | Design reference (formerly served on `ayodejibalogun.com` prior to 25 November 2026 cutover), except where a later explicit user instruction takes precedence |
| Vercel deployment URL | https://portfolio-rebuild-pi.vercel.app | Stable Vercel project hostname for the Astro implementation |
| GitHub repository | https://github.com/manuelbalogun/portfolio-rebuild | Versioned Vercel source and implementation history |
| Framer editor project | https://framer.com/projects/Yzu7sEGGwQLVNvYOkk5v | Ayodeji Balogun &#124; Senior Product Designer |
| Framer branch used | main | Production edits |
| Latest Vercel source at this record | d54a70fd923c2dff7846a395f1e6408e88f818bb | Makes About Polaroid theme-responsive with matte charcoal Black Frame in dark mode (following Clean Editorial hero, header/toggle polish, project reorder, and Vercel Cron parity check) |
| Latest observed Framer production publication | 62f8a6200 | Mirrors 18 Dec 2026 redesigns to `madebydeji.framer.website`: Clean Editorial hero (`EditorialHero.tsx`), `Selected work`/`Writing` headings (`ZEoQfvVE0`, no lines), `38×20px` high-contrast theme toggle, mobile header layout (logo left, toggle 12px left of menu), and theme-responsive About Polaroid (`AboutPolaroid.tsx` + 4 theme color tokens) |
| Automated cloud parity monitor | https://ayodejibalogun.com/api/parity-check (`vercel.json`) | Daily Vercel Cron (`0 8 * * *` UTC / 9:00 AM Africa/Lagos) checking 17 live invariants and alerting `manuelbalogun@gmail.com` via Web3Forms on failure |
| Framer publishing state checked for this record | Ready; custom domain disconnected, `.framer.app` reference active at Latest version | Checked 25 November 2026 during domain cutover |

### Public route inventory

The rebuild has 16 generated routes:

| Type | Routes |
| --- | --- |
| Main pages | /, /work, /about, /history, /contact, /writing |
| Error page | /404; also test an unknown URL for a real HTTP 404 |
| Case studies | /work/better, /work/fanndrop-wallet, /work/blish-pay, /work/fanndrop-create, /work/upace |
| Articles | /writing/as-ai-makes-creation-easier-taste-becomes-everything |
| Articles | /writing/navigating-friction-with-stakeholders-as-a-designer |
| Articles | /writing/understanding-onboarding-in-product-design |
| Articles | /writing/your-marketing-team-shouldn-t-need-permission-to-move |

Framer also contains an Education page that was outside the public audit scope because it was draft-only. Do not introduce it into the public rebuild simply because it exists in the editor.

## 3. Standing decisions and operating rules

1. **Publish after verified edits unless the user explicitly says “draft only.”** The user later reinforced this as: “Always publish the website whenever disparities are fixed.”
2. **Keep Vercel (`ayodejibalogun.com`) and Framer (`madebydeji.framer.website`) in sync.** Published Framer remains the companion design reference, and major design changes should be mirrored to Framer as well (while preserving explicit settled choices like full-color default Read Next titles). All 18 December 2026 redesigns (Clean Editorial hero, `Selected work`/`Writing` headings, `38×20px` theme toggle, mobile header layout, and theme-responsive About Polaroid) are now live on both Vercel (`d54a70f`) and Framer (`62f8a6200`).
3. **Automated parity monitoring.** Daily cloud parity checks run via Vercel Cron (`/api/parity-check` at `0 8 * * *` UTC / 9:00 AM `Africa/Lagos`), replacing GitHub Actions (blocked by a GitHub account billing lock) and complementing the local 12-hour Antigravity automation sidecar. Clear in-scope parity fixes remain pre-authorized to verify and publish.
4. **Ask only for a genuine missing decision or separate permission.** Routine reversible implementation choices within the authorized work should proceed.
5. **Verify production after publishing.** A local build, pushed commit, preview, or deployment status alone is not the same as checking the public result.
6. **Do not count untested states as passing.** Record inaccessible routes, missing browser capabilities, uncertain animation timings, and incomplete reduced-motion/keyboard coverage.
7. **Preserve manual Framer/CMS edits.** Re-read current values before changes. Do not overwrite newer text with older snapshots.
8. **Make narrow fixes.** Prefer shared component, preset, or token corrections over page-by-page duplication.
9. **Keep rollback paths.** Use Git history for Vercel and retained Framer/CMS versions or snapshots for editor changes.
10. **Avoid unnecessary notifications from scheduled audits.** Report verified findings/fixes and actionable blockers. If neither exists, do not send a routine “all clear.”
11. **Do not treat an unavailable editing or browser environment as missing user authorization.** Explain the specific capability problem; do not repeatedly ask for approval already given.
12. **For 3D work, local refinement first and zero additional Fal spend without explicit approval.** The 3D project has its own goals and evidence requirements; it is not a website parity task.

### Automation record

The recorded recurring task is “Portfolio parity check,” ID Automation_f94cb9995f78819181894674e2a5140d. Historical run failures and partial audits were discussed. This documentation task did not inspect or change the active scheduler, independently verify unattended execution, or establish the current next-run time. A schedule being configured is not proof that all of its requested work completes unattended.

## 4. Initial Framer work and Vercel migration

### 13 November: connection and early editor changes

**Evidence: conversation history and retrieved project context.**

The initial Framer connection was recorded on 13 November 2026. Early work included:

- Investigating an archive/project-image hover glitch across Home, Work, and Read Next.
- Refining mobile navigation spacing, including a recorded 8px gap adjustment.
- Building and refining a phone menu with centered navigation and contact links, a monochrome active marker, and a softened close icon.
- Reducing the theme switcher by 25% in the relevant mobile contexts.
- Refining project descriptions for phone and tablet: the final phone rule became 15 words or three lines, whichever limit is reached first; tablet uses the full description.
- Publishing editor changes in several iterations. One early retrieved production version is 70fcbbd30; it is a historical reference, not the current production version.

### 13 November onward: Astro rebuild

**Evidence: repository history.**

The initial Astro migration began with commit 2468d84e3875c8ff1b329a6d9d23ac1770fc25be. The rebuild retained public route slugs, five case studies, four articles, exported CMS data, local media, and snapshots of Framer definitions.

The migration then expanded to:

- Home and archive layouts.
- Framer color tokens, typography presets, link presets, and responsive styles.
- About, History, Contact, and 404 structures.
- Case-study and article detail templates.
- Rich text, media visibility, and related-project/article navigation.
- Navigation, theme switching, footer motion, and project hover behavior.
- System-theme defaults and subsequent parity fixes.

The Vercel Contact form initially opened an email draft (`mailto:` fallback) and was upgraded on 25 November 2026 (`32269184`, `fda4c756`) to direct email delivery via Web3Forms (`Send message 🚀`) while keeping the `mailto:` draft fallback if no delivery key is present.

## 5. Navigation and theme history

**Evidence: conversation history and repository history.**

The navigation went through several design iterations. These were refinements, not independent final features that should all be restored.

### Desktop and tablet

- Moved toward traditional horizontal navigation: logo left, navigation centered, theme control on the right.
- Made navigation labels lowercase.
- Moved “resume” into the menu as a regular navigation link and removed its separate button/arrow treatment.
- Removed the redundant “home” navigation item.
- Removed unwanted logo padding to align with the content edge.
- Refined navigation typography using DM Sans and the existing navigation-link preset. The recorded final desktop link size is 16px.
- Several letter-spacing values were tried. Preserve the current source rather than reapplying an earlier experimental value.
- Tablet behavior was revised more than once. The later direction uses the desktop/tablet navigation variant, and the Vercel tablet header was aligned to the 730px content column.

### Phone

- Replaced the three-line menu icon with a slimmer two-line icon that animates to an X.
- Reduced icon height/width and matched open/closed stroke lengths.
- Refined X colors for both themes.
- Centered the logo and corrected header/menu shifts while opening.
- Centered menu items and refined vertical spacing and contact-link hit areas.
- Included “resume”; removed “home.”
- Reduced theme-control size, corrected spacing/cropping, and propagated manual component updates.
- Removed the unwanted menu-close focus border.
- Restored theme and navigation component references where the rebuild had drifted.

### Theme behavior

- Changed the default to follow the visitor’s system preference.
- Preserved explicit visitor selection behavior where implemented.
- Audited light and dark appearances across shared surfaces.
- On 22 November local time, removed legacy fixed --switch values that overrode the existing translucent Framer surface token. The affected areas included theme-switch tracks, About testimonial surfaces/capability borders, and Contact fields.
- The shared token correction was checked on all 16 routes at desktop, tablet, and phone CSS widths in both themes: 96 switch states, plus 12 selected About/Contact surface states. This was targeted coverage, not a complete interaction audit.

## 6. Hero typography, kerning, spacing, and motion

**Evidence: conversation history and repository history.**

### The A–Y spacing issue

The user noticed that the A–Y pair in AYODEJI was too widely spaced in the animated Framer hero. The per-letter entrance mechanism separated the letters, preventing the pair from retaining the intact word’s kerning.

Work included:

- Comparing the animated result to intact text.
- Trying GSAP and a Framer Motion approach.
- Rejecting animation alternatives that did not preserve the original feel.
- Searching for alternative implementation methods.
- Returning to the original letter-by-letter rise/fade, bounce, and stagger.
- Measuring the intact Big Shoulders word and applying spacing corrections to the separated letters.
- Extending the approved approach to the Vercel rebuild.

The implementation recorded explicit corrections for A–Y and Y–O. These are implementation details to preserve through refactors; a plain flex gap between letters can reintroduce the original problem.

### Font readiness and reload

The Vercel hero initially showed a fallback font during reload and lost the intended entrance effect. The rebuild was updated to load/preload the local hero font and coordinate the reveal with font readiness.

A later reload check confirmed the settled state used Hero Big Shoulders and reported fonts loaded/hero ready. Very early DOM samples before stylesheet readiness were not treated as proof of a visible fallback flash. A complete frame-by-frame cold-load comparison remains a separate verification task.

### Hero spacing

The gap between AYODEJI BALOGUN and the summary paragraph was investigated and adjusted along with responsive hero spacing. Measurements must compare visible glyphs and baselines, not only bounding boxes: padding can produce different boxes without moving the text itself.

## 7. Project cards, Read Next, and Recent Posts

### Card dimensions and cropping

**Evidence: repository history and conversation history.**

Repeated fixes addressed:

- Home/Work/Read Next image proportions.
- Overly tall Read Next images on phone and tablet.
- Image crop consistency.
- Caption placement below the title.
- Shared gaps and caption typography.
- Project-card corner radius, including mismatch between archive cards and Read Next.
- Phone description truncation and full tablet descriptions.

Relevant recorded values include:

| Element | Recorded implementation |
| --- | --- |
| Home/Work image proportion | Approximately 1.60256:1 |
| Phone Read Next image proportion | Approximately 1.60256:1 |
| Desktop Read Next | Recorded target 928 × 580 CSS px |
| Tablet Read Next | Recorded target 730 × 456.25 CSS px |
| Project image/card corners | 8px in the later parity fixes |
| Phone archive description | 100% container width (`text-wrap: wrap`) using full description, clamped at 3 lines (`-webkit-line-clamp: 3`) — supersedes earlier 15-word pre-truncated string |
| Tablet archive description | Full description |

These are reference values from the relevant fixes. Responsive container width and the current published Framer layout still determine the actual rendered size.

### Image overlays and keyboard navigation

- Slowed/refined Vercel’s overlay entry and exit to match the subtler Framer treatment.
- Preserved the settled dark overlay appearance while adjusting the fade.
- Removed a hover glitch.
- Reduced duplicate keyboard tab stops so a project card has one primary navigation stop.
- Restored missing “View All” and navigation-link hover behavior where required.

### Scroll-triggered card entrance — 22 November

Vercel Home/Work cards were missing Framer’s entrance animation. They now fade from opacity 0 to 1 and rise 40px over one second on viewport entry, using cubic-bezier(0.4, 0, 0, 1), without replay. The change respects reduced motion and keyboard focus, and keeps content visible without JavaScript. Read Next, Recent Posts and hover overlays were preserved.

Published commit: [e919d097](https://github.com/manuelbalogun/portfolio-rebuild/commit/e919d097be12fa59cef08357244db836dca4eaca). Local browser checks passed at all three widths; production script/CSS delivery was verified over HTTP. Live visual playback was initially blocked by the Windows browser environment; the fade was subsequently observed live on desktop and phone in the 23 November Linux check. See section 21 for evidence and rollback details.

### Order and related destinations

The project order and Read Next destinations were synchronized after the user rearranged the case studies. Current order and relationships should come from the CMS/source, not from an older hard-coded sequence in a historical note.

### Recent Posts

Later article-related card fixes included:

- Correcting image heights: recorded targets are 300px desktop, 240px tablet, and 200px phone.
- Applying 8px corners.
- Matching title widths and alternating desktop/tablet alignment.
- Stacking category/date metadata with an 8px gap.
- Matching category/date contrast.
- Restoring full-width, left-aligned phone titles.

## 8. Footer social ticker

**Evidence: conversation history and repository history.**

The footer social component was refined across breakpoints:

- Added/addressed a tablet variant rather than relying on the primary layout everywhere.
- Switched the relevant tablet instances across pages to the tablet version.
- Reduced oversized type using smaller styles in the existing design system.
- Kept the intentional bottom crop/cut-off effect.
- Normalized the crop proportion across responsive text sizes.
- Reduced the D separator with the text, then increased the separator from 24px to 32px.
- Tested 14%, 15%, and 16% crop/offset values.
- On 25 November (`daaaca18`, `e08f9336`, `f27a8a6f`), added `X` (`https://x.com/ayodejibalogun`) to the social ticker, aligned Writing and Contact scrolling footer placement with Framer, and waited for `Big Shoulders` font readiness before revealing the scrolling social ticker.

**Final approved crop/offset: 16%.** The earlier 14% and 15% values are superseded. The current visual effect must be checked against visible letterforms; different anchor boxes alone do not establish a disparity.

Footer motion, page-specific heights, and links were also part of the rebuild and subsequent parity work.

## 9. About page and testimonials

### About layout

**Evidence: repository history and conversation history.**

- Rebuilt portrait/biography structure, sections, skills/capability grid, and supporting content.
- Matched typography, spacing, responsive alignment, and selected text contrast.
- Corrected unwanted visible elements that were hidden in Framer.
- Matched testimonial arrow icons and section-heading spacing.
- Used the existing naijafitfam.com inline link as the reference for later in-body link styling.

### Testimonial carousel

The user explicitly distinguished the desktop/tablet carousel from the phone version, which uses simple cards.

Completed refinements:

1. Spread previous/next controls across the component width.
2. Added a subtle desktop filled-circle hover fade/lightening, approximately 15–20%; the recorded Vercel treatment is around 18%.
3. Changed desktop navigation to advance by a complete card so the next card replaces the first visible card.
4. Clamped the final position so the last card rests against the right edge.
5. Rounded the visible card-strip container to match the cards, excluding the arrow row.
6. Kept the phone simple-card layout.

### Tobi Adesina testimonial

Added Tobi Adesina, company FannDrop, with the supplied portrait and testimonial. At the user’s request, removed the first recommendation sentence. The retained text begins:

> Collaborating with Ayo as a founder has been an enriching experience.

Do not restore the removed opening from the original supplied quote.

## 10. Case-study editorial work and CMS rollback

**Evidence: conversation history, repository history, and saved rollback artifact.**

The portfolio was reviewed for senior product design roles. The user rearranged the case studies based on the review, then requested improvements limited mainly to openings and closings rather than a wholesale rewrite.

The approved work:

- Refined the openings and outcomes/closing sections of all five case studies.
- Preserved coherence with the existing body content.
- Allowed limited surrounding edits where necessary for coherence.
- Updated Framer CMS content and synchronized the rebuild.
- Retained a pre-edit rollback snapshot.

The saved rollback file is:

[Case-Study-CMS-Rollback-2026-11-16.json](https://chatgpt.com/library?file_id=libfile_b266d6722e688191802e8102b7bdd1b6&account_id=personal)

Its recorded capture time is 16 November 2026 at 15:15:18 UTC (16:15:18 Lagos). It identifies the Framer project, per-case-study item IDs, and the fields Content 1, Content 4, and Content 5. It is a targeted content snapshot, not a full-site backup.

**Rollback rule:** Restore only the intended fields, after comparing them with current CMS values and preserving later manual edits. Do not blindly replace the whole collection or all current copy.

## 11. History, Writing, Contact, and 404 refinements

### History

- Rebuilt the chronology/tools layout from Framer.
- Matched job spacing, tool headings, and secondary/date contrast.
- Distinguished settled layout from entrance-animation positions during comparison.
- On 22 November, removed literal duplicate spaces between words from the FannDrop and MINWO descriptions in Framer. These were source-text spaces, not double line-height or paragraph gaps. Vercel appeared correct because normal HTML whitespace collapses duplicate spaces. Updated only the two primary instance Description values; verified all 12 job instances across desktop/tablet/phone inherited the correction. Preserved wording, punctuation, type styles, and layout. Published Framer production version **9217ee474** and checked the live affected descriptions.

### Writing and articles

- Restored readable pull quotes and rich-text structure.
- Matched article title/date/category spacing and typography.
- Corrected light-theme quote color.
- Refined responsive headings, body labels, and related article cards.
- Preserved existing article routes and links.

### Contact

- Rebuilt the form and social links.
- Matched the introduction’s body-typography preset.
- Matched field surfaces to the shared theme tokens.
- Initially kept an honest “Open email draft 🚀” action while direct delivery was unconfigured (restoring the rocket emoji on 22 November).
- On 25 November (`32269184`, `fda4c756`, `daaaca18`, `e2ddd2a6`, `8c7a1591`, `d7ec7161`, `f8fcd4a6`), configured direct email delivery via Web3Forms (`https://api.web3forms.com/submit`) with button text **Send message 🚀** (retaining the `mailto:` draft fallback if no key is configured), appended `X` (`https://x.com/ayodejibalogun`) to the contact links, matched input/textarea/button heights and tablet `730px` width, matched `-0.03em` button letter-spacing, added a subtle button hover transition, and reduced the form status message gap to `12px`.

### 404

- Rebuilt the original layout and viewport spacing.
- Matched foreground/inline-link contrast.
- Checked that an unknown route returns HTTP 404.

## 12. Removal of large non-home intros

**Evidence: conversation history and repository history.**

The user explored how the five live non-home pages would look without their oversized introductory headings. A comparison preview supported original/without-title views, viewport changes, and themes.

The user approved removing the large intros. This was implemented for the non-home pages; the Home hero remained part of the design. Do not restore the oversized intros during a generic parity cleanup.

## 13. Image-quality investigation and fix — 22 November

**Evidence: verified this session.**

The user noticed Vercel images appeared grainier or lower quality than Framer.

### Findings

- The sampled Vercel PNGs had not lost their original resolution.
- A sampled 3000 × 1872 source image and its Vercel copy had identical bytes.
- The important implementation difference was delivery: Framer exposed responsive CDN variants; the rebuild served full palette-based PNGs and let the browser scale them.
- Framer’s variants used resized, negotiated formats such as AVIF/WebP. The difference in resizing/encoding could change the appearance of fine detail and gradients.

### Change

Added a shared responsive image helper and applied it to cards, project/article detail imagery, and portraits.

**Superseded delivery origin, 24 November:** The same responsive image variants are now copied into the repository and served locally. Preserve this independence; do not restore Framer CDN URLs during a parity audit. The quality and responsive-delivery intent remain unchanged.

- Uses original Framer image assets.
- Supplies width candidates such as 512, 1024, 2048, and the original width where applicable.
- Supplies appropriate display-size hints.
- Lets the browser select for viewport and pixel density.
- Preserves image crops, layout, alt text, loading behavior, and media dimensions.
- Leaves the existing asset helper available for videos, masks, and metadata.

### Verification

- Astro built all 16 routes.
- Checked 64 responsive image placements.
- Verified all five Work card source sets exactly matched Framer’s.
- Verified matching live generated image attributes across 12 affected routes.
- Confirmed sample resized responses at 512, 1024, and 2048 pixels.
- A live browser comparison was blocked in that workspace, so file/HTML checks were not described as a complete visual proof.
- The user subsequently confirmed: “looks so much better now.”

Commit: f5f1b6e1f08bf1ea22b479076601b7cf7f9adf93.

## 14. Text-link and work-title hover history — 22 November

**Evidence: verified this session.**

### In-body case-study links

The user requested the same default/hover color treatment as the About page’s naijafitfam.com link.

Vercel case-study rich-text links were assigned the existing main-link preset:

- Muted default color.
- Full foreground color on hover/focus.
- No default underline; underline on hover/focus.
- A 0.4-second color transition.

The implementation propagates an optional link preset through the rich-text renderer while preserving link destinations and formatting.

### Read Next text links

The initial Vercel change also applied this main-link preset to Read Next titles and “View All.” The user pointed out the Framer side had not been updated.

The Framer correction:

- Applied the main-link style to the case-study “View All” link across desktop/tablet/phone.
- Added underlined title hover states to Project Navigation Card.
- Preserved the card-level link wrapper to avoid nested links.
- Reused a specialized underlined title text preset while retaining responsive typography.
- Added hover variants for the tablet and mobile component versions.

Recorded Framer publication: b7afa6e2b.

### All work-card titles

The user then asked for all work titles to have the same hover underline.

- Extended Framer Content/Project Item hover states for Home and Work.
- Added the equivalent Vercel card-title underline on card hover and keyboard focus.
- Preserved existing Home/Work title colors.
- Built and tested the Vercel behavior in both themes at desktop/tablet/phone widths: 12 combinations.
- Published both sites.

Recorded Framer publication: b1a6959c9.  
Vercel commit: 1004bf9de026ddba8dd983f48abe886736d99f30.

### Final Vercel Read Next color correction

The user then explicitly corrected the muted Read Next title: it should behave like other work titles.

Vercel Read Next titles were switched back to the same full-color preset as Home/Work, retaining the hover underline.

- Verified default and hovered foreground colors and keyboard-focus underlines in 18 offline browser fixture combinations covering Home, Work, and a shared Read Next example.
- Verified the generated title preset on all five live case-study routes.
- Published successfully.

Commit: 03788d22ab5738b6d001d7adb455e520f30248d1.

**Final requested Vercel distinction:** In-body text links may be muted normally. Work/project card titles, including Read Next, must remain full-color normally and underline on hover.

### Cross-site default-color discrepancy — resolved

A Framer source read during preparation of this document confirmed that Read Next titles were still muted by default on desktop/tablet/phone. Their hover color was full foreground and the hover title preset was underlined.

The first full-color correction was made to Vercel only, because that request explicitly targeted Vercel. The user subsequently authorized the matching Framer correction.

**Resolved on 22 November 2026:** Updated the desktop, tablet, and phone default Project Navigation Card titles to the full foreground token. Retained the existing underlined hover title presets and full foreground hover color. Checked all six default/hover title definitions, reviewed the default component screenshot, and verified the live generated default-title color values and retained underline preset. Published Framer production version **95d6f094b**.

**Current rule on both sites:** Work titles, including Read Next, are full-color by default and underline on hover. Do not restore the superseded muted default during an automated audit.

Also, the recent Vercel in-body case-study link change is verified in Vercel source and live output. This record does not claim a corresponding Framer CMS/body-link edit occurred unless separately established.

## 15. Responsive and visual audit method

The user’s approved audit scope is broader than a screenshot check.

Required coverage includes:

- Every public route and a real 404.
- Desktop, tablet, and phone widths.
- Light and dark themes.
- Both sides of a responsive boundary when a discrepancy suggests a breakpoint issue.
- Settled fonts/assets before layout comparisons.
- Coordinates, dimensions, gaps, crop positions, visible elements, computed typography, and meaningful component differences.
- Equivalent hover, focus, click, scroll, and carousel states.
- Cold-load hero/font behavior.
- Motion samples during entry and exit, not only final states.
- Reduced-motion behavior.
- Repetition of small differences to distinguish rendering noise.
- Build, targeted regression checks, publication, and live confirmation.

### Practical limitations encountered

- Some runs lacked a usable checkout, authentication, editing environment, or browser capability.
- The desktop and mobile chat clients sometimes appeared out of sync; the user deferred investigating that issue.
- Cloud/native browser viewport control was not always available; one audit used browser zoom to compare shared CSS widths rather than true device emulation.
- Live browser navigation later returned ERR_NETWORK_ACCESS_DENIED in the Windows workspace. HTTP/asset checks remained usable.
- Offline browser fixtures were used to verify CSS color/hover/focus behavior when live navigation was blocked. These are useful targeted tests, not full live visual comparisons.
- Some motion and reduced-motion coverage remains incomplete.
- An early parity checklist contains unchecked items and stale notes. Treat it as historical evidence, not a current all-pass report.

No whole-site numerical parity score or complete animation audit is established by this record.

## 16. Associated 3D portrait project

This is separate from the Framer/Vercel website implementation. It is included because it developed alongside the portfolio work and may later supply a website asset.

### Goal and references

- Create a realistic portrait bust as GLB, retaining headphones.
- Main portrait governs front likeness, expression, haircut, beard, clothing, and overall appearance.
- Side photos guide skull/profile depth, jaw/chin/neck structure.
- Headphone photos guide cup/headband fit.
- Clothing in supporting side photos must not override the T-shirt in the main portrait.
- fayemi.design was investigated as an interaction/visual reference; a finished live 3D portfolio integration is not established.

### Iteration history

The work progressed through first-pass Fal generation and local mesh refinements, including:

- Improving the initially flattened back of the head.
- Correcting nose/lip projection and avoiding flattened, sharp, pouty, or downward-bent lips.
- Refining chin width, jaw angle, beard volume, and the jaw-to-neck transition.
- Filling hollow beard/chin regions, including a user-annotated 30–40% fill request.
- Refining the hair silhouette and left/right balance.
- Correcting the headphone band to one even semicircle and filling missing upper portions.
- Rejecting an unsuccessful face-widening attempt rather than treating it as the desired final result.

### Agent workflow and cost constraints

The user authorized three read-only reviewers:

1. Front likeness.
2. Profile likeness.
3. Three-quarter likeness and headphones.

The lead owns edits, compares fixed-angle renders, measures before and after, and rolls back visually unnatural changes even if an aggregate score rises.

The original target was 95%; the user later raised the target to 98%. Paid Fal runs require explicit approval. The user mentioned approximately \$0.40 for some earlier generated passes, but this record does not establish a complete Fal billing total.

### Saved evidence and present limits

The historical scorecard reports a rise from 50/100 to 91/100 with \$0 Fal spend for that local refinement pass. It explains landmark weights, normalization to pupil spacing, tolerances, and unmeasured areas.

This is an approximate project-specific landmark score, not an independently validated “91% identical” claim. Later GLB edits occurred after the scorecard, so 91/100 must not be represented as the measured score of every later model. Neither 95% nor 98% has been established as achieved.

Recorded artifacts:

- [Likeness scorecard](https://chatgpt.com/library?file_id=libfile_2deffe0058948191a22aba5147dac0fd&account_id=personal)
- [Refined GLB](https://chatgpt.com/library?file_id=libfile_302102f003d0819198fefb94e1bb8c02&account_id=personal)
- [Refined offline viewer](https://chatgpt.com/library?file_id=libfile_1cc7dba033f48191b0cdb5da98e55c49&account_id=personal)
- [Before/after comparison](https://chatgpt.com/library?file_id=libfile_46d0867fc6c48191844a1f659160ee6f&account_id=personal)
- [Chrome portrait preview](https://chatgpt.com/library?file_id=libfile_3cdf6894b3188191ad705f0932515973&account_id=personal)

The historical scorecard records an offline viewer with embedded GLB bytes and working rotation/view controls. Later model/viewer pairs must be checked again for exact-version consistency. Editing-workspace availability later blocked further refinement; an outstanding target is not proof of an ongoing autonomous sculpting process.

## 17. Implementation reference

### Vercel source map

| File | Main responsibility |
| --- | --- |
| src/components/Layout.astro | Shared layout, navigation, theme behavior, global styles, hero font setup and shared tokens |
| src/components/Cards.astro | Project/archive cards, Home/Work viewport reveals, Read Next and Recent Posts rendering, title hover behavior |
| src/components/AboutPage.astro | About content and testimonial presentation/controls |
| src/components/ContactPage.astro | Contact presentation, direct Web3Forms email delivery (`Send message 🚀`), and `mailto:` fallback |
| src/components/HistoryPage.astro | History/chronology layout |
| src/components/ProgramGrid.astro | Capability cards |
| src/components/SocialTicker.astro | Footer social ticker (including `Big Shoulders` font-readiness gating and `X` link) |
| src/pages/[...route].astro | Main routing and page/detail templates |
| src/lib/content.ts | CMS loading, asset resolution, responsive image attributes, rich-text rendering |
| src/framer.generated.css | Exported theme tokens and text/link presets |
| src/data/cms/ | Case-study and article data |
| scripts/generate-framer-styles.mjs | Regenerates styles from the captured design-system snapshot |
| framer-source/ | Captured Framer definitions; historical snapshots may lag current editor state |
| public/media/ and public/fonts/ | Local media/font assets |

Do not assume the oldest local checkout is current. An older working copy was at commit 2dba22dc with uncommitted files, while later work used an isolated source copy based on the then-current GitHub production head. Use the repository’s current main branch as the implementation source and preserve unrelated local edits.

### Relevant Framer identifiers

| Asset or scope | ID |
| --- | --- |
| Home page | augiA20Il |
| About page | vqF2xYCzY |
| Contact page | TMTEjEGbP |
| Work index | fnP380xxf |
| Work CMS detail page/template | rLsyVppAa |
| Home/Work project card | ooBB9h_pf |
| Read Next Project Navigation Card | Qk2zcj4xH |
| About/main inline link preset | Gs1F4qtm8 |
| Work title/navigation link preset in rebuild | n8cnDcXiJ |
| Menu/View All link preset | LrU_WZXZ4 |
| Standard responsive title preset | ynp2uU0R9 |
| Underlined hover-title preset | kv1Fgqf6W |

IDs identify assets, not immutable versions. Re-read current definitions before editing them.

## 18. Recovery and rollback

### Vercel

1. Identify the exact regression and the commit that introduced it.
2. Inspect the current main branch and preserve newer unrelated changes.
3. Prefer a targeted revert or follow-up commit.
4. Build the 16 routes and verify the affected behavior.
5. Publish and check production.
6. Record the new commit; do not force-reset production history casually.

A historical commit link is a recovery reference, not permission to erase everything after it.

### Framer

- Retain relevant publication/version IDs.
- Inspect current editor values before restoring anything.
- Use available Framer version/history mechanisms or a targeted source-level correction.
- Reverting a publication and reverting editor/CMS state are not assumed to be the same operation.
- Current saved API rollback data from a session is not a durable substitute for a retained export or publication history.

### Case-study CMS

Use the dedicated 16 November rollback JSON for its captured content fields. Verify item IDs, fields, and later edits before applying.

### 3D artifacts

Retain the GLB, matching viewer, comparison, scorecard, and hashes together. A viewer containing embedded model bytes must be regenerated or updated whenever the underlying model changes.

## 19. Outstanding work and cautions

| Item | Status / next action |
| --- | --- |
| Framer Read Next default title color | Resolved: full-color defaults and retained hover underlines; production version 95d6f094b |
| Contact direct delivery | Resolved on 25 November 2026: configured Web3Forms direct submission (`32269184`, `fda4c756`) with `mailto:` fallback |
| Domain cutover | Resolved on 25 November 2026: `ayodejibalogun.com` is connected to Vercel Production (`www` 308 → apex) and disconnected from Framer; Framer reference remains at `https://wondrous-perspective-211470.framer.app` |
| Full timed-motion matrix | Incomplete; compare intermediate entry/exit frames and input timing |
| Reduced-motion coverage | Whole-site coverage incomplete; targeted Home/Work reveal checks passed locally at 1440, 1024 and 390px, including preference changes |
| Full keyboard/touch state matrix | Some targeted checks passed; complete coverage is not established |
| Unattended scheduled execution | Active in cloud via Vercel Cron (`https://ayodejibalogun.com/api/parity-check`, daily `0 8 * * *` UTC / 9:00 AM Lagos, verified `HTTP 200`, 17/17 checks passing in `347ms`), with Web3Forms email alerts on failure; local 12-hour Antigravity automation sidecar also configured |
| 3D 98% target | Not verified as reached; resume only with an available editing environment and measurable evidence |
| 3D live-site integration | Not established as completed |
| CMS and repository drift | Re-read live/editor/source state; preserve user edits |

## 20. Updating this document

After a material change, append:

~~~markdown
### YYYY-MM-DD — Short change title

- Platform: Framer / Vercel / both / 3D
- Request:
- Previous behavior:
- Implemented behavior:
- Affected routes/components:
- Verification performed:
- Coverage not tested:
- Publication/version/commit:
- Rollback reference:
- Supersedes:
- Remaining work:
~~~

Maintain the current decisions above as well as the chronology. Mark reverted experiments and superseded values explicitly. Keep confirmed publication separate from local-only work, and never turn an old report into a claim about a newer asset.

---

## 21. Updates after the initial record

### 2026-11-22 — Case-study bullet indentation and responsive audit

- **Platform:** Vercel.
- **Previous behavior:** Project bullet lists used a fixed browser-default 40px indentation, wider than Framer.
- **Implemented behavior:** Matched Framer’s 2ch text inset and copy-edge bullet markers, scoped to unordered lists in the five project detail routes.
- **Affected routes:** /work/better, /work/fanndrop-wallet, /work/blish-pay, /work/fanndrop-create and /work/upace.
- **Verification performed:** All 16 routes built. Live Better list insets matched Framer at desktop 24.6238px, tablet 21.888px and phone 19.152px; selected screenshots were inspected, including dark theme. Rendered DOM typography/geometry was collected on both sites for 16 routes at CSS widths 1363, 1090 and 454 in both themes. An early phone sample with loading fonts was repeated. Desktop testimonial next-card and final right-edge alignment were checked.
- **Coverage not tested:** Narrower CSS viewports used browser zoom, not real touch devices. Not every route/state received a full settled screenshot review. Complete cold-load, hover/focus, breakpoint-boundary and motion matrices remain incomplete. Surrounding list margins still differed at this point; the 23 November follow-up below resolves those gaps. This earlier change fixes indentation only.
- **Publication/commits:** [24fa9cef](https://github.com/manuelbalogun/portfolio-rebuild/commit/24fa9cef8f363f742dee534640f925ab574ebb13), deployed successfully; audit evidence recorded by [94fcf2ab](https://github.com/manuelbalogun/portfolio-rebuild/commit/94fcf2abe7b7b3c1c0fd34662cf9af3afad17bc2).
- **Rollback:** Revert only the project-list CSS introduced by 24fa9cef, preserving later unrelated edits.
- **Framer:** Preserved; no editor change was made.

### 2026-11-22 — Restore work-card fade-and-rise entrance

- **Platform:** Vercel.
- **Request:** Investigate the small work-card fade present on Framer but missing from Vercel.
- **Previous behavior:** Home/Work cards appeared immediately.
- **Implemented behavior:** Individual cards reveal once on viewport entry: opacity 0 → 1 and translateY 40px → 0 over 1000ms, cubic-bezier(0.4, 0, 0, 1), no added delay or scroll-back replay. Uses IntersectionObserver and the browser animation API without adding a library.
- **Affected routes/component:** / and /work; src/components/Cards.astro. Five reveal markers are delivered on each page. Read Next, article cards, title underlines, image dimensions/crops and hover overlays remain unchanged.
- **Accessibility/fallback:** Reduced motion skips the reveal; preference changes clear pending/active reveals; keyboard focus reveals immediately. Cards remain visible without JavaScript or IntersectionObserver.
- **Reference evidence:** Read current Framer Project Item instance settings across desktop, tablet and phone. Published Framer Work HTML also contains the opacity-zero/40px-translation entrance state. Framer was not edited.
- **Verification performed:** All 16 pages built. Actual compiled JS/CSS passed six local Chromium scenarios: 1440, 1024 and 390px × normal/reduced motion. Checked intermediate opacity, 1000ms duration/easing, settled opacity 1/transform none and no replay after scrolling away/back. Additional checks covered keyboard focus, progressive visibility and reduced-motion preference changes.
- **Production verification:** Vercel reported successful deployment. HTTP checks confirmed the exact tested compiled reveal script on Home, Work and Better, five reveal markers on Home/Work, no markers on Better’s Read Next and the deployed pending-state CSS.
- **Coverage not tested:** Live visual playback/side-by-side animation comparison was blocked by ERR_NETWORK_ACCESS_DENIED in the Windows browser environment. Offline built-page tests and HTTP checks do not establish complete live visual parity.
- **Publication/commit:** [e919d097](https://github.com/manuelbalogun/portfolio-rebuild/commit/e919d097be12fa59cef08357244db836dca4eaca); Vercel deployment 6LznZboR5t1LH31SjWaEDhcm5rUC.
- **Rollback:** Parent source 94fcf2abe7b7b3c1c0fd34662cf9af3afad17bc2. Prefer reverting only the reveal additions from e919d097 after reviewing newer edits.
- **Remaining work:** Recheck live playback against Framer when browser access returns. Full-site motion coverage remains open.

---

### 2026-11-23 — Match case-study list gaps and verify live card fade

- **Platform:** Vercel; published Framer preserved.
- **Finding:** Role lists started 24px after preceding text on desktop/tablet and 35px on phone instead of Framer’s 12px. Upace’s four separate role bullet groups had browser-default spacing. BlishPay’s research bullet groups also used inconsistent default margins, while decision lists began at 24/35px instead of 22px.
- **Implemented behavior:** The shared detail template now supplies section-specific list gaps: 12px for role lists, 16px for research groups and 22px for decision lists. Removed competing bottom margins only on paragraphs/headings directly before lists. Preserved 24px desktop/tablet and 35px phone separation for a paragraph after a list, and the existing 40px gap before a following heading. Article lists and the earlier 2ch project indentation are unchanged.
- **Affected routes:** /work/better, /work/fanndrop-wallet, /work/blish-pay, /work/fanndrop-create and /work/upace.
- **Verification performed:** Built all 16 routes from current main plus the narrow template change. Revisited all five live case studies at CSS widths 1363, 1090 and 454. Compared both preceding/following relative gaps for all 18 lists at each width: **54 list checks, zero failures**, within 0.1 CSS px. Selected desktop and phone screenshots were inspected. Live targeted checks used desktop dark, tablet light and phone dark states; the spacing CSS is shared across themes.
- **Card entrance follow-up:** The recent Home/Work entrance code remains deployed. On live Work, a below-viewport card initially had opacity 0, showed partial opacity and positive Y translation during entry, then settled at opacity 1/transform none. This was directly observed in desktop and phone browser states, closing the earlier inability to check live playback. It does not establish a complete motion matrix.
- **Broader coverage:** Rediscovered the same 16 public routes and sampled rendered typography/geometry in desktop/tablet/phone × light/dark combinations (96 paired route states), waiting for font readiness. The only raw typography candidates in this comparison were non-equivalent text wrappers/duplicate labels, not confirmed typography regressions. Forty-eight paired states still reported pending image assets; those are not certified as settled full-page visual passes.
- **Coverage not tested:** Full cold-cache hero timing, all hover/focus entry/exit samples, real touch-device behavior, all breakpoint boundaries and the complete reduced-motion matrix remain open. Browser zoom supplied narrower CSS viewports and consequently a short phone-height viewport; the phone menu was opened/closed but its full-height layout was not certified from that view. No menu change was made on that evidence.
- **Publication/commit:** [b93b0a4b](https://github.com/manuelbalogun/portfolio-rebuild/commit/b93b0a4b1783f7edb2da575960722c2a7858a3af), Vercel deployment 68WxFB6ZKgiQZpudogZPjoBPBoTE, reported successful and checked on the live domain.
- **Rollback reference:** Parent e919d097be12fa59cef08357244db836dca4eaca. Revert only the list-spacing changes in src/pages/[...route].astro, preserving the card entrance and later unrelated edits.
- **Supersedes:** The “surrounding list margins still differ” note in the 22 November audit. Full-site parity remains an ongoing task.

---

### 23 November 2026 — Midday desktop interaction spot checks

**Scope and source:** Compared the live Work, Better/Read Next, and About states in the same Chrome browser at a measured CSS viewport of 1363 × 936. GitHub main remained `b93b0a4b1783f7edb2da575960722c2a7858a3af`. This was targeted follow-up coverage, not another complete all-route audit.

- **Work card:** The Better image bounds matched at 928 × 579.0625px. Both overlays used rgba(0, 0, 0, 0.4), with a settled opacity of 1. Read-only samples observed intermediate opacity on hover entry and exit on each site. Those samples establish that the transitions run; they are not synchronized frame-by-frame timing certification.
- **Better / Read Next:** The actual FannDrop Wallet image region matched at 928 × 580px with an 8px corner radius. The Framer link wrapper includes caption height, so comparing its full bounds with Vercel's image anchor would give a false height discrepancy. Both overlays had the same fill and intermediate entry opacity.
- **About / Vercel testimonial carousel:** Advancing to the end placed the final Tobi card's right edge at 1138px, exactly matching the container's right edge. Next was disabled at the end. Clicking Previous restored Next to enabled. This reconfirms the Vercel end clamp and reverse control, not a fresh complete Framer-versus-Vercel carousel motion comparison.
- **Phone coverage limitation:** Browser zoom still produces a 454 × 312 CSS viewport. Normal window resize shortcuts did not yield a reliable full-height phone viewport. Do not use this geometry to certify mobile menu placement or make speculative layout changes.

**Outcome:** No repeatable new disparity was confirmed in these specific checks. No website code was changed and no deployment was necessary. Full responsive breakpoint boundaries, reduced-motion behavior, cold-cache hero timing, and the remaining interactive state matrix stay open; untested states are not passing.

### 24 November 2026 — About capability and History tool card parity

**Confirmed mismatch:** Both routes share `src/components/ProgramGrid.astro`. Framer's icon backgrounds have an 8px radius; Vercel used 14px. On desktop hover, Framer kept the card stationary without a visible shadow. Vercel added a translateY(-8px) lift and a 12px/20px shadow; intermediate and settled hover values were observed directly. The number labels declared DM Mono without loading it, so fallback-font metrics and a forced 1.4 line height also changed card height.

**Changes made:**
- Matched icon backgrounds to the measured 8px radius.
- Removed the extra hover lift, shadow, border change, and their transitions from these static information cards.
- Loaded the exact regular DM Mono Latin font URL observed in the Framer stylesheet, with font-display: swap; matched the reference's normal label line height.

**Publication:** First correction `83d70a653ca13e7442c4a409b1b7ebcd4de68664`, followed by the font correction `a71b1bb618ee889601c1fad01908734cff914d22`. Final Vercel deployment `CsKjy2eeekPBUpFsTuoYfmpiD72s` reported successful. Both edits built all 16 pages successfully. The live production domain delivered the final correction.

**Live verification:** Compared all six cards on each of /about and /history at CSS widths 1363px, 1090px, and 545px, in light and dark themes: 12 paired component states, 72 individual card comparisons. Fonts were awaited before the final measurements. Icon radii, heading foreground colours, and card border colours matched in every sampled state. Heights matched exactly at tablet/phone widths and within 0.03125px at desktop. Number-label heights matched after the actual DM Mono font loaded. A real desktop pointer hover and exit on the deployed History card both retained transform:none and box-shadow:none, matching Framer's static treatment. Representative live screenshots were inspected internally.

**Other coverage this run:** Rediscovered the 15 linked routes from the live homepage and visited those plus /404 on both sites. The initial desktop DOM heading samples showed matching project/article title and section typography. Some initial samples were taken while fonts, lazy images, or entrance animations were pending; those are discovery observations, not settled visual passes. No claim is made that every route received complete visual or interaction verification.

**Coverage still open:** Full-height phone menu behavior, real touch devices, both sides of every breakpoint, reduced-motion matrix, complete cold-cache hero timings, all route/theme screenshots, and the full hover/focus/entry/exit matrix remain incomplete. Narrower widths used Chrome zoom (1090 × 749 and 545 × 374 CSS viewport), suitable for the measured component styles but not certification of phone-height layouts.

**Rollback:** Review later changes, then restore only ProgramGrid.astro to its state at `b93b0a4b1783f7edb2da575960722c2a7858a3af` to undo this run. Framer was preserved. The recurring audit remains active.

### 24 November 2026 — Midday numbered research-list correction

**Confirmed mismatch:** On /work/blish-pay, the User research “Key findings” ordered list retained browser-default 40px padding and native outside markers. Framer places markers at the copy edge and text 2ch inside. The gap above the list was 24px on desktop/tablet and 35px on phone in Vercel, versus 12px in Framer at every measured width. This ordered list had not been covered by the earlier unordered-list fixes.

**Change:** In `src/pages/[...route].astro`, added project-only ordered-list styling: zero list padding, a 12px top margin, 2ch item padding, and absolute `counter(list-item) "."` markers. Removed the competing bottom margin from paragraphs/headings immediately preceding a project ordered list. Existing unordered-list rules and article-list styling remain preserved.

**Publication and build:** Commit [e87145c1](https://github.com/manuelbalogun/portfolio-rebuild/commit/e87145c1811db8a566d3dd71576b4dc876262a7e). All 16 pages built successfully. Vercel deployment `36E84jqcEQ8u5sWo8kFdueQaRXsg` reported successful; the live domain was reloaded and verified.

**Live evidence and regressions:** Compared all 19 lists across the five project pages (18 unordered and the BlishPay ordered list) at CSS widths 1363px, 1090px, and 545px, in both themes: 30 paired route states and 114 individual list comparisons. Fonts were awaited before measurements. Every matched list retained its marker definition, text inset, and preceding gap within 0.1px of Framer. The ordered-list inset measured approximately 24.61px desktop, 21.89px tablet, and 19.15px phone; its preceding gap matched 12px throughout. Actual phone and desktop screenshots were inspected; markers displayed 1. and 2. correctly. Curly/straight apostrophes were normalized only for matching repeated list text in the audit, without editing content.

**Broader discovery:** Visited all 15 linked routes plus /404 on both sites, and compared matched rendered paragraph/heading typography after font readiness. A blockquote-wrapper difference was not treated as a typography error: Framer puts the visible quote typography on nested paragraphs. Wrapper widths for headings/captions also were not treated as visible errors. Initial Home introduction height and offscreen/lazy-content measurements were not certified as settled differences.

**Limits:** This is targeted list verification, not a full-site pass. Full cold-cache hero timing, all hover/focus/entry/exit states, reduced-motion behavior, and responsive boundary coverage remain open. Narrower widths used browser zoom (1090 × 749 and 545 × 374 CSS viewports); full-height phone menu placement and real-device touch behavior remain unverified.

**Rollback:** Restore only the ordered-list additions and preceding-ordered-list selector changes from this commit after reviewing later edits. Parent source is `a71b1bb618ee889601c1fad01908734cff914d22`. Framer was preserved; recurring parity work remains active.

### 24 November 2026 — Independent repository media, fonts and CMS snapshot

**User-authorized goal:** Duplicate the active site's media and CMS content into the repository so the rebuild can operate independently of Framer before a domain migration.

**What already existed:** All nine case-study/article CMS entries were already stored in `src/data/cms/`, with About, History and page content also in JSON. Most original media and all five videos already had repository copies. The remaining dependency was primarily the runtime image helper requesting responsive Framer CDN versions rather than using those local files.

**Implemented in [cb9f1849](https://github.com/manuelbalogun/portfolio-rebuild/commit/cb9f18492356eeb6f6e64e4bcc3404c89a4a171d):**
- Copied 108 responsive image variants without recompression and added the missing social-preview original.
- Verified all 62 pre-existing media files against their production Git blob hashes and preserved them unchanged.
- Changed `asset()` and `imageSources()` to serve local repository files. Missing required local media/variants now fail the build rather than falling back to Framer.
- Copied DM Sans and DM Mono font files, retained the existing local Big Shoulders file, and included OFL licences. Active font delivery no longer uses Google font servers.
- Localized project social-preview images; their absolute URLs use the stable Vercel hostname so they remain valid before and after the custom-domain cutover. Canonical page URLs retain ayodejibalogun.com.
- Added `src/data/media-manifest.json` with 168 media entries (60 original references and 108 variants), local paths, provenance URLs, dimensions where available, sizes and SHA-256 hashes. Provenance URLs are documentation, not runtime requests.
- Added `MEDIA-INDEPENDENCE.md` with content locations, maintenance notes and rollback instructions.
- Added `scripts/check-local-assets.mjs` to the build command, checking built HTML/CSS for missing local media/fonts and external core-resource delivery dependencies.

**Verification before publication:** All 16 pages built successfully. The final release artifact passed 420 local resource-reference checks. Local browser checks exercised all 16 built pages at 1440px, 1024px and 390px widths in light/dark modes (96 states), with external requests blocked. Every image loaded; no Framer or Google font requests were attempted. These are asset-independence checks, not a claim of complete visual or interaction parity with Framer.

**Publication and live verification:** Main advanced from `e87145c1811db8a566d3dd71576b4dc876262a7e` to `cb9f18492356eeb6f6e64e4bcc3404c89a4a171d`. Vercel deployment `EjopKbTX1wvYapNXJzQeT8LYDW72` reported successful. All 16 live pages responded as expected (including the custom 404), and all 174 checked live images/font/support files matched their local SHA-256 checksums. No live page or resource verification failed. The five unchanged videos were preserved and Git-hash verified locally; they were excluded from the full-file live download check.

**Scope and remaining external services:** Framer was preserved. This work did not change domain DNS or cancel a subscription. Spotify/Notion embeds, resume/email/social links remain intentional external services. Historical Framer exports and media provenance can still contain Framer URLs; active media and font delivery does not depend on them. Editing Framer's CMS does not automatically update the checked-in content snapshot.

**Rollback:** The previous production source is `e87145c1811db8a566d3dd71576b4dc876262a7e`. The migration commit preserves all copied assets in version history. Revert the migration or restore only delivery-related source files after reviewing later edits. Existing local uncommitted edits in the older checkout were preserved by using a separate current-source working directory.

### 24 November 2026 — Restored image color on Vercel

The About portrait and eight FannDrop Wallet graphics now use full-color AVIF with responsive WebP fallbacks. Commit [f9731c36](https://github.com/manuelbalogun/portfolio-rebuild/commit/f9731c36187f36e644f26c90b46326740f92bc47) adds 34 responsive image sizes in both formats. The media manifest records 34 direct Framer responses and their alternate-format transcodes. The images remain independent of Framer at runtime.

All 16 pages built and 480 local asset references passed verification. Vercel deployment `BQtQWrDConLPRgU8SoVDzXhgK376` succeeded. All nine images decoded in Chrome at desktop and phone widths. Twenty-six live AVIF and WebP variants matched local SHA-256 hashes and expected content types.

### 24 November 2026 — Restored Vercel image layout

The image color fix allowed the AVIF source element to occupy an empty grid slot. This displaced the About portrait and biography and added 420px of desktop spacing to FannDrop Wallet. The shared image component now hides the source from layout while retaining AVIF selection and the WebP fallback. Vercel deployment 9gq3NfusNBk5EkxU9QQc35jbRMZ2 succeeded. Production browser checks scanned all 16 routes at desktop width and verified the About, Home, Work, Wallet and Better routes at tablet and phone widths.

### 25 November 2026 — Portfolio-wide image color restored

Published 84 local WebP variants for 29 additional images. The broader fix uses the existing image elements and keeps the responsive AVIF and WebP delivery already in place for the portrait and Wallet. Vercel deployment 3PouoScnek7MMW8TDkWC3YnSZ8fk succeeded. Checked 12 affected routes at desktop and phone widths. Across those routes, 35 upgraded images decoded in the browser. Eight live variants for the three remaining lazy-loaded images matched the expected content type and repository hashes.

### 25 November 2026 — Canonical SEO files published

Vercel now serves sitemap.xml and robots.txt. The sitemap is generated from the same routes as the site and lists 15 public URLs on ayodejibalogun.com. The 404 page is excluded from the sitemap. Verified both endpoints, all 15 live Vercel routes and their canonical tags, and an HTTP 404 for a nonexistent URL. Vercel deployment 23pNgqTrGHW8TztB3FZgSt8mNqdV succeeded. Ayodeji will handle the DNS switch separately.

### 25 November 2026 — Pre-cutover parity audit

Live audit attempted all 16 public and error routes at 1440px, 1024px, and 390px in dark mode. Sampled headings and body text generally matched in computed type metrics. Corrected after a settled render at 390px. Both sites stack the About capability cards and History tool cards in a single column. Early Framer measurements captured a transient layout and overstated the height differences. The settled recheck measured About at 5546px on Framer and 5578px on Vercel, and History at 3026px on Framer and 3020px on Vercel. Corrected after the Homepage exploration video loaded on both sites at 1024px. Both render the video at 343 by 684px and place the caption 16px below it. The earlier 494px figure compared absolute page positions while Framer still used a 150px video placeholder. After the media loaded, the Vercel video and caption both started 40px higher in the page. The early total-height reading was invalid. Both phone menus opened, with link positions about 10px lower on Vercel. Vercel theme persistence and testimonial advance were observed. Full animation timing, hover, real touch, light-theme and reduced-motion parity were not certified. Read-only audit. DNS and production site files were not changed.

## 25 November 2026. Responsive spacing corrections

Vercel production was updated from GitHub main while the public domain remained on Framer. The 10 px vertical offset in phone-menu navigation was corrected and checked at 390 × 740, 390 × 900 and 430 × 900. The footer links retained their matching positions.

About’s portrait-to-bio gap and section spacing were corrected. The tablet content width was set to the Framer reference, including at 810 px where the previous 90% limit added a line to the bio. The measured section positions matched at 430, 810, 1024 and 1440 px after fonts and the capability grid loaded. At 390 px the listening section remained up to 6 px higher on Vercel. Both production sites display a single column of capability cards at 390 px after the Framer grid initializes. Tablet History’s second job now starts at the same measured position at 1024 px.

The shared case-study layout now applies the 20 px hero margins on tablet and removes them on phone. The FannDrop Create caption “Homepage exploration” is 16 px below its video once the media loads, so no caption spacing change was made. This pass covered the reported layout differences. A complete interaction and animation parity check remains open.

## 25 November 2026. Hero reload and interaction review

Compared the live hero at 390, 1024 and 1440 px. Both sites retained matching sampled letter widths for the initial A. Vercel reached its hero font-ready state across the three widths. Sampled desktop frames showed the stagger and bounce with Big Shoulders and no visible fallback swap. Browser cache was not disabled and frame capture was sampled. This does not certify slow or uncached playback.

Reviewed the deployed source for work-card reveal, reduced-motion handling and carousel controls. The browser stopped responding during the live carousel pass. Full carousel, hover, reduced-motion and physical phone checks remain open. This review made no production changes.

## 25 November 2026 — Scheduled audit: portrait walkthrough backgrounds restored

**Confirmed disparity:** The portrait video wrappers on `/work/better` and `/work/fanndrop-create` were constrained to the phone width and had transparent backgrounds. The published Framer reference uses a full-column dark panel behind each centered phone video. This audit confirms the current mismatch; it does not establish when the historical regression was introduced.

**Fix:** Changed only the portrait-video CSS in `src/pages/[...route].astro`. The wrapper now spans the content column with background `#131718`, an 8px radius, and centered children. The existing video widths are retained: Better 360px on desktop/tablet and 260px on phone; FannDrop Create 343px and 240px. Vertical padding remains 80px on desktop/tablet and 60px on phone. The caption remains 16px below the video. Desktop walkthrough videos, media bytes, CMS content, playback scripts, and Framer were unchanged.

**Release:** Commit [7000e649](https://github.com/manuelbalogun/portfolio-rebuild/commit/7000e649e4dd6810ae8b621f94515f275aab17ba), parent `159df69f90c93ecb846d464dd14791a9d78b325c`. A preview-branch deployment succeeded (`6Uux2qKvFb3RnEaiPiLapfMgJ8oK`); its dashboard required sign-in, so preview visual verification was unavailable. Main was then advanced with an expected-head guard. Production deployment `ChLhfeSKrja8uZtaei11FA9VZ4G3` succeeded, and the live production CSS and rendered result were verified. Reverting this commit restores the prior CSS.

**Verification:** Built all 16 pages and passed the 449-reference local asset check. All 16 production routes returned the expected HTTP status (15 successful pages plus the custom 404). In the same Chrome browser, compared the affected panel styles and video widths on both live sites at CSS viewports 1363×936, 1090×749, and 545×374, in light and dark themes (12 paired component states). Panel widths matched: 928px, 730px, and approximately 485.275px. Color, radius, padding and centering matched; centering differences were below 0.001px. Inspected actual screenshots of the restored production panels at desktop, tablet and phone sizes. Both Vercel videos loaded (readyState 4). FannDrop Create retained its 684px desktop/tablet and approximately 478.6px phone video heights; Better retained 746px and approximately 538.775px. These are unchanged local-video proportions, not newly measured Framer loaded-height parity.

**Coverage and limits:** Rediscovered 15 linked public routes and visited those plus the custom 404 on both sites. Initial route heading/font samples were discovery checks; immediate Vercel samples often still reported fonts loading, and the two sites were not consistently in the same theme during that broad navigation pass. Those samples are not settled visual passes. The focused panel comparisons above did use matching themes, with font readiness rechecked. Framer video metadata remained unavailable (readyState 0 / 150px placeholders) in this browser, so full loaded panel-height and playback-timing parity were not certified. Browser zoom supplied narrower CSS widths; real touch and full-height phone behavior remain untested. The local build preview could not be reached from this browser; no local browser pass is claimed. Full cold-cache hero timing, all entry/exit hover/focus states, reduced-motion coverage, all breakpoint boundaries, testimonials, article quote interactions and full-page screenshot coverage remain open. Untested states remain unchecked. The recurring audit remains active.

## 25 November 2026. Testimonial dividers, article lists and parity audit

**Testimonial dividers.** Published matching 1 px dividers at 27% foreground opacity on both sites. The chosen contrast falls between the previous stronger Vercel line and the faint Framer line. Live About pages were checked in light and dark mode. Framer production version `73f2ce076` and Vercel commit [86d881b9](https://github.com/manuelbalogun/portfolio-rebuild/commit/86d881b9f71e78d42b60e4d26f02c4cc576a26ed).

**Stakeholder article.** Restored the Vercel list counters for the 1–4 causes and 1–8 strategies, including the eight a/b pairs. Then indented Take Notes and Design Records under item 8, Document Everything, on both sites. Vercel nests the pair in the article markup and Framer uses an article-scoped styling rule. Verified live alignment with items 1–7 at 390, 1024 and 1440 px. Framer production version `9b5291d23` and Vercel commits [c80d343d](https://github.com/manuelbalogun/portfolio-rebuild/commit/c80d343ddfd6b09bec53480049cb80da78cba71d) and [4512de31](https://github.com/manuelbalogun/portfolio-rebuild/commit/4512de31789e651cc1d36c83989ae72ad8467dc0).

**Shared article list indentation.** Checked all four writing articles. The Stakeholders, Onboarding and Marketing articles contain 31 lists in total. Replaced the fixed 24 px Vercel inset with a font-relative 2ch inset and verified all 31 list text insets on both live sites at 390, 1024 and 1440 px. Measured the same 19.14, 21.88 and 24.61 px inset per level at those widths. The fourth article, As AI makes creation easier, taste becomes everything, has no body lists. Vercel commit [5d17b15b](https://github.com/manuelbalogun/portfolio-rebuild/commit/5d17b15bc7e619c25356701b3366040925090d5c), production deployment [GQyud5cktcBgRLPGc1AbL8GaYLQR](https://vercel.com/ayodeji-baloguns-projects/portfolio-rebuild/GQyud5cktcBgRLPGc1AbL8GaYLQR).

**Recurring parity audit.** Kept the existing 12-hour interval. The revised audit starts with route-by-route comparisons of rendered content, including list markers, ordering, nesting, indentation and case-study media containers. It records which routes, viewports, themes and states were compared or remain untested. The prior run verified the walkthrough panels in detail and checked route availability. Full coverage under the revised instructions has yet to be demonstrated. After any DNS cutover, the audit uses a confirmed Framer-hosted URL or a verified saved Framer reference.

**Deferred editorial direction.** Keep the current design in use. If revisited, explore a more compact opening that retains the Big Shoulders wordmark and portrait, brings selected work into view sooner, and gives project previews clearer roles and outcomes. Start with the homepage and the Better case-study opening on a preview branch. References were [Oyindamola Ajibike](https://ajibikeo.com/), [Oleksandr Plyuto](https://plyuto.design/), [Seun Badejo](https://seun.design/) and [Eric Sin](https://ericsin.com/). This was a design discussion.

### 2026-11-25 — Direct contact form email delivery, X social links, and scrolling footer alignment

- **Platform:** Vercel (`src/components/ContactPage.astro`, `src/components/Layout.astro`, `src/components/SocialTicker.astro`).
- **Request:** Enable direct email delivery on the Contact form, append `X` to contact links and the footer ticker, and match Contact/Writing footer ticker placement and font readiness to Framer.
- **Previous behavior:** Contact form opened an email draft (`Open email draft 🚀`); `X` link was absent from contact/footer social lists; scrolling social ticker did not gate reveal on `Big Shoulders` font readiness.
- **Implemented behavior:** Connected the Contact form to Web3Forms (`https://api.web3forms.com/submit`) with button text `Send message 🚀` (retaining `mailto:` fallback if unconfigured), matched form field/button heights (`40px` inputs, `150px` min-height textarea, `55px` submit button), tablet `730px` container width, `-0.03em` button letter-spacing, a subtle hover state (`85%` foreground mix), and a `12px` status message gap. Appended `X` (`https://x.com/ayodejibalogun`) to Contact page links, mobile menu contact links, and the footer social ticker. Aligned Writing and Contact scrolling footer placement with Framer and waited for `Big Shoulders` font readiness before revealing the scrolling social ticker.
- **Affected routes/components:** `/contact`, `/writing`, and all routes rendering `Layout.astro` / `SocialTicker.astro`.
- **Publication/commits:** [32269184](https://github.com/manuelbalogun/portfolio-rebuild/commit/322691845418879c6e6f42bc07cd81f239300577), [fda4c756](https://github.com/manuelbalogun/portfolio-rebuild/commit/fda4c7567105837f668ed48e4f8b5bf371d8f18d), [daaaca18](https://github.com/manuelbalogun/portfolio-rebuild/commit/daaaca18212d211ab9a366d7a6b771a36764931a), [e2ddd2a6](https://github.com/manuelbalogun/portfolio-rebuild/commit/e2ddd2a667e284596e6cccfcd5679ec6a6084190), [8c7a1591](https://github.com/manuelbalogun/portfolio-rebuild/commit/8c7a159121b46bf9b655b0f29bf39b7b3a44c780), [d7ec7161](https://github.com/manuelbalogun/portfolio-rebuild/commit/d7ec7161b569d0597a064e7a1d41d8d773421adb), [f8fcd4a6](https://github.com/manuelbalogun/portfolio-rebuild/commit/f8fcd4a6c36b2b27cc43e10f91a77447331e247d), [e08f9336](https://github.com/manuelbalogun/portfolio-rebuild/commit/e08f93363d3d6e02d7ac11e3cf619f3465e5beb9), and [f27a8a6f](https://github.com/manuelbalogun/portfolio-rebuild/commit/f27a8a6fe40ef04ee2ad8d94164d031b4499ae18).
- **Rollback reference:** Parent `5d17b15bc7e619c25356701b3366040925090d5c`.

### 2026-11-25 — Custom domain cutover to Vercel and Framer domain disconnect

- **Platform:** Vercel, Namecheap DNS, and Framer.
- **Request:** Switch `ayodejibalogun.com` to the Vercel Astro build and disconnect it from Framer.
- **Previous behavior:** `ayodejibalogun.com` pointed to Framer (`31.43.160.6` / `31.43.161.6` and `www` → `sites.framer.app.`), while Vercel served on `portfolio-rebuild-pi.vercel.app`.
- **Implemented behavior:** Connected `ayodejibalogun.com` as the primary Production domain on Vercel and configured `www.ayodejibalogun.com` as a `308 Permanent Redirect` to `ayodejibalogun.com`. Updated Namecheap DNS to Vercel (`A` `@` → `216.198.79.1`, `CNAME` `www` → `1751bf5d3a2aeff6.vercel-dns-017.com.`). Disconnected `ayodejibalogun.com` from Framer while retaining the published Framer reference at `https://wondrous-perspective-211470.framer.app`.
- **Affected routes/components:** All 16 public/error routes on `https://ayodejibalogun.com`, `sitemap.xml`, and `robots.txt`.
- **Verification performed:** Confirmed blue `Valid Configuration` and SSL certificate issuance on Vercel for both `ayodejibalogun.com` (`Production`) and `www.ayodejibalogun.com` (`308` → `ayodejibalogun.com`), and confirmed removal of `ayodejibalogun.com` in Framer Domains settings with `wondrous-perspective-211470.framer.app` remaining at Latest version.
- **Coverage not tested:** Post-cutover full 16-route live HTTP/browser crawl across viewports.
- **Publication/version/commit:** Vercel production head `f27a8a6fe40ef04ee2ad8d94164d031b4499ae18`; no source code changes required for the DNS switch itself.
- **Rollback reference:** Restore Framer DNS records in Namecheap (`A` `@` → `31.43.160.6` and `31.43.161.6`; `CNAME` `www` → `sites.framer.app.`) and reconnect `ayodejibalogun.com` in Framer Domains settings.
- **Supersedes:** Earlier Section 2 and Section 19 notes stating that `ayodejibalogun.com` pointed to Framer and that domain cutover was open. Future parity audits must use `https://wondrous-perspective-211470.framer.app` as the published Framer reference and `https://ayodejibalogun.com` as the live Vercel rebuild.
- **Remaining work:** Optionally update social-preview OpenGraph image hostnames from `portfolio-rebuild-pi.vercel.app` to `ayodejibalogun.com` if desired, and use `wondrous-perspective-211470.framer.app` as the Framer reference URL in future parity audits.

### 2026-11-25 — Migrate Google Analytics G-66PM5J9TKV and block search indexing on Framer reference

- **Platform:** Framer and Vercel (`src/components/Layout.astro`).
- **Request:** Block search engine indexing on the Framer `.framer.app` reference site and migrate Google Analytics Measurement ID `G-66PM5J9TKV` from Framer to the Vercel Astro build now serving `ayodejibalogun.com`.
- **Previous behavior:** `G-66PM5J9TKV` was configured in Framer settings while the Vercel Astro build had no GA4 tag.
- **Implemented behavior:** Added a `Start of <head>` custom code snippet (`<meta name="robots" content="noindex, nofollow">`, Run once, All pages) in Framer and cleared `G-66PM5J9TKV` from Framer settings so reference visits to `wondrous-perspective-211470.framer.app` are not tracked. Added the GA4 `gtag.js` script (`G-66PM5J9TKV`) to the shared `<head>` in `src/components/Layout.astro`.
- **Affected routes/components:** All 16 generated routes in `src/components/Layout.astro`.
- **Verification performed:** Built all 16 routes locally (`astro build && node scripts/check-local-assets.mjs`), passing 478 local asset reference checks with no Framer or Google Fonts dependency. Verified live production HTML delivery of `<script async src="https://www.googletagmanager.com/gtag/js?id=G-66PM5J9TKV"></script>` and `gtag('config', 'G-66PM5J9TKV')` on `https://ayodejibalogun.com/`.
- **Coverage not tested:** Live browser network beacon check for `google-analytics.com/g/collect`.
- **Publication/version/commit:** [27582825](https://github.com/manuelbalogun/portfolio-rebuild/commit/275828250d114df11875685b8fb7844904bc4363).
- **Rollback reference:** Parent `e6688a51d25e8ad869050481422132a7d32191c3`. Revert the 7-line `gtag.js` snippet in `src/components/Layout.astro`.
- **Supersedes:** Framer-hosted GA4 tracking on `ayodejibalogun.com`.
- **Remaining work:** None for GA4 setup.

### 2026-11-26 — Match spacing between items 7 and 8 in Stakeholder article

- **Platform:** Both Vercel (`src/data/cms/navigating-friction-with-stakeholders-as-a-designer.json`) and Framer (`CustomCodeNode` `uMuKA1DQA`, `Stakeholder article · item 8 indentation`).
- **Request:** Fix the missing vertical gap between item 7 (*Handle Conflicts Calmly*) and item 8 (*Document Everything*) in `/writing/navigating-friction-with-stakeholders-as-a-designer` on both Vercel and Framer so it matches the spacing between items 1 through 7.
- **Previous behavior:** Items 1 through 6 were each separate `TextNumberedList` (`<ol start="N">`) blocks with `24px` vertical separation, while item 8 was a second `TextListItem` (`<li>`) inside item 7's `<ol start="7">`, leaving `0px` vertical separation after item 7's closing paragraph.
- **Implemented behavior:** On Vercel, split item 8 (*Document Everything* and its nested `a. Take Notes` / `b. Design Records` list) into its own `TextNumberedList` block with `"start": 8`. On Framer, updated `CustomCodeNode` `uMuKA1DQA` (`Stakeholder article · item 8 indentation`) to add `html:has(link[rel="canonical"][href$="/writing/navigating-friction-with-stakeholders-as-a-designer"]) main ol[start="7"] > li + li { margin-block-start: 24px; }`.
- **Affected routes/components:** `/writing/navigating-friction-with-stakeholders-as-a-designer` on both `https://ayodejibalogun.com` and `https://wondrous-perspective-211470.framer.app` / `https://madebydeji.framer.website`.
- **Verification performed:** Built all 16 routes locally (`astro build && node scripts/check-local-assets.mjs`), passing 478 local asset reference checks, and verified live production HTML delivery of `<ol start="8">` on `https://ayodejibalogun.com/writing/navigating-friction-with-stakeholders-as-a-designer`. Verified live Framer delivery and full-page screenshot on `https://wondrous-perspective-211470.framer.app/writing/navigating-friction-with-stakeholders-as-a-designer`.
- **Coverage not tested:** None for the targeted desktop/mobile list gap rule.
- **Publication/version/commit:** Vercel commit [290770dd](https://github.com/manuelbalogun/portfolio-rebuild/commit/290770dd1047dbe235d72f868295e818e9f77b81); Framer production publication **2bef92f72**.
- **Rollback reference:** Vercel parent `c917b0d85407e154b83ff7cf245f9848aaa5df16`; Framer prior publication `321c697d8`.
- **Supersedes:** None.
- **Remaining work:** None.

### 2026-11-26 to 2026-11-29 — Responsive spacing, article rhythm, sticky header, and case-study video refinements

- **Platform:** Vercel (`src/components/AboutPage.astro`, `src/components/Cards.astro`, `src/components/Layout.astro`, `src/pages/[...route].astro`).
- **Implemented behavior:**
  - **About & Tablet Spacing (`76936547`, `2e9b4383`, `41df37ed`):** Matched tablet About section gap after testimonials, matched About tablet footer height to Framer, and configured the About `naijafitfam.com` wellness link to open in a new tab (`target="_blank" rel="noopener noreferrer"`).
  - **Writing & Recent Posts (`e570e99d`, `f0ed34d5`, `b2d4ceac`, `7c6f51b0`):** Applied the Read Next link style (`Gs1F4qtm8`) to `VIEW ALL POSTS`, matched tablet article list widths and date alignment to Framer, matched article paragraph and list rhythm across breakpoints (including `35px` phone paragraph/list rhythm), and matched the first Recent Posts card spacing on tablet.
  - **Navigation, Home Separator & Case-Study Media (`aa9d4687`, `d84b5a39`, `d9e761c1`, `45d98f58`, `78999d31`):** Matched case-study media spacing at tablet and phone breakpoints, matched phone menu header flow and minimum link row height, matched Home `WORK` / `WRITING` separator arrow motion to Framer, removed the `30px` body top inset and set sticky navigation height to `80px`, and kept case-study walkthrough videos free of native browser controls (`controls` attribute removed even when autoplay is paused or reduced motion is active).
- **Publication/commits:** [76936547](https://github.com/manuelbalogun/portfolio-rebuild/commit/769365479a4e74b86ed2aa32df04cd2677ca0f9e) through [78999d31](https://github.com/manuelbalogun/portfolio-rebuild/commit/78999d31a3dddffc43a5bbfe4a9039bcb91d2593).

### 2026-11-30 — Mobile project card descriptions set to 100% width and 3-line clamp

- **Platform:** Vercel (`src/components/Cards.astro`, `src/components/Layout.astro`).
- **Request:** Change mobile project descriptions under the title on archive pages/sections (Home, Work, Read Next) to fill 100% of the container width and stop after 3 lines, replacing the earlier 15-word pre-truncated format.
- **Previous behavior:** `Cards.astro` rendered two `<p>` elements—`<p class="long">` (`Archive Description Full`, shown on desktop/tablet) and `<p class="short">` (`Archive Description`, pre-truncated at 15 words in the CMS and shown on mobile `< 810px`). Additionally, `.card-caption p { text-wrap: balance }` in `Layout.astro` was declared after the mobile `@media (width < 810px) { .card-caption p { text-wrap: pretty } }` rule, causing mobile lines to balance narrower than 100% container width and stop after 15 words (~2 lines).
- **Implemented behavior:** Updated `Cards.astro` to render `f['Archive Description Full']` across all viewports and updated `@media (max-width: 809px)` in `Layout.astro` so `.card-caption p` uses `width: 100%; max-width: 100%; text-wrap: wrap; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden`.
- **Affected routes/components:** `/`, `/work`, and Read Next cards on `/work/better`, `/work/fanndrop-wallet`, `/work/blish-pay`, `/work/fanndrop-create`, and `/work/upace`.
- **Verification performed:** Built all 16 routes locally (`astro build && node scripts/check-local-assets.mjs`), passing 478 local asset reference checks.
- **Coverage not tested:** Framer editor copy (if the Framer CMS `Archive Description` field is also updated separately).
- **Publication/version/commit:** [efa2a9c8](https://github.com/manuelbalogun/portfolio-rebuild/commit/efa2a9c8b2afd442d617fbe637f13431fe03880e).
- **Rollback reference:** Parent `78999d31a3dddffc43a5bbfe4a9039bcb91d2593`.
- **Supersedes:** The earlier 15-word phone truncation rule (`Archive Description` `.short` paragraph and mobile `text-wrap: balance`/`pretty`).
- **Remaining work:** If desired, reconnect Framer MCP and copy `Archive Description Full` into `Archive Description` (or bind Mobile project card descriptions to `Archive Description Full` with `textWrap: "wrap"` and `textTruncation: 3`) in Framer so the Framer reference matches this deliberate override.

### 2026-11-30 — Mobile card cascade fix, Framer sync, and unattended sandbox build wrapper

- **Platform:** Both Vercel (`src/components/Cards.astro`, `src/components/Layout.astro`, `scripts/build.mjs`, `package.json`) and Framer (CMS `Work` mobile bindings).
- **Request:** Confirm mobile project card descriptions fill 100% width with 3-line clamp on both Vercel and Framer, and fix Astro telemetry `EPERM` errors during unattended Windows sandbox builds.
- **Previous behavior:** Astro bundles multiple `<style is:global>` blocks in `Layout.astro` in reverse order (Block 3 → Block 2 → Block 1), allowing the unscoped `.card-caption p { text-wrap: balance }` rule to override the mobile `text-wrap: wrap` rule. Running `astro build` in the Windows sandbox also failed with `EPERM` writing Astro telemetry config.
- **Implemented behavior:** Scoped desktop `text-wrap: balance` on `.card-caption p` to `@media (min-width: 810px)`, removed dead `.short`/`.long` rules, and added a fallback `f['Archive Description Full'] ?? f['Archive Description']` in `Cards.astro`. On Framer, rebound Phone card CMS fields (`ROr8g_Kfxga4fKYpjA`, `LJg_bjUtflrsLErpn3`, `GUu0wpcwiJmg3chqvR`) to `ldw8YWkO7` (`Archive Description Full`) with `textWrap: "pretty"`. Added `scripts/build.mjs` setting `ASTRO_TELEMETRY_DISABLED=1` and wired `package.json` `"build"` to `node scripts/build.mjs && node scripts/check-local-assets.mjs`.
- **Affected routes/components:** `/`, `/work`, and Read Next cards across all 5 case studies; build tooling.
- **Verification performed:** Visually verified live Vercel and Framer mobile cards at `390×844` via browser subagents; verified clean sandbox build passing all local asset checks.
- **Publication/version/commit:** Vercel commits [7811dd9](https://github.com/manuelbalogun/portfolio-rebuild/commit/7811dd941fe5405b8638fd3a4518382f64b4b764) and [d483c75](https://github.com/manuelbalogun/portfolio-rebuild/commit/d483c75b881e6e3a46cd90d9a5017b8c7b99bd9d); Framer production version **0d586ca2f**.
- **Rollback reference:** Parent `efa2a9c8b2afd442d617fbe637f13431fe03880e`.
- **Supersedes:** Earlier open Framer sync note in the previous 30 November entry.

### 2026-12-02 to 2026-12-03 — About page public Spotify playlist embed

- **Platform:** Both Vercel (`src/components/AboutPage.astro`) and Framer (`Hsoyax2PJ`).
- **Request:** Update the `/about` Spotify playlist embed to the 2026 playlist and fix signed-out visitors seeing an empty/unplayable widget.
- **Previous behavior:** Initial update pointed to Spotify's algorithmic Wrapped playlist (`37i9dQZEVXgIZik1624nP6`), which Spotify restricts from playing or listing tracks in public embeds for signed-out visitors.
- **Implemented behavior:** Updated the `/about` Spotify iframe on both Vercel and Framer to the user-owned public playlist copy `44FgVdUWKnyYCug390JnQ8` ("My Top Songs 2026 · Dèjì").
- **Affected routes/components:** `/about` (`src/components/AboutPage.astro`).
- **Verification performed:** Verified full tracklist rendering and preview playback on live `/about`.
- **Publication/version/commit:** Vercel commits [36a259e](https://github.com/manuelbalogun/portfolio-rebuild/commit/36a259e6cd7633cbc66b28dc1827f292488278e3) and [f2f23be](https://github.com/manuelbalogun/portfolio-rebuild/commit/f2f23be1c3386458bd5c6d5f4907ba6553ebc1c8); Framer production versions **bae55e23a** and **808f89f24**.
- **Rollback reference:** Parent `d483c75b881e6e3a46cd90d9a5017b8c7b99bd9d`.

### 2026-12-03 & 2026-12-15 — Cloud parity check migrated to daily Vercel Cron

- **Platform:** Vercel (`api/parity-check.mjs`, `vercel.json`, `scripts/parity-check.mjs`).
- **Request:** Run automated portfolio parity checks in the cloud 24/7 regardless of local PC power state without hitting GitHub billing restrictions.
- **Previous behavior:** Local Antigravity automation only ran while the PC was awake; an initial GitHub Actions workflow (`.github/workflows/parity-check.yml`, commit `37df73c`) hit `startup_failure` due to an account-level GitHub billing lock even after making the repository public.
- **Implemented behavior:** Removed `.github/workflows/parity-check.yml` and added a zero-billing Vercel Cron serverless endpoint (`api/parity-check.mjs` + `vercel.json`) running daily at `0 8 * * *` UTC (9:00 AM `Africa/Lagos`). Verifies 17 live Vercel vs. Framer invariants (status codes, routes, canonical tags, SEO files, assets, metadata) and emails `manuelbalogun@gmail.com` via Web3Forms on any failure.
- **Affected routes/components:** `/api/parity-check`, `vercel.json`.
- **Verification performed:** Live-probed `https://ayodejibalogun.com/api/parity-check` — returned `HTTP 200` with `17/17` checks passing in `347ms`.
- **Publication/version/commit:** Vercel commits [37df73c](https://github.com/manuelbalogun/portfolio-rebuild/commit/37df73ccb486e5ea8d524d5bf62b1b356e4b8e58) and [b762efa](https://github.com/manuelbalogun/portfolio-rebuild/commit/b762efaed4e2d707ef0205c632733891f9113f32).
- **Rollback reference:** Parent `6afd4dfa1b1144ad117b667ed750b391c06e68dc`.

### 2026-12-04 — Project reorder and cyclic Read Next links

- **Platform:** Both Vercel (`src/lib/content.ts`, `src/data/cms/*.json`) and Framer (`Work` CMS collection `qpPVJojwi`, `$control__oUrUp85Rz`).
- **Request:** Reorder portfolio projects on Home and Work to **1. BlishPay, 2. FannDrop Wallet, 3. FannDrop Create, 4. Better, 5. Upace**, and wire each project's Read Next card to the following project cyclically (Upace → BlishPay).
- **Previous behavior:** Previous order placed Better first with non-cyclic Read Next references.
- **Implemented behavior:** Updated display ordering in `src/lib/content.ts` and Framer `Work` CMS, and updated all five `Works` (Read Next) references in `src/data/cms/*.json` and Framer to form the exact cycle: BlishPay → FannDrop Wallet → FannDrop Create → Better → Upace → BlishPay.
- **Affected routes/components:** `/`, `/work`, and all 5 `/work/*` case studies on both Vercel and Framer.
- **Verification performed:** Built all 16 routes and verified live card order and Read Next links on both `https://ayodejibalogun.com` and Framer production.
- **Publication/version/commit:** Vercel commit [3b6e928](https://github.com/manuelbalogun/portfolio-rebuild/commit/3b6e928c95a7c2feccfffb6c8e73edfb351343a6); Framer production version **b658f8ddf**.
- **Rollback reference:** Parent `f2f23be1c3386458bd5c6d5f4907ba6553ebc1c8`.

### 2026-12-14 & 2026-12-18 (morning) — Homepage parallax portrait resize and touch support (later superseded)

- **Platform:** Both Vercel (`src/components/Layout.astro`, `src/pages/[...route].astro`) and Framer.
- **Implemented behavior:** Reduced the original homepage parallax portrait by 25% on desktop/tablet (`132×210px`) and 15% on mobile (`75×119px`) in commit [6afd4df](https://github.com/manuelbalogun/portfolio-rebuild/commit/6afd4dfa1b1144ad117b667ed750b391c06e68dc) (Framer production **6fc92a4c4**), and added `pointermove`/`pointerdown` touch/tap response on mobile in commit [f82f58a](https://github.com/manuelbalogun/portfolio-rebuild/commit/f82f58a23ae4608ad7e761e35e856762f90462a4).
- **Supersedes / Superseded by:** On Vercel, superseded later on 18 December 2026 by the new Clean Editorial homepage hero (`e907f00`). Retained on the Framer reference (`6fc92a4c4`).

### 2026-12-18 — Theme-responsive tactile CSS Polaroid on About page (Vercel + Framer synced)

- **Platform:** Both Vercel (`src/components/AboutPage.astro`) and Framer (`AboutPolaroid.tsx` + 4 theme-aware Color Style Tokens `mIPprzhah`, `sSGeuUoO_`, `FP67LT6vg`, `vL3uGXSs5` on `/about`).
- **Request:** Replace the static rounded portrait on `/about` with a realistic tactile Polaroid frame that looks natural in both light and dark modes.
- **Previous behavior:** Static rounded-rectangle portrait image (`ResponsiveImage`) without frame styling.
- **Implemented behavior:** Wrapped the cooler grey studio portrait inside `<figure class="about-polaroid">` with `-1deg` default tilt (straightening smoothly to `0deg` on hover), `deji · lagos` monospace typewriter caption, no tape, and height stretched flush with the `.about-bio` column on desktop/tablet (`1:1` square crop on mobile). Fixed dark subpixel rotated edges (`background: #d0d0d0` light / `#2a2927` dark, removed `1px` inset shadow, added `backface-visibility: hidden`). Made the frame theme-responsive: warm cream matte stock (`#f4f1ea`) in Light mode and matte charcoal **Black Frame** (`#1f1e1c`, soft off-white caption `rgba(240,240,240,.72)`, portrait `brightness(.9) contrast(1.03)`) in Dark mode so it doesn't glare against the dark canvas.
- **Affected routes/components:** `/about` (`src/components/AboutPage.astro`).
- **Verification performed:** Built all 16 routes and visually verified in light and dark modes across desktop and mobile.
- **Publication/version/commit:** Vercel commits [1273acd](https://github.com/manuelbalogun/portfolio-rebuild/commit/1273acd3080cc15d0469e37230784f7d222f3486), [739591f](https://github.com/manuelbalogun/portfolio-rebuild/commit/739591fd59888b190c415bd4d7af6883389c7c94), [784eafc](https://github.com/manuelbalogun/portfolio-rebuild/commit/784eafc0e5692c102150fb6c704da036a40e127a), [69c5d1c](https://github.com/manuelbalogun/portfolio-rebuild/commit/69c5d1cf07a669d7876d3a8d0b96702a67fdff9a), and [d54a70f](https://github.com/manuelbalogun/portfolio-rebuild/commit/d54a70fd923c2dff7846a395f1e6408e88f818bb); Framer production version **62f8a6200**.
- **Rollback reference:** Vercel parent `f82f58a23ae4608ad7e761e35e856762f90462a4`; Framer prior production `6fc92a4c4`.
- **Supersedes:** Static rounded About portrait on both Vercel and Framer.

### 2026-12-18 — Clean Editorial homepage hero, section heading scale, uniform theme toggle, and mobile header polish (Vercel + Framer synced)

- **Platform:** Both Vercel (`src/pages/[...route].astro`, `src/components/Layout.astro`) and Framer (`EditorialHero.tsx`, `Content/Title Separator` `ZDnsAJh4J`, `Theme Toggle Switch` `ogLdiMm4J`, `Top Navigation` `iAkryEDCJ`, Home `augiA20Il`).
- **Request:** Evolve the homepage hero away from the oversized `AYODEJI / BALOGUN` name poster toward a clean editorial pattern, refine section headings and spacing, upgrade the header theme toggle, and polish mobile header alignment.
- **Previous behavior:** Full-width `260px` `Big Shoulders` name banner with floating parallax portrait; `WORK` / `WRITING` uppercase `Big Shoulders` headings with animated line/arrow dividers; older theme switcher proportions; mobile header with menu icon left, centered logo, and logo shifting `12px` right when opening the mobile menu.
- **Implemented behavior:**
  - **Clean Editorial Hero (`e907f00` → `a149db3`, `c27f6df`):** Left-aligned editorial hero aligned with `#selected-work`, featuring a `48×48` rounded avatar with pulsing green availability dot (`Ayodeji Balogun` / `Senior Product Designer · Lagos`), DM Sans positioning headline (`Building digital experiences people love — with craft and speed.`, `clamp(24px, 3.52vw, 37px)`, `-0.05em`), single-paragraph bio with an inline **FannDrop** concentric pill badge (official white vector mark from `fanndrop.com/fanndrop-logo.svg` on `#16a34a` emerald circle, linking to `/work/fanndrop-wallet`) plus `Gs1F4qtm8` text links to **Naija Fitfam** (`https://naijafitfam.com`) and **Better** (`/work/better`), and two compact Framer-proportioned CTAs (`36px` tall, `0 14px` padding, `8px` radius, `13.5px` semibold, `line-height: 1`): **`See my work`** (`/work`) and **`More about me`** (`/about`).
  - **Section Headings (`c27f6df` → `cdc70ef`):** Renamed `WORK` → **`Selected work`** and `WRITING` → **`Writing`**, removed `.home-heading-lines` line/arrow animations, adopted the portfolio's existing responsive **`ZEoQfvVE0`** heading token (`22px` desktop → `20px` tablet → `16px` mobile, DM Sans bold), and tightened bottom spacing to `40px` desktop/tablet and `24px` mobile.
  - **Theme Switcher & Mobile Header (`8ca9e13`, `c27f6df`, `efbd325`, `790c92c`):** Upgraded the theme toggle to a uniform `38×20px` high-contrast sliding pill (`16×16px` `var(--fg)` knob, `18px` slide) across desktop, tablet, mobile, and open mobile menu. Reordered the mobile header (`≤ 809px`) so the D-logo sits left, the menu icon sits right, and the theme toggle sits `12px` left of the menu icon; removed the leftover `#phone-menu .logo { width: 44px; height: 44px }` rule and matched `#phone-menu .header-row` to `height: 80px` so the D-logo stays locked in place when opening the mobile menu.
- **Affected routes/components:** `/` (`src/pages/[...route].astro`) and global header/mobile menu across all 16 routes (`src/components/Layout.astro`).
- **Verification performed:** Built all 16 routes cleanly after every commit and visually verified desktop, tablet, and mobile layouts in light and dark modes (including FannDrop SVG mark, button vertical centering, heading scale, and mobile menu transition).
- **Publication/version/commit:** Vercel commits [e907f00](https://github.com/manuelbalogun/portfolio-rebuild/commit/e907f005e285d001e57bef9b1ea61f7ba9c373e0) through [790c92c](https://github.com/manuelbalogun/portfolio-rebuild/commit/790c92c4fe68b47e9262e112537520bae2e732e1); Framer production version **62f8a6200** (`https://madebydeji.framer.website`).
- **Rollback reference:** Vercel parent `69c5d1cf07a669d7876d3a8d0b96702a67fdff9a`; Framer prior production `6fc92a4c4`.
- **Supersedes:** Giant Big Shoulders homepage hero banner, animated `WORK`/`WRITING` separator lines, legacy theme toggle dimensions, and centered mobile header layout on both Vercel and Framer.

### 2026-12-18 (evening) & 2026-12-19 — Hero typography & pill badges, Recent Posts parity, radial theme wipe, Dark default, and 2-column `More work` showcase (Vercel + Framer synced)

- **Platform:** Both Vercel (`src/pages/[...route].astro`, `src/components/Layout.astro`, `src/components/Cards.astro`, `src/components/MoreWork.astro`, `src/data/more-work.json`, `public/media/more-work/*.mp4`, `public/media/naijafitfam-favicon.png`) and Framer (`EditorialHero.tsx`, `MoreWork.tsx`, `YsmBQc7Yh`, `Top Navigation` `iAkryEDCJ`, `About` testimonials).
- **Implemented behavior:**
  - **Hero Copy, Pill Badges & Scale (`bebfa99` → `8de33d6`):** Updated headline to `Building digital experiences people love, from first idea to shipped product.` (`clamp(20.5px, 3vw, 31.5px)`), increased identity block (`17.25px` / `15px`, `5px` gap), switched hero bio to responsive **Body 18 (`LEAww0nCS`)**, added inline circular-icon pills for **Naija Fitfam** (localized favicon on `#000`) and **Better** (20×20 circular pie SVG `#2d2d2d`/`#4f7bfe`) alongside **FannDrop**, aligned pills via `vertical-align: middle; transform: translateY(-0.04em); margin-inline: 2px`, reduced D-logo by 15% (`17×21.25px`), and reduced desktop section heading bottom margin to `32px`.
  - **Recent Posts Titles (`f88cec3`, `2c21a58`):** Matched article `Recent Posts` title typography (`ynp2uU0R9`, full foreground color) and hover underline (`n8cnDcXiJ` / Framer `WRCqY_KV9`) to project card titles.
  - **Radial Circular Theme Wipe & Dark Default (`5b629f1`, `fcf1213`, `a227246`):** Added native View Transitions API circular reveal expanding from the theme toggle center (`1100ms cubic-bezier(0.32, 0.72, 0, 1)`, instant fallback for reduced motion / unsupported browsers). Set **Dark mode** as the default theme on every fresh visit (`sessionStorage` preserves manual switches within a session).
  - **2-Column `More work` Section (`df9b37f` → `a34b993`):** Added a 2-column video showcase section between `Selected work` and `Writing` with 9 projects in order: **1. Launcht VC** (`Webflow`, `launcht.vc`), **2. DCSTW** (`Webflow`, `dcstw.com`), **3. DevFestDC** (`Webflow`, `devfestdc.org`), **4. Gotocourse** (`Web App Design`), **5. The Outdoorers** (`Web Design`, `theoutdoorers.co`), **6. Talstack** (`Web App Design`), **7. Tangerine** (`Web Design`), **8. Hivenify** (`Cross Platform App`), **9. CityLab Professionals** (`Webflow`). Live-URL cards open in a new tab (`↗`); non-URL cards open a `<dialog>` video preview modal with non-sticky hover (`:has(:focus-visible)` + blur on close) and `background: transparent; clip-path: inset(0 round 8px)` (eliminating dark corner bleed).
  - **About Testimonials (`d00875e`):** Removed `01`/`02`/`03` numbers and divider lines above testimonial cards (and reset Framer `--panel-top: 0px` in `vSjQ9UeKb`).

### 2026-12-20 & 2026-12-21 — Left-aligned nav, animated Sun/Moon icon, `4:3` featured covers, `0.5px` dark hairline, and floating `View project` cursor pill (Vercel + Framer synced)

- **Platform:** Both Vercel (`src/components/Layout.astro`, `src/components/Cards.astro`, `src/components/MoreWork.astro`, `src/data/cms/*.json`, `public/media/*-cover.jpg`) and Framer (`Top Navigation` `iAkryEDCJ`, `Theme Toggle Switch` `ogLdiMm4J` + `ThemeIcon.tsx`, `Work` CMS `qpPVJojwi`, `Project Item` `ooBB9h_pf`, `Project Navigation Card` `Qk2zcj4xH`, `MoreWork.tsx`, Color Token `jMktd3ziB`, `YsmBQc7Yh`).
- **Implemented behavior:**
  - **BlishPay Copy (`7dde9e6`):** Updated `"trust challenges"` → `"trust issues"` across both platforms.
  - **Navigation & Sun/Moon Toggle (`d816a16`, `0aa5f12`, `7de365b`, `fd1fd60`, `f97ac44`):** Removed the temporary Dual Arc border-beam experiment (`60a1368`/`e6105ef`), left-aligned desktop/tablet nav links `32px` right of the D-logo (removed Framer's legacy `minWidth: 100px` on `Logo`), replaced the sliding pill theme switcher with an animated filled 12-ray **Sun** (dark mode) / **Crescent Moon** (light mode) icon (`500ms cubic-bezier(0.23, 1, 0.32, 1)` swap, `scale(0.9)` press feedback, muted-to-foreground hover), added a smooth `150ms` muted hover state and vertical alignment fix to the D-logo, and aligned mobile header spacing (`gap: 0` + `12px` switch-to-menu margin on Vercel; `scale: 1` + `32px` centered `Menu Holder` on Framer).
  - **Hero Width & Heading Scale (`3346a90`, `8d1aaa8`, `c4da2fb`):** Tuned hero bio to `max-width: 750px` and headline to `max-width: 580px`; standardized `Selected work`, `More work`, and `Writing` headings to **Semi-bold (`600`)** matching `ZEoQfvVE0` across both sites.
  - **Desktop Dark-Mode `0.5px` Hairline (`177ebfc`, `89d2a86`):** Added a subtle `0.5px` inset silver/grey border (`rgba(240, 240, 240, 0.16)`) to project cards and videos on desktop (`width >= 1200px`) in dark mode only (via `:root[data-theme="dark"]` on Vercel and native Framer Color Token `jMktd3ziB`).
  - **New `4:3` Archive & Read Next Covers (`270332e` → `f073090`):** Added a separate **`Card Image`** field (`cardImg43` in Framer `Work` CMS; `"Card Image"` in Vercel `src/data/cms/*.json`) and switched Homepage, `/work`, and Read Next cards to **`4:3`** (`696px` at `928px` desktop) with 5 studio-monochrome renders (`blishpay-cover.jpg`, `fanndrop-wallet-cover.jpg`, `fanndrop-create-cover.jpg`, `better-cover.jpg`, `upace-cover.jpg`) while preserving each case study's original `Featured Image` as its hero.
  - **Cursor-Following `View project` Pill (`d17f855`):** Replaced the darkening hover overlay on `Selected work`, `/work`, `Read Next`, and `More work` with a theme-responsive floating **`View project`** pill (`var(--fg)` bg / `var(--bg)` text) that tracks the mouse smoothly on fine-pointer devices and hides on leave, scroll-out, click, or modal open.
- **Verification performed:** Built all 16 Astro routes (`423` local asset references verified, zero external font/Framer delivery dependencies) and published Framer production (`https://madebydeji.framer.website`, `status: ready`, `changesCount: 0`).
- **Publication/version/commit:** Vercel commits [bebfa99](https://github.com/manuelbalogun/portfolio-rebuild/commit/bebfa99ca02826a97dcbee106914f266bf544cb6) through [f073090](https://github.com/manuelbalogun/portfolio-rebuild/commit/f073090521047c9903b3df79960db67a2744b1a7); Framer production synced and published through 21 December 2026.

## Appendix A. Available Vercel commit history

This appendix is generated from the repository’s returned commit list. Dates below are converted to Africa/Lagos. Commit subjects are retained verbatim. These are implementation records; they do not independently certify full visual or interaction parity.

| Lagos date/time | Commit | Recorded change |
| --- | --- | --- |
| 21/12/2026, 02:22 | [f073090](https://github.com/manuelbalogun/portfolio-rebuild/commit/f073090521047c9903b3df79960db67a2744b1a7) | Update BlishPay 4:3 cover to neutral grey backdrop |
| 21/12/2026, 02:19 | [d17f855](https://github.com/manuelbalogun/portfolio-rebuild/commit/d17f85520188093b57851bb96f7a64a3e8413ce6) | Replace project hover darkening with cursor-following View project pill |
| 21/12/2026, 02:05 | [f3263d8](https://github.com/manuelbalogun/portfolio-rebuild/commit/f3263d8f3d4f95062ca42ca6a2ea7ae99db6b8ba) | Update BlishPay 4:3 cover to dual iPhone lavender mockup |
| 21/12/2026, 01:37 | [f5535df](https://github.com/manuelbalogun/portfolio-rebuild/commit/f5535dfbfd3880457f350befe8a44dfaf4e13ab1) | Update Better 4:3 cover to silver-gloved handheld iPhone mockup |
| 21/12/2026, 01:20 | [b07f9d4](https://github.com/manuelbalogun/portfolio-rebuild/commit/b07f9d473f123dc83be8363ce64f28affc05b8c7) | Update FannDrop Create 4:3 cover to neutral grey backdrop |
| 21/12/2026, 01:13 | [5ca276b](https://github.com/manuelbalogun/portfolio-rebuild/commit/5ca276bec02f450f5dafab46515dde0336e3aa7c) | Update Upace 4:3 cover to handheld tablet mockup |
| 21/12/2026, 01:09 | [45400c2](https://github.com/manuelbalogun/portfolio-rebuild/commit/45400c258409ee9d32e9336ae640ada0c90382aa) | Update Upace, FannDrop Create, and FannDrop Wallet 4:3 covers |
| 21/12/2026, 00:24 | [9ec8689](https://github.com/manuelbalogun/portfolio-rebuild/commit/9ec868962a34862e3052dcb1cbc25e3e9527809d) | Revert Upace card cover to MacBook mockup |
| 21/12/2026, 00:03 | [42ec512](https://github.com/manuelbalogun/portfolio-rebuild/commit/42ec512403920e28f2d402ba50454c4bcc773ff7) | Try armchair iPad cover for Upace |
| 20/12/2026, 23:44 | [270332e](https://github.com/manuelbalogun/portfolio-rebuild/commit/270332eca718a093b84247d9af2b421b7ed08e69) | Add 4:3 featured card covers for archive and Read Next views |
| 20/12/2026, 22:16 | [89d2a86](https://github.com/manuelbalogun/portfolio-rebuild/commit/89d2a869b7765b0122c4f1783eae06b8c379ceff) | Make desktop project hairline 0.5px dark-mode only |
| 20/12/2026, 22:13 | [177ebfc](https://github.com/manuelbalogun/portfolio-rebuild/commit/177ebfc7f7cac5f666bd6bbc40ef04b2b68b7461) | Add subtle 1px silver/grey inset border to desktop project media |
| 20/12/2026, 22:02 | [c4da2fb](https://github.com/manuelbalogun/portfolio-rebuild/commit/c4da2fbca2142ab99108ae30c9916bd245148ac1) | Match homepage section headings to semi-bold (600) ZEoQfvVE0 scale |
| 20/12/2026, 21:22 | [f97ac44](https://github.com/manuelbalogun/portfolio-rebuild/commit/f97ac44a432df5e32582de3797ee09aa55cb85c4) | Add smooth 150ms hover transition to D-logo |
| 20/12/2026, 21:16 | [fd1fd60](https://github.com/manuelbalogun/portfolio-rebuild/commit/fd1fd6056378afaaf7c8b97c234ea2ab7ea7314a) | Reset mobile header gap to keep 12px switch-to-menu spacing |
| 20/12/2026, 21:05 | [7de365b](https://github.com/manuelbalogun/portfolio-rebuild/commit/7de365b2058c58eb04c849dfb10ec868bb0a1f27) | Replace pill theme toggle with animated sun/moon icon |
| 20/12/2026, 20:54 | [8d1aaa8](https://github.com/manuelbalogun/portfolio-rebuild/commit/8d1aaa8f23da741ae5d65fcd071cdbc226f46a34) | Narrow hero headline max-width to 580px for balanced two-line break |
| 20/12/2026, 20:51 | [0aa5f12](https://github.com/manuelbalogun/portfolio-rebuild/commit/0aa5f12e0806727f9242352fc6d23a5005c031d4) | Left-align desktop/tablet nav menu next to D-logo (32px gap) |
| 20/12/2026, 20:44 | [3346a90](https://github.com/manuelbalogun/portfolio-rebuild/commit/3346a906f1a942bab9d4f48bc71fc2e67e9460a0) | Widen hero headline (780px) and bio (750px) to balance desktop column |
| 20/12/2026, 20:35 | [d816a16](https://github.com/manuelbalogun/portfolio-rebuild/commit/d816a16c95ac362b38d316cc80af06ca35c2ff07) | Remove project border beam animations and right-align desktop nav menu |
| 20/12/2026, 16:37 | [7dde9e6](https://github.com/manuelbalogun/portfolio-rebuild/commit/7dde9e647ab8954d90b2f57b25421c311e4ff426) | Update BlishPay copy: 'trust challenges' -> 'trust issues' |
| 20/12/2026, 00:37 | [a34b993](https://github.com/manuelbalogun/portfolio-rebuild/commit/a34b993f976ce9776c4527902df37807ff85c35a) | Move The Outdoorers to 5th in More work order |
| 20/12/2026, 00:34 | [e48fb4a](https://github.com/manuelbalogun/portfolio-rebuild/commit/e48fb4a262327b868352c10c88eff6d7566ef3de) | Add The Outdoorers (Web Design, theoutdoorers.co) to More work |
| 20/12/2026, 00:08 | [d00875e](https://github.com/manuelbalogun/portfolio-rebuild/commit/d00875eb4877832cb97813186426af2ef6f820e8) | Remove testimonial card numbers and divider lines on About page |
| 20/12/2026, 00:01 | [7331f7e](https://github.com/manuelbalogun/portfolio-rebuild/commit/7331f7e5c5c77f6a77e6684ac5b83e26bbea8b23) | Remove dark corner bleed on More work video cards |
| 19/12/2026, 23:53 | [a227246](https://github.com/manuelbalogun/portfolio-rebuild/commit/a227246302fc02b84401e0b70eb330d00bb9bf19) | Set dark mode as the default theme on fresh visits |
| 19/12/2026, 23:49 | [27cf8c4](https://github.com/manuelbalogun/portfolio-rebuild/commit/27cf8c43b30393e3d3b6aae6cfd9ce87716d0d49) | Prevent sticky hover state on More work cards after closing lightbox |
| 19/12/2026, 23:43 | [dce620b](https://github.com/manuelbalogun/portfolio-rebuild/commit/dce620bf727d838b09709a3a9ff5588439ee3911) | Rename Launcht to Launcht VC in More work |
| 19/12/2026, 23:38 | [a5aa24e](https://github.com/manuelbalogun/portfolio-rebuild/commit/a5aa24e557cb323ad754a483d336c227b9a9e517) | Reorder More work projects (Launcht first through Hivenify, CityLab Professionals 8th) |
| 19/12/2026, 23:34 | [361aecf](https://github.com/manuelbalogun/portfolio-rebuild/commit/361aecfba878ecb6feff0cbf461b6d09fb1b9023) | Update More work tags for Talstack, Gotocourse, Tangerine, and Hivenify |
| 19/12/2026, 23:29 | [c1f8c2e](https://github.com/manuelbalogun/portfolio-rebuild/commit/c1f8c2e1cfafebf1b33fba2db96f6e0a031069f5) | Add DevFestDC (Webflow, devfestdc.org) to More work section |
| 19/12/2026, 23:21 | [622c127](https://github.com/manuelbalogun/portfolio-rebuild/commit/622c127df332b3bd53b0fdb8ff7230c873ad659b) | Add Launcht (Webflow, launcht.vc) to More work section |
| 19/12/2026, 23:12 | [df9b37f](https://github.com/manuelbalogun/portfolio-rebuild/commit/df9b37f49682fd46e1e5d3ac224681458e81a52c) | Add 2-column More work section with 6 video showcases and preview modal |
| 19/12/2026, 18:05 | [0e8f3af](https://github.com/manuelbalogun/portfolio-rebuild/commit/0e8f3afd91df0bc561cbe1495c13152938898a59) | Reduce theme switcher track width by 25% (29x20px, 16px knob, 9px slide) |
| 19/12/2026, 17:50 | [fcf1213](https://github.com/manuelbalogun/portfolio-rebuild/commit/fcf1213df3d2e61199efc52f21389539d4cdf19b) | Slow radial theme wipe to 1100ms with smoother cubic-bezier(0.32, 0.72, 0, 1) |
| 19/12/2026, 17:47 | [5b629f1](https://github.com/manuelbalogun/portfolio-rebuild/commit/5b629f13dc68db2059041eddf7e8aafb80561036) | Add radial circular View Transition wipe for light/dark theme switch |
| 19/12/2026, 14:39 | [e6105ef](https://github.com/manuelbalogun/portfolio-rebuild/commit/e6105ef252875e7afbee44157d0b11f75b544728) | Keep Dual Arc project border beam bright white (2px) in both light and dark modes |
| 19/12/2026, 14:34 | [60a1368](https://github.com/manuelbalogun/portfolio-rebuild/commit/60a136864ae8719e900b761b739e2cac22b5c4d8) | Add Dual Arc clockwise border beam on hover for project featured images |
| 19/12/2026, 14:25 | [8de33d6](https://github.com/manuelbalogun/portfolio-rebuild/commit/8de33d6712831b1a1aaec9242c8d880db5f895af) | Reduce D-logo size by 15% (17x21.25px) and increase hero name/role spacing to 5px |
| 18/12/2026, 21:20 | [9306c02](https://github.com/manuelbalogun/portfolio-rebuild/commit/9306c0284cc2d28646de07315b6e0893928ba503) | Use responsive Body 18 (LEAww0nCS) on hero bio and update closing phrase |
| 18/12/2026, 20:16 | [2c21a58](https://github.com/manuelbalogun/portfolio-rebuild/commit/2c21a58c53b36d221b4a89097b6a14d5da2cd68d) | Match Recent Posts title typography (ynp2uU0R9) to project link titles |
| 18/12/2026, 20:11 | [f88cec3](https://github.com/manuelbalogun/portfolio-rebuild/commit/f88cec3172501eef360f14c4ab91f724ab23d760) | Add hover underline to Recent Posts title links matching project titles |
| 18/12/2026, 20:02 | [6e71d09](https://github.com/manuelbalogun/portfolio-rebuild/commit/6e71d091bee0e01e29ab93bdba53c197abf3727f) | Update homepage hero headline copy |
| 18/12/2026, 19:36 | [f4dac50](https://github.com/manuelbalogun/portfolio-rebuild/commit/f4dac50798343236ffb40024128b28528464cadb) | Increase hero author/role by 15% and reduce hero headline by 15% |
| 18/12/2026, 19:23 | [a17d4fc](https://github.com/manuelbalogun/portfolio-rebuild/commit/a17d4fc3decd50652b1c550115bc5ebbcab7e8bc) | Align hero pills with vertical-align: middle and symmetric margin |
| 18/12/2026, 19:07 | [4bda749](https://github.com/manuelbalogun/portfolio-rebuild/commit/4bda7493f412dab5e84055508f9b5ed34b331a88) | Rearrange FannDrop sentence in homepage hero bio |
| 18/12/2026, 18:59 | [ac3757f](https://github.com/manuelbalogun/portfolio-rebuild/commit/ac3757fa61223dcc4d54557ed463d8100eb82a9d) | Add Naija Fitfam (favicon) and Better (SVG) pill badges to homepage hero |
| 18/12/2026, 18:48 | [57ebbe5](https://github.com/manuelbalogun/portfolio-rebuild/commit/57ebbe55b58d551f286702d760211b0109aa39d6) | Update FannDrop hero copy and reduce desktop section heading spacing to 32px |
| 18/12/2026, 18:37 | [bebfa99](https://github.com/manuelbalogun/portfolio-rebuild/commit/bebfa99ca02826a97dcbee106914f266bf544cb6) | Update homepage hero bio copy ('simple and intuitive', wellness communities) |
| 18/12/2026, 18:10 | [d54a70f](https://github.com/manuelbalogun/portfolio-rebuild/commit/d54a70fd923c2dff7846a395f1e6408e88f818bb) | Make About Polaroid theme-responsive with matte charcoal Black Frame in dark mode |
| 18/12/2026, 18:01 | [790c92c](https://github.com/manuelbalogun/portfolio-rebuild/commit/790c92c4fe68b47e9262e112537520bae2e732e1) | Keep mobile D-logo locked in place when opening mobile menu |
| 18/12/2026, 17:58 | [cdc70ef](https://github.com/manuelbalogun/portfolio-rebuild/commit/cdc70efc3260f46657a20fbf9a964ff6151b2031) | Reduce mobile section heading bottom margin to 24px |
| 18/12/2026, 17:55 | [efbd325](https://github.com/manuelbalogun/portfolio-rebuild/commit/efbd32556d4afd95ca3e849ccb678c7e6d6019a9) | Reduce theme switcher proportions by 15% uniformly (38x20px, 16px knob) across all breakpoints and mobile menu |
| 18/12/2026, 17:47 | [04c736a](https://github.com/manuelbalogun/portfolio-rebuild/commit/04c736a3e5658bb59602cf0f6121c8f6009bc76e) | Rename Work section to Selected work, remove line/arrow animations, and tighten heading spacing (40px desktop/tablet, 32px mobile) |
| 18/12/2026, 17:38 | [f02b3b0](https://github.com/manuelbalogun/portfolio-rebuild/commit/f02b3b09da161b43be6516cb94b7e9e592993a72) | Use responsive ZEoQfvVE0 heading token (22px -> 20px -> 16px) for homepage Work and Writing headings |
| 18/12/2026, 17:34 | [c45d8d2](https://github.com/manuelbalogun/portfolio-rebuild/commit/c45d8d2be7af23252ff68962d068a1b6e457fcbc) | Set homepage section headings (Work, Writing) to 22px with -0.05em letter-spacing |
| 18/12/2026, 17:29 | [c27f6df](https://github.com/manuelbalogun/portfolio-rebuild/commit/c27f6df211addb9f043ef3ab2649bebd734dc5cd) | Polish FannDrop pill geometry, switch section headings to DM Sans Title Case, align mobile header (logo left, toggle 12px left of menu), and fix button vertical centering |
| 18/12/2026, 17:17 | [a149db3](https://github.com/manuelbalogun/portfolio-rebuild/commit/a149db3154045126ac588418431836f822d224cd) | Reduce hero heading size by 20% and refine buttons to compact Framer proportions |
| 18/12/2026, 17:15 | [03ae52f](https://github.com/manuelbalogun/portfolio-rebuild/commit/03ae52ff56b2f78670ee0dbf356df71e558a4afe) | Restore emerald green (#16a34a) FannDrop pill icon backdrop |
| 18/12/2026, 17:12 | [84befaa](https://github.com/manuelbalogun/portfolio-rebuild/commit/84befaaeee08cf2a77508b6856a198de620bed46) | Switch FannDrop pill icon backdrop to monochrome black (#111) |
| 18/12/2026, 17:06 | [a992f3c](https://github.com/manuelbalogun/portfolio-rebuild/commit/a992f3c1c0a13b22079d9aa87b0c0c289b245d55) | Use official FannDrop SVG mark from fanndrop.com in hero pill badge |
| 18/12/2026, 16:55 | [1938d2c](https://github.com/manuelbalogun/portfolio-rebuild/commit/1938d2c2e37fffa7be5d73065d25516908ac56c1) | Merge hero bio into single paragraph and style FannDrop as inline pill badge |
| 18/12/2026, 16:47 | [233e7d1](https://github.com/manuelbalogun/portfolio-rebuild/commit/233e7d13a3237bd2c36ca02592f572ea07269f2f) | Refine hero buttons (Framer sizing), tighten heading tracking, and expand bio with FannDrop, Naija Fitfam, and Better links |
| 18/12/2026, 16:38 | [8ca9e13](https://github.com/manuelbalogun/portfolio-rebuild/commit/8ca9e134ca852ef7960c30621a9eba16d2e9d736) | Upgrade header theme toggle to high-contrast sliding pill |
| 18/12/2026, 16:28 | [e907f00](https://github.com/manuelbalogun/portfolio-rebuild/commit/e907f005e285d001e57bef9b1ea61f7ba9c373e0) | Evolve homepage hero to Clean Editorial layout with compact avatar, positioning headline, and Work/About CTAs |
| 18/12/2026, 16:06 | [69c5d1c](https://github.com/manuelbalogun/portfolio-rebuild/commit/69c5d1cf07a669d7876d3a8d0b96702a67fdff9a) | Remove dark subpixel inner edge on tilted About Polaroid |
| 18/12/2026, 16:00 | [784eafc](https://github.com/manuelbalogun/portfolio-rebuild/commit/784eafc0e5692c102150fb6c704da036a40e127a) | Align About page Polaroid height flush with bio column on desktop and tablet |
| 18/12/2026, 15:49 | [739591f](https://github.com/manuelbalogun/portfolio-rebuild/commit/739591fd59888b190c415bd4d7af6883389c7c94) | Use cooler grey studio portrait in About Polaroid and remove masking tape |
| 18/12/2026, 15:38 | [1273acd](https://github.com/manuelbalogun/portfolio-rebuild/commit/1273acd3080cc15d0469e37230784f7d222f3486) | Add tactile CSS Polaroid frame with warm portrait and 'deji · lagos' caption on About page |
| 18/12/2026, 15:00 | [f82f58a](https://github.com/manuelbalogun/portfolio-rebuild/commit/f82f58a23ae4608ad7e761e35e856762f90462a4) | Enable homepage portrait parallax on mobile touch and tap |
| 15/12/2026, 00:13 | [b762efa](https://github.com/manuelbalogun/portfolio-rebuild/commit/b762efaed4e2d707ef0205c632733891f9113f32) | Replace GitHub Actions with daily Vercel Cron parity check (/api/parity-check) |
| 14/12/2026, 21:23 | [6afd4df](https://github.com/manuelbalogun/portfolio-rebuild/commit/6afd4dfa1b1144ad117b667ed750b391c06e68dc) | Reduce homepage parallax portrait by 25% on desktop/tablet (132x210) and 15% on mobile (75x119) |
| 04/12/2026, 09:25 | [3b6e928](https://github.com/manuelbalogun/portfolio-rebuild/commit/3b6e928c95a7c2feccfffb6c8e73edfb351343a6) | Reorder projects (BlishPay, FannDrop Wallet, FannDrop Create, Better, Upace) and update cyclic Read Next links |
| 03/12/2026, 00:15 | [f2f23be](https://github.com/manuelbalogun/portfolio-rebuild/commit/f2f23be1c3386458bd5c6d5f4907ba6553ebc1c8) | Use public Spotify playlist copy (44FgVdUWKnyYCug390JnQ8) on About page |
| 03/12/2026, 00:04 | [37df73c](https://github.com/manuelbalogun/portfolio-rebuild/commit/37df73ccb486e5ea8d524d5bf62b1b356e4b8e58) | Add 12-hour cloud GitHub Actions portfolio parity check workflow |
| 02/12/2026, 23:45 | [36a259e](https://github.com/manuelbalogun/portfolio-rebuild/commit/36a259e6cd7633cbc66b28dc1827f292488278e3) | Update About page Spotify playlist embed |
| 30/11/2026, 20:02 | [d483c75](https://github.com/manuelbalogun/portfolio-rebuild/commit/d483c75b881e6e3a46cd90d9a5017b8c7b99bd9d) | Disable Astro telemetry in build script for unattended sandbox builds |
| 30/11/2026, 19:31 | [7811dd9](https://github.com/manuelbalogun/portfolio-rebuild/commit/7811dd941fe5405b8638fd3a4518382f64b4b764) | Scope desktop text-wrap:balance to >=810px so mobile card descriptions fill 100% width |
| 30/11/2026, 15:37 | [efa2a9c8](https://github.com/manuelbalogun/portfolio-rebuild/commit/efa2a9c8b2afd442d617fbe637f13431fe03880e) | Fill mobile project card descriptions to 100% width with 3-line clamp |
| 29/11/2026, 04:30 | [78999d31](https://github.com/manuelbalogun/portfolio-rebuild/commit/78999d31a3dddffc43a5bbfe4a9039bcb91d2593) | Keep case study videos free of native controls |
| 29/11/2026, 04:14 | [45d98f58](https://github.com/manuelbalogun/portfolio-rebuild/commit/45d98f580fb51ac979d709154ea9e3faa35bb327) | Remove top inset and set sticky navigation to 80px |
| 28/11/2026, 15:20 | [d9e761c1](https://github.com/manuelbalogun/portfolio-rebuild/commit/d9e761c15c77e9874b1d1c1c195e4f327fa0723e) | Match home separator motion to Framer |
| 28/11/2026, 12:40 | [d84b5a39](https://github.com/manuelbalogun/portfolio-rebuild/commit/d84b5a39c4d931f7e990b2c7473c034a37c06ca8) | Match phone menu header flow and minimum link row height |
| 28/11/2026, 01:00 | [aa9d4687](https://github.com/manuelbalogun/portfolio-rebuild/commit/aa9d4687aeab401409b5fdb2be397f966636205f) | Match case-study media spacing at tablet and phone breakpoints |
| 27/11/2026, 12:30 | [7c6f51b0](https://github.com/manuelbalogun/portfolio-rebuild/commit/7c6f51b06d1fa5b1b1791105c0363cdaef0f69a6) | Match first Recent Posts card spacing on tablet |
| 27/11/2026, 12:23 | [b2d4ceac](https://github.com/manuelbalogun/portfolio-rebuild/commit/b2d4ceac6cd0382f92ac6e16ef6671171e9e359c) | Match article paragraph and list rhythm across breakpoints |
| 27/11/2026, 00:26 | [f0ed34d5](https://github.com/manuelbalogun/portfolio-rebuild/commit/f0ed34d5087d3401dcb7dee5f254a7ef7c800fa5) | Match tablet article list widths and date alignment to Framer |
| 26/11/2026, 23:22 | [41df37ed](https://github.com/manuelbalogun/portfolio-rebuild/commit/41df37ed8c69d266c31a353867f9ec8bc464f41b) | Open the About wellness link in a new tab |
| 26/11/2026, 23:07 | [e570e99d](https://github.com/manuelbalogun/portfolio-rebuild/commit/e570e99df6d760d1868d4e3ea67608ea9301fab9) | Use the Read Next link style for View all posts |
| 26/11/2026, 12:28 | [2e9b4383](https://github.com/manuelbalogun/portfolio-rebuild/commit/2e9b4383b09c9dbeaf41827d23331c6110a19bcf) | Match About tablet footer height to Framer |
| 26/11/2026, 12:22 | [76936547](https://github.com/manuelbalogun/portfolio-rebuild/commit/769365479a4e74b86ed2aa32df04cd2677ca0f9e) | Match tablet About section gap after testimonials |
| 26/11/2026, 04:01 | [b5ca5a4a](https://github.com/manuelbalogun/portfolio-rebuild/commit/b5ca5a4a3f5ce5c1e1650b608804dc36db9db64f) | Record Framer publication 2bef92f72 for stakeholder article item 7-8 spacing |
| 26/11/2026, 03:35 | [290770dd](https://github.com/manuelbalogun/portfolio-rebuild/commit/290770dd1047dbe235d72f868295e818e9f77b81) | Match spacing between items 7 and 8 in stakeholder article |
| 26/11/2026, 01:13 | [c917b0d8](https://github.com/manuelbalogun/portfolio-rebuild/commit/c917b0d85407e154b83ff7cf245f9848aaa5df16) | Match tablet testimonial heading gap to Framer |
| 26/11/2026, 01:05 | [8b084ea1](https://github.com/manuelbalogun/portfolio-rebuild/commit/8b084ea101d19766738222a2a3c7befbea415b61) | Remove extra paragraph gap before nested article lists |
| 26/11/2026, 00:59 | [6a34e858](https://github.com/manuelbalogun/portfolio-rebuild/commit/6a34e858a8f96c4423e4f606ed65531b25baca32) | Align article list markers with Framer copy-edge spacing |
| 25/11/2026, 22:02 | [053b2ef3](https://github.com/manuelbalogun/portfolio-rebuild/commit/053b2ef339a3ca8bf4357e164e3694f39321b8a4) | Document Google Analytics G-66PM5J9TKV migration in maintenance record |
| 25/11/2026, 22:00 | [27582825](https://github.com/manuelbalogun/portfolio-rebuild/commit/275828250d114df11875685b8fb7844904bc4363) | Add Google Analytics G-66PM5J9TKV tag to shared layout |
| 25/11/2026, 21:43 | [e6688a51](https://github.com/manuelbalogun/portfolio-rebuild/commit/e6688a51d25e8ad869050481422132a7d32191c3) | Keep scrolling socials clipped when clicked |
| 25/11/2026, 21:22 | [4b5771a7](https://github.com/manuelbalogun/portfolio-rebuild/commit/4b5771a75aaf538ab2c92d42e60c85736c9e06e3) | Add project history and maintenance record through custom domain cutover |
| 25/11/2026, 19:52 | [f27a8a6f](https://github.com/manuelbalogun/portfolio-rebuild/commit/f27a8a6fe40ef04ee2ad8d94164d031b4499ae18) | Wait for Big Shoulders before revealing scrolling socials |
| 25/11/2026, 19:45 | [e08f9336](https://github.com/manuelbalogun/portfolio-rebuild/commit/e08f93363d3d6e02d7ac11e3cf619f3465e5beb9) | Align Writing and Contact scrolling footer placement with Framer |
| 25/11/2026, 19:28 | [f8fcd4a6](https://github.com/manuelbalogun/portfolio-rebuild/commit/f8fcd4a6c36b2b27cc43e10f91a77447331e247d) | Reduce the Contact form status gap to 12px |
| 25/11/2026, 19:15 | [d7ec7161](https://github.com/manuelbalogun/portfolio-rebuild/commit/d7ec7161b569d0597a064e7a1d41d8d773421adb) | Add a hover state to the Contact submit button |
| 25/11/2026, 19:10 | [8c7a1591](https://github.com/manuelbalogun/portfolio-rebuild/commit/8c7a159121b46bf9b655b0f29bf39b7b3a44c780) | Match Framer contact button letter spacing |
| 25/11/2026, 19:02 | [e2ddd2a6](https://github.com/manuelbalogun/portfolio-rebuild/commit/e2ddd2a667e284596e6cccfcd5679ec6a6084190) | Match contact form dimensions and tablet layout |
| 25/11/2026, 18:50 | [daaaca18](https://github.com/manuelbalogun/portfolio-rebuild/commit/daaaca18212d211ab9a366d7a6b771a36764931a) | Append X to portfolio contact links and footer ticker |
| 25/11/2026, 18:42 | [fda4c756](https://github.com/manuelbalogun/portfolio-rebuild/commit/fda4c7567105837f668ed48e4f8b5bf371d8f18d) | Connect contact form to portfolio email delivery |
| 25/11/2026, 18:37 | [32269184](https://github.com/manuelbalogun/portfolio-rebuild/commit/322691845418879c6e6f42bc07cd81f239300577) | Add direct email delivery for the portfolio contact form |
| 25/11/2026, 18:07 | [5d17b15b](https://github.com/manuelbalogun/portfolio-rebuild/commit/5d17b15bc7e619c25356701b3366040925090d5c) | Match responsive article list indentation to Framer |
| 25/11/2026, 17:59 | [4512de31](https://github.com/manuelbalogun/portfolio-rebuild/commit/4512de31789e651cc1d36c83989ae72ad8467dc0) | Nest Document Everything subpoints in stakeholder article |
| 25/11/2026, 17:54 | [c80d343d](https://github.com/manuelbalogun/portfolio-rebuild/commit/c80d343ddfd6b09bec53480049cb80da78cba71d) | Restore stakeholder article list numbering |
| 25/11/2026, 14:13 | [86d881b9](https://github.com/manuelbalogun/portfolio-rebuild/commit/86d881b9f71e78d42b60e4d26f02c4cc576a26ed) | Balance testimonial divider contrast across themes |
| 25/11/2026, 12:50 | [7000e649](https://github.com/manuelbalogun/portfolio-rebuild/commit/7000e649e4dd6810ae8b621f94515f275aab17ba) | Restore full-width dark frames around portrait walkthrough videos |
| 13/11/2026, 20:19 | [2468d84e](https://github.com/manuelbalogun/portfolio-rebuild/commit/2468d84e3875c8ff1b329a6d9d23ac1770fc25be) | Start Astro migration of Framer portfolio |
| 13/11/2026, 20:57 | [134959a0](https://github.com/manuelbalogun/portfolio-rebuild/commit/134959a049d72783b5fe664acf53d5ffb2bc7b8a) | Match Framer homepage and archive layouts |
| 13/11/2026, 21:10 | [06e06729](https://github.com/manuelbalogun/portfolio-rebuild/commit/06e06729ec4a100064c17a0c8ae8b42ecdc440f9) | Port Framer design tokens and shared presets |
| 13/11/2026, 21:25 | [cb4ad1bf](https://github.com/manuelbalogun/portfolio-rebuild/commit/cb4ad1bf73d488abf1962f687a5cd0d4cd52acfa) | Restore Framer footer motion and case-study visibility |
| 13/11/2026, 21:42 | [eedcb1a9](https://github.com/manuelbalogun/portfolio-rebuild/commit/eedcb1a9db0453d562a8de6e58a2080d6110b70d) | Rebuild About page from Framer layout and components |
| 13/11/2026, 21:48 | [11b5cda6](https://github.com/manuelbalogun/portfolio-rebuild/commit/11b5cda671e019a6b5de0523527ffbe1aee3d9b4) | Track portfolio parity and restore Framer 404 layout |
| 13/11/2026, 21:53 | [ec529e59](https://github.com/manuelbalogun/portfolio-rebuild/commit/ec529e59bef48fe4d27240a58ce5aaf807794929) | Rebuild Framer History and Contact pages |
| 13/11/2026, 22:06 | [1a7c66e6](https://github.com/manuelbalogun/portfolio-rebuild/commit/1a7c66e6e4477eecf0dc26ab765ad2e1929d8a5e) | Align Framer detail pages and remove hidden star |
| 13/11/2026, 22:08 | [bdd653f2](https://github.com/manuelbalogun/portfolio-rebuild/commit/bdd653f24b48f9a73df7eda4512f1872eccac40e) | Restore Framer rich text and About spacing |
| 14/11/2026, 02:05 | [0b9db557](https://github.com/manuelbalogun/portfolio-rebuild/commit/0b9db5577328ee3918f95b629e0a84b888dd5a6a) | Follow system theme and align Framer project and writing layouts |
| 14/11/2026, 02:07 | [c8d51ea2](https://github.com/manuelbalogun/portfolio-rebuild/commit/c8d51ea2263c1e91a4a71e939716f37fe838dadc) | Match BlishPay Read Next to published Framer |
| 14/11/2026, 02:11 | [4eb3bd00](https://github.com/manuelbalogun/portfolio-rebuild/commit/4eb3bd0051bc88b39e77e17757976910d04d33d7) | Match mobile archive spacing to Framer |
| 14/11/2026, 02:13 | [f53c3178](https://github.com/manuelbalogun/portfolio-rebuild/commit/f53c3178966a0360f68033c4e9654b69e3939baa) | Apply measured Framer card gaps and caption sizing |
| 14/11/2026, 02:26 | [cd84cbce](https://github.com/manuelbalogun/portfolio-rebuild/commit/cd84cbceb153b9b3c0902ddae8903d0654e371b9) | Match updated Framer navigation sizing and article typography |
| 14/11/2026, 02:29 | [cedab39e](https://github.com/manuelbalogun/portfolio-rebuild/commit/cedab39efbc3d30c46f5aea341ad85177a59fb68) | Apply the new switch dimensions and mobile article styles |
| 14/11/2026, 02:43 | [a70d9b94](https://github.com/manuelbalogun/portfolio-rebuild/commit/a70d9b94ec3016ee3aee5872fec65ecfd06b59f3) | Refine Framer parity for About, 404, footer and project media |
| 14/11/2026, 02:44 | [7cb0716d](https://github.com/manuelbalogun/portfolio-rebuild/commit/7cb0716d45dba7997a6d1f38540b45d92965facf) | Match Framer mobile menu spacing and contact hit areas |
| 14/11/2026, 02:47 | [283c536f](https://github.com/manuelbalogun/portfolio-rebuild/commit/283c536f3721494ab434150ac579ada353e099ea) | Match the home scroll cue and mobile link alignment |
| 14/11/2026, 02:58 | [122dce3c](https://github.com/manuelbalogun/portfolio-rebuild/commit/122dce3c06ae5dc87d48b97b6136b7ad171ec00d) | Match the two-line mobile menu icon to Framer |
| 14/11/2026, 03:07 | [263c576d](https://github.com/manuelbalogun/portfolio-rebuild/commit/263c576dfd2c30c07026390b6bcfc5b658e53a5b) | Refine mobile menu proportions and switcher spacing |
| 14/11/2026, 03:10 | [5821fdf6](https://github.com/manuelbalogun/portfolio-rebuild/commit/5821fdf68e64d4497ae1c931687d177bc77034c9) | Match open and closed mobile menu stroke lengths |
| 14/11/2026, 03:20 | [44190f15](https://github.com/manuelbalogun/portfolio-rebuild/commit/44190f15e8d186c32100e0c83cbb915b5565eac9) | Sync Framer navigation and theme component references |
| 14/11/2026, 17:30 | [ecdf1a5c](https://github.com/manuelbalogun/portfolio-rebuild/commit/ecdf1a5ce9d2ca97b8991ec6224a862abddcfc1d) | Match Framer mobile menu alignment and shorter icon strokes |
| 14/11/2026, 17:52 | [c4a46c15](https://github.com/manuelbalogun/portfolio-rebuild/commit/c4a46c15ca0e50233fdbc0b7747b8588375d5638) | Remove resume link arrow |
| 14/11/2026, 19:26 | [4a792536](https://github.com/manuelbalogun/portfolio-rebuild/commit/4a792536f86fb2591db0429f96d100bc1db6411b) | Remove mobile menu close focus border |
| 14/11/2026, 19:33 | [981123b9](https://github.com/manuelbalogun/portfolio-rebuild/commit/981123b9c7f2e79ae97bb7decf5575ffb590ba38) | Stack project descriptions below titles |
| 14/11/2026, 19:49 | [524899c2](https://github.com/manuelbalogun/portfolio-rebuild/commit/524899c2cdd714935eb0c76e992af8ab9b6398fc) | Close Framer parity gaps across portfolio templates |
| 14/11/2026, 20:20 | [a1db01d0](https://github.com/manuelbalogun/portfolio-rebuild/commit/a1db01d077ab2ee8b2c9eba2ed86b94fd27e7002) | Restore readable article pull quotes |
| 14/11/2026, 20:27 | [087f1118](https://github.com/manuelbalogun/portfolio-rebuild/commit/087f11186a71760b00bbf3b94630c3dbe8039505) | Match Framer testimonial arrow icons |
| 14/11/2026, 20:44 | [a3f51262](https://github.com/manuelbalogun/portfolio-rebuild/commit/a3f5126289ad8becdcc8f6c38b36d2f8627230ec) | Match Framer About page spacing across breakpoints |
| 14/11/2026, 22:30 | [c8ba8cdd](https://github.com/manuelbalogun/portfolio-rebuild/commit/c8ba8cdd92b8378a6284b7695c65b39cd3f41e06) | Match Framer spacing across portfolio templates |
| 14/11/2026, 23:10 | [42d31c7c](https://github.com/manuelbalogun/portfolio-rebuild/commit/42d31c7c3f332505b3544be64c99b6c8a6e1f517) | Match Framer hero motion and responsive spacing |
| 14/11/2026, 23:31 | [3890479e](https://github.com/manuelbalogun/portfolio-rebuild/commit/3890479e524e71aca18f28d5a58cad4e7bce30d5) | Load the hero font before playing the name reveal |
| 15/11/2026, 00:20 | [e408c13c](https://github.com/manuelbalogun/portfolio-rebuild/commit/e408c13c47ae2229a2b450ed1755ec27d34d2255) | Match Framer project overlay hover fade |
| 15/11/2026, 00:36 | [2cf722cd](https://github.com/manuelbalogun/portfolio-rebuild/commit/2cf722cded310d707ed49f55941a27e6d4c7b13f) | Align mobile writing titles and dates with Framer |
| 15/11/2026, 02:11 | [2dba22dc](https://github.com/manuelbalogun/portfolio-rebuild/commit/2dba22dc60221cf9c76bd4767ec441bbef07764b) | Remove the large intros from portfolio pages |
| 15/11/2026, 15:16 | [8977380c](https://github.com/manuelbalogun/portfolio-rebuild/commit/8977380ca13be47cc00dd7d8670dc036915c040f) | Match mobile Read Next images to project cards |
| 15/11/2026, 23:32 | [895e6aec](https://github.com/manuelbalogun/portfolio-rebuild/commit/895e6aecb7478a5f58342f4aa8b9a11888cbdc57) | Match responsive footer ticker typography and crop to Framer |
| 15/11/2026, 23:37 | [b0c66ed7](https://github.com/manuelbalogun/portfolio-rebuild/commit/b0c66ed7d0636019ced3127e3b4573655c4db7fb) | Set the footer ticker crop to 14 percent |
| 15/11/2026, 23:43 | [413d421a](https://github.com/manuelbalogun/portfolio-rebuild/commit/413d421ad8c89aa69762476ca586a9e686ab6db2) | Set footer crop to 15 percent and enlarge separator |
| 15/11/2026, 23:48 | [a9c41a14](https://github.com/manuelbalogun/portfolio-rebuild/commit/a9c41a14534d1e70dcccebd9d1152762d83705a1) | Increase footer ticker crop to 16 percent |
| 16/11/2026, 00:28 | [d4abb261](https://github.com/manuelbalogun/portfolio-rebuild/commit/d4abb2616d4c1f1e591d3fe5bca4e004b129c4a2) | Match Framer History job spacing and tool headings |
| 16/11/2026, 00:30 | [a4c8ad38](https://github.com/manuelbalogun/portfolio-rebuild/commit/a4c8ad38edc1a502bbc5de7325a90e5cb9888abe) | Match Framer article date, title, and category spacing |
| 16/11/2026, 00:31 | [b11de608](https://github.com/manuelbalogun/portfolio-rebuild/commit/b11de60885f391d60273182f4a404d06686673e1) | Use one keyboard tab stop per project card |
| 16/11/2026, 03:15 | [7b5041c3](https://github.com/manuelbalogun/portfolio-rebuild/commit/7b5041c344e6dd2f87a55a581450022ef4f75d90) | Match tablet Read Next image proportions to project cards |
| 16/11/2026, 12:01 | [69c77529](https://github.com/manuelbalogun/portfolio-rebuild/commit/69c77529a8804dbab2cf1b4944bf65111b3d89bd) | Spread testimonial arrows across the desktop and tablet row |
| 16/11/2026, 12:10 | [3d7aae04](https://github.com/manuelbalogun/portfolio-rebuild/commit/3d7aae0426eb4ce0b0ab99d083c70be532a91f53) | Add desktop testimonial arrow fill hover |
| 16/11/2026, 12:14 | [8c7cc2b8](https://github.com/manuelbalogun/portfolio-rebuild/commit/8c7cc2b83540b14613fa648861c8295766fe5513) | Align desktop testimonials to full-card steps |
| 16/11/2026, 12:20 | [e35bc0c7](https://github.com/manuelbalogun/portfolio-rebuild/commit/e35bc0c7b545affe880a0b74427d3cf8234edcec) | Keep the final desktop testimonial flush with the right edge |
| 16/11/2026, 12:28 | [8378af22](https://github.com/manuelbalogun/portfolio-rebuild/commit/8378af22863e1efe8453691f210f93ce32c3b9b9) | Round the visible testimonial card strip corners |
| 16/11/2026, 12:39 | [53e7dc10](https://github.com/manuelbalogun/portfolio-rebuild/commit/53e7dc10b6d41e88fda4e507ae0277650b5fecf2) | Match Read Next image corners to project cards |
| 16/11/2026, 12:56 | [9bffceac](https://github.com/manuelbalogun/portfolio-rebuild/commit/9bffceac62a97654706d093055f9b37d2804e19c) | Sync project order and Read Next links with Framer |
| 17/11/2026, 00:50 | [70090723](https://github.com/manuelbalogun/portfolio-rebuild/commit/700907238d53baf71eb95259ac747238feb1f1d7) | Sync five case study openings and outcomes with Framer |
| 17/11/2026, 12:15 | [590797ec](https://github.com/manuelbalogun/portfolio-rebuild/commit/590797ec4942c71f8fe2cf3dd97ff8879d5c5c87) | Match Framer project metadata contrast |
| 17/11/2026, 12:18 | [0a0dc6f6](https://github.com/manuelbalogun/portfolio-rebuild/commit/0a0dc6f6a2328ed22341b5f5b39ba1341c26bb55) | Match Framer project card corner radius |
| 17/11/2026, 12:23 | [30d3e1ea](https://github.com/manuelbalogun/portfolio-rebuild/commit/30d3e1ea67ae68ad7ef1c412c384f2fc68cb1e97) | Match Framer desktop testimonial heading spacing |
| 17/11/2026, 19:26 | [1edc3fd1](https://github.com/manuelbalogun/portfolio-rebuild/commit/1edc3fd171bb3e0697a1e722c565e64a6e1d1ed8) | Add Tobi Adesina testimonial to About |
| 17/11/2026, 19:30 | [f8fdd577](https://github.com/manuelbalogun/portfolio-rebuild/commit/f8fdd577b83d0756ac073796debe8a58ca23409f) | Trim the opening sentence of Tobi's testimonial |
| 18/11/2026, 01:05 | [4834c091](https://github.com/manuelbalogun/portfolio-rebuild/commit/4834c09101575d716ae2b5fe8f977953f7f160b4) | Match Framer foreground contrast on the 404 page |
| 18/11/2026, 12:26 | [f229cc5b](https://github.com/manuelbalogun/portfolio-rebuild/commit/f229cc5b664884e17e64a2f45498855d5c33f8c6) | Keep tablet navigation aligned with the 730px content column |
| 19/11/2026, 00:38 | [614d652f](https://github.com/manuelbalogun/portfolio-rebuild/commit/614d652fe4ba2addaf04406353a7568e42b5fc0d) | Match Framer Home and Work card image aspect ratios |
| 19/11/2026, 12:09 | [07b14c51](https://github.com/manuelbalogun/portfolio-rebuild/commit/07b14c5184b501b1cb3a2fc95ac85e846a93a221) | Match Framer article quote color in light mode |
| 20/11/2026, 00:44 | [708451d4](https://github.com/manuelbalogun/portfolio-rebuild/commit/708451d4d70aea8ab6e643be03c7b3b2a952f12b) | Match Contact introduction to Framer body typography |
| 20/11/2026, 12:36 | [a77a52a6](https://github.com/manuelbalogun/portfolio-rebuild/commit/a77a52a6b4e0d166e5544b019ee9b596b18a691a) | Match secondary text to Framer theme color tokens |
| 21/11/2026, 00:26 | [2ddc442e](https://github.com/manuelbalogun/portfolio-rebuild/commit/2ddc442ecd2e1fb3ff4832f28176e8d59c437905) | Match responsive headings and small-label typography to Framer |
| 21/11/2026, 00:31 | [8f9e96fd](https://github.com/manuelbalogun/portfolio-rebuild/commit/8f9e96fd566e4b2715c546921603899712dac9e4) | Match mobile Read Next image ratio to Framer |
| 21/11/2026, 00:36 | [79ce80e5](https://github.com/manuelbalogun/portfolio-rebuild/commit/79ce80e512927c9d71e613af78e4b925118585af) | Match Recent Posts tablet image height and corner radius |
| 21/11/2026, 12:55 | [79417970](https://github.com/manuelbalogun/portfolio-rebuild/commit/794179706df6c18a73b62c2d75ea6c33a9ae11b9) | Match Recent Posts title alignment and stacked metadata to Framer |
| 22/11/2026, 00:27 | [a6c63a05](https://github.com/manuelbalogun/portfolio-rebuild/commit/a6c63a05cbd4419820b40b1bc2afff86dc3406ec) | Restore Framer translucent surface token across themes |
| 22/11/2026, 01:49 | [f5f1b6e1](https://github.com/manuelbalogun/portfolio-rebuild/commit/f5f1b6e1f08bf1ea22b479076601b7cf7f9adf93) | Match Framer responsive image delivery across portfolio |
| 22/11/2026, 02:21 | [a263ca2c](https://github.com/manuelbalogun/portfolio-rebuild/commit/a263ca2c61c7fd993fd3f8f54194b2ef325c8189) | Use About page link preset in portfolio case-study text |
| 22/11/2026, 02:24 | [d807449a](https://github.com/manuelbalogun/portfolio-rebuild/commit/d807449ad2647f6d69aa8a64c1e4c8ffae3fcca9) | Match Read Next text link colors and hover underlines to About |
| 22/11/2026, 02:38 | [1004bf9d](https://github.com/manuelbalogun/portfolio-rebuild/commit/1004bf9de026ddba8dd983f48abe886736d99f30) | Underline all work card titles on hover and keyboard focus |
| 22/11/2026, 02:40 | [89c4f9b0](https://github.com/manuelbalogun/portfolio-rebuild/commit/89c4f9b0c060ae43f1955ce2cf566cd9bf000c29) | Restore rocket emoji on Contact email draft button |
| 22/11/2026, 02:42 | [03788d22](https://github.com/manuelbalogun/portfolio-rebuild/commit/03788d22ab5738b6d001d7adb455e520f30248d1) | Keep Read Next project titles full color like all work titles |
| 22/11/2026, 12:42 | [24fa9cef](https://github.com/manuelbalogun/portfolio-rebuild/commit/24fa9cef8f363f742dee534640f925ab574ebb13) | Match case-study bullet indentation to Framer across breakpoints |
| 22/11/2026, 12:48 | [94fcf2ab](https://github.com/manuelbalogun/portfolio-rebuild/commit/94fcf2abe7b7b3c1c0fd34662cf9af3afad17bc2) | Record responsive audit evidence and remaining coverage |
| 22/11/2026, 23:10 | [e919d097](https://github.com/manuelbalogun/portfolio-rebuild/commit/e919d097be12fa59cef08357244db836dca4eaca) | Restore Framer viewport fade-and-rise on Home and Work cards |
| 23/11/2026 | [b93b0a4b](https://github.com/manuelbalogun/portfolio-rebuild/commit/b93b0a4b1783f7edb2da575960722c2a7858a3af) | Match case-study list spacing to Framer on every breakpoint |
| 24/11/2026 | [83d70a65](https://github.com/manuelbalogun/portfolio-rebuild/commit/83d70a653ca13e7442c4a409b1b7ebcd4de68664) | Match Framer skill/tool card corners, label line height, and static hover |
| 24/11/2026 | [a71b1bb6](https://github.com/manuelbalogun/portfolio-rebuild/commit/a71b1bb618ee889601c1fad01908734cff914d22) | Load reference DM Mono font for skill/tool numbers |
| 24/11/2026 | [e87145c1](https://github.com/manuelbalogun/portfolio-rebuild/commit/e87145c1811db8a566d3dd71576b4dc876262a7e) | Match Framer numbered research-list indentation and spacing |
| 25/11/2026 | [159df69f](https://github.com/manuelbalogun/portfolio-rebuild/commit/159df69f90c93ecb846d464dd14791a9d78b325c) | Align About content width at the tablet breakpoint |
| 25/11/2026 | [22010532](https://github.com/manuelbalogun/portfolio-rebuild/commit/22010532a38e6f471c983b2ef1c23d0c1369d9ee) | Match verified responsive spacing with Framer |
| 25/11/2026 | [85499c54](https://github.com/manuelbalogun/portfolio-rebuild/commit/85499c546031ecc067765e9ca1eb7535e2203ec2) | Publish canonical sitemap and robots.txt for domain cutover |
| 25/11/2026 | [790127d8](https://github.com/manuelbalogun/portfolio-rebuild/commit/790127d8683558d4fe12a19dadf1dd4c9af7ba91) | Restore full-color images across the portfolio |
| 24/11/2026 | [551a51bc](https://github.com/manuelbalogun/portfolio-rebuild/commit/551a51bcb66f73b94e3274d50987aefbc13c9b17) | Keep responsive image sources out of the page grid |
| 24/11/2026 | [f9731c36](https://github.com/manuelbalogun/portfolio-rebuild/commit/f9731c36187f36e644f26c90b46326740f92bc47) | Restore Framer image color on About and FannDrop Wallet |
| 24/11/2026 | [cb9f1849](https://github.com/manuelbalogun/portfolio-rebuild/commit/cb9f18492356eeb6f6e64e4bcc3404c89a4a171d) | Serve portfolio originals, responsive images and fonts independently of Framer |

**End of record.** This file documents history through 21 December 2026 (`f073090`); future work requires an appended entry and updated current-state notes.
