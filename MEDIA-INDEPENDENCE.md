# Portfolio media and content independence

The production site serves its images, videos, icons and fonts from files checked into this repository. No Framer account or Framer CDN is needed to build or serve these resources.

- CMS content: all nine published case-study/article entries are in `src/data/cms/`; About, History and page content are also in `src/data/`.
- Original media: `public/media/` contains the existing repository copies and any missing files discovered in the active content.
- Responsive delivery: local image variants are in `public/media/responsive/`. The About portrait and eight FannDrop Wallet graphics use full-color AVIF with responsive WebP fallbacks. The manifest distinguishes original CDN responses from local transcodes.
- Fonts: DM Sans, DM Mono and Big Shoulders are served from `public/fonts/`, with their OFL licences included.
- Provenance and recovery: `src/data/media-manifest.json` records original download URLs, local paths, file sizes, image dimensions where available and SHA-256 checksums. URLs in that manifest and historical Framer exports are documentation, not runtime requests.
- The asset resolver throws during build if a required local media file or responsive variant is missing.

Verification: all 16 pages built successfully. Browser checks covered all 16 pages at desktop, tablet and phone widths in light and dark themes (96 states), with external network requests blocked. Every image loaded and no Framer or Google font requests were attempted. Existing media files were checked against their production Git blob hashes. `npm run build` now checks the built HTML/CSS for missing local media/fonts and external core-resource dependencies.

To update content, edit the checked-in JSON data and publish through the repository. Editing the Framer CMS does not automatically update this independent snapshot.

Intentional external services remain external: Spotify and Notion embeds, the linked resume, email and social links. They are not Framer dependencies.

Social preview images use the project's stable Vercel hostname so they work before and after the custom-domain cutover. Canonical page URLs retain ayodejibalogun.com.

Rollback: the state before this migration is commit `e87145c1811db8a566d3dd71576b4dc876262a7e`. Revert the migration commit to restore CDN delivery; retain the checked-in files as a backup.
