# Ayodeji Balogun portfolio

Astro migration draft for ayodejibalogun.com.

```sh
npm ci
npm run dev
npm run build
npm run preview
```

The static build is written to `dist/`. The Work and Blog exports are in `src/data/cms/`, media is in `public/media/`, and the original Framer code is in `framer-source/` for reference. The Astro site does not import the original Framer code.

The draft preserves public routes and CMS slugs. The phone layout displays the short project description with a three-line cap. Tablet and desktop display the full description.

Still to verify or implement before a domain cutover: browser QA for both themes and responsive breakpoints, visual and interaction parity for Framer effects and embeds, metadata parity, and a replacement contact form. The contact page currently links to email.
