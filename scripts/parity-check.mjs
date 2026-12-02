import fs from 'node:fs';

const VERCEL_ORIGIN = 'https://ayodejibalogun.com';
const FRAMER_ORIGIN = 'https://madebydeji.framer.website';
const WWW_ORIGIN = 'https://www.ayodejibalogun.com';
const GA_ID = 'G-66PM5J9TKV';

const PUBLIC_ROUTES = [
  '/',
  '/work',
  '/about',
  '/history',
  '/contact',
  '/writing',
  '/work/better',
  '/work/fanndrop-wallet',
  '/work/blish-pay',
  '/work/fanndrop-create',
  '/work/upace',
  '/writing/as-ai-makes-creation-easier-taste-becomes-everything',
  '/writing/navigating-friction-with-stakeholders-as-a-designer',
  '/writing/understanding-onboarding-in-product-design',
  '/writing/your-marketing-team-shouldn-t-need-permission-to-move',
];

function decodeEntities(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&#x27;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\s+/g, ' ')
    .trim();
}

function extractTitle(html) {
  const m = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  return m ? decodeEntities(m[1]) : '';
}

function extractFirstH1(html) {
  const m = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  if (!m) return '';
  return decodeEntities(m[1].replace(/<[^>]+>/g, ' '));
}

function extractRouteLinks(html, prefix) {
  const re = new RegExp(`href=["'](?:https?:\\/\\/[^"']+|\\.\\.?)?(\\/${prefix}\\/[a-z0-9-]+)["']`, 'gi');
  const set = new Set();
  for (const m of html.matchAll(re)) {
    set.add(m[1].toLowerCase());
  }
  return [...set].sort();
}

function extractSpotifyPlaylistId(html) {
  const m = html.match(/open\.spotify\.com\/(?:embed\/)?playlist\/([A-Za-z0-9]+)/i);
  return m ? m[1] : null;
}

async function fetchHtml(url) {
  const res = await fetch(url, {
    headers: { 'user-agent': 'portfolio-parity-check/1.0' },
    redirect: 'follow',
  });
  const html = await res.text();
  return { status: res.status, html, finalUrl: res.url };
}

const failures = [];
const checks = [];

function pass(msg) {
  checks.push(`- [x] ${msg}`);
}

function fail(msg) {
  failures.push(msg);
  checks.push(`- [ ] **FAIL:** ${msg}`);
}

// 1. Check www -> apex redirect
try {
  const res = await fetch(`${WWW_ORIGIN}/`, { redirect: 'manual' });
  const loc = res.headers.get('location') || '';
  if ((res.status === 301 || res.status === 308) && loc.startsWith(`${VERCEL_ORIGIN}/`)) {
    pass(`\`www\` redirect: \`${res.status}\` -> \`${loc}\``);
  } else {
    fail(`Expected 301/308 redirect from ${WWW_ORIGIN}/ to ${VERCEL_ORIGIN}/, got ${res.status} (${loc || 'no Location'})`);
  }
} catch (err) {
  fail(`Failed to check ${WWW_ORIGIN}/ redirect: ${err.message}`);
}

// 2. Check custom 404 route
try {
  const res = await fetch(`${VERCEL_ORIGIN}/nonexistent-parity-probe`, { redirect: 'manual' });
  const body = await res.text();
  if (res.status === 404 && /404/i.test(body)) {
    pass('Custom 404 page returns HTTP 404');
  } else {
    fail(`Custom 404 check failed: status=${res.status}`);
  }
} catch (err) {
  fail(`Custom 404 probe error: ${err.message}`);
}

// 3. Check all 15 public routes across Vercel & Framer
for (const route of PUBLIC_ROUTES) {
  const vercelUrl = `${VERCEL_ORIGIN}${route}`;
  const framerUrl = `${FRAMER_ORIGIN}${route}`;
  try {
    const [v, f] = await Promise.all([fetchHtml(vercelUrl), fetchHtml(framerUrl)]);

    if (v.status !== 200) {
      fail(`Vercel \`${route}\` returned HTTP ${v.status}`);
      continue;
    }
    if (f.status !== 200) {
      fail(`Framer \`${route}\` returned HTTP ${f.status}`);
      continue;
    }

    // GA4 check on Vercel
    if (!v.html.includes(GA_ID)) {
      fail(`Vercel \`${route}\` is missing Google Analytics ID \`${GA_ID}\``);
    }

    // No external Framer/Google font delivery dependencies on Vercel
    if (/framerusercontent\.com|fonts\.googleapis\.com/i.test(v.html)) {
      fail(`Vercel \`${route}\` contains unexpected Framer/Google Fonts delivery reference`);
    }

    // Title parity
    const vTitle = extractTitle(v.html);
    const fTitle = extractTitle(f.html);
    if (vTitle !== fTitle) {
      fail(`Title mismatch on \`${route}\`: Vercel="${vTitle}" vs Framer="${fTitle}"`);
    }

    // Detail page H1 parity
    if (route.startsWith('/work/') || route.startsWith('/writing/')) {
      const vH1 = extractFirstH1(v.html);
      const fH1 = extractFirstH1(f.html);
      if (vH1 && fH1 && vH1 !== fH1) {
        fail(`H1 mismatch on \`${route}\`: Vercel="${vH1}" vs Framer="${fH1}"`);
      }
    }

    // Archive slug list parity
    if (route === '/work') {
      const vLinks = extractRouteLinks(v.html, 'work');
      const fLinks = extractRouteLinks(f.html, 'work');
      if (JSON.stringify(vLinks) !== JSON.stringify(fLinks)) {
        fail(`Work archive slug mismatch: Vercel=[${vLinks.join(', ')}] vs Framer=[${fLinks.join(', ')}]`);
      }
    }
    if (route === '/writing') {
      const vLinks = extractRouteLinks(v.html, 'writing');
      const fLinks = extractRouteLinks(f.html, 'writing');
      if (JSON.stringify(vLinks) !== JSON.stringify(fLinks)) {
        fail(`Writing archive slug mismatch: Vercel=[${vLinks.join(', ')}] vs Framer=[${fLinks.join(', ')}]`);
      }
    }

    // Spotify playlist parity on /about
    if (route === '/about') {
      const vSpot = extractSpotifyPlaylistId(v.html);
      const fSpot = extractSpotifyPlaylistId(f.html);
      if (!vSpot || !fSpot || vSpot !== fSpot) {
        fail(`Spotify playlist mismatch on \`/about\`: Vercel="${vSpot}" vs Framer="${fSpot}"`);
      }
    }

    pass(`\`${route}\` (HTTP 200, title, GA4, local assets, content parity)`);
  } catch (err) {
    fail(`Error checking \`${route}\`: ${err.message}`);
  }
}

const timestamp = new Date().toISOString();
const summary = [
  `## Portfolio Cloud Parity Check (${timestamp})`,
  '',
  `- **Vercel:** ${VERCEL_ORIGIN}`,
  `- **Framer:** ${FRAMER_ORIGIN}`,
  `- **Result:** ${failures.length === 0 ? 'PASSED (0 disparities)' : `FAILED (${failures.length} issue(s))`}`,
  '',
  ...(failures.length > 0
    ? ['### Failures', ...failures.map((f) => `- ${f}`), '']
    : []),
  '### Checks',
  ...checks,
  '',
].join('\n');

console.log(summary);

const outIdx = process.argv.indexOf('--out');
if (outIdx !== -1 && process.argv[outIdx + 1]) {
  fs.writeFileSync(process.argv[outIdx + 1], summary, 'utf8');
}

process.exit(failures.length === 0 ? 0 : 1);
