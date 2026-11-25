import type { APIRoute } from 'astro'
import { portfolioRoutes } from '../lib/routes'

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error('Set the canonical site URL in astro.config.mjs')

  const urls = portfolioRoutes()
    .filter(({ path }) => path !== '/404')
    .map(({ path }) => new URL(path, site).href.replaceAll('&', '&amp;'))
    .map(url => `  <url><loc>${url}</loc></url>`)
    .join('\n')
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  })
}
