const VERCEL_ORIGIN = 'https://ayodejibalogun.com';
const FRAMER_ORIGIN = 'https://madebydeji.framer.website';
const WWW_ORIGIN = 'https://www.ayodejibalogun.com';
const GA_ID = 'G-66PM5J9TKV';
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const PUBLIC_ROUTES = [
  '/',
  '/work',
  '/about',
  '/history',
  '/contact',
  '/writing',
  '/work/blish-pay',
  '/work/fanndrop-wallet',
  '/work/fanndrop-create',
  '/work/better',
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
  return m ? decodeEntities(m[1].replace(/<[^>]+>/g, ' ')) : '';
}

function extractRouteLinks(html, prefix) {
  const re = new RegExp(`href=["'](?:https?:\\/\\/[^"']+|\\.\\.?)?(\\/${prefix}\\/[a-z0-9-]+)["']`, 'gi');
  const set = new Set();
  for (const m of html.matchAll(re)) set.add(m[1].toLowerCase());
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
  return { status: res.status, html: await res.text() };
}

async function sendAlertEmail(failures, timestamp) {
  const key = process.env.PUBLIC_CONTACT_FORM_KEY?.trim() || 'fc61e8f6-ff68-442a-bcf0-d56d4284248f';
  const body = {
    access_key: key,
    subject: `[Portfolio Parity Alert] ${failures.length} issue(s) detected on ayodejibalogun.com`,
    from_name: 'Portfolio Parity Check (Vercel Cron)',
    message: [
      `Automated Vercel Cron parity check failed at ${timestamp}.`,
      `Vercel: ${VERCEL_ORIGIN}`,
      `Framer baseline: ${FRAMER_ORIGIN}`,
      '',
      'Detected disparities:',
      ...failures.map((f, i) => `${i + 1}. ${f}`),
    ].join('\n'),
  };
  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify(body),
  });
  return res.ok;
}

export default async function handler(req, res) {
  const startedAt = Date.now();
  const timestamp = new Date().toISOString();
  const failures = [];
  const passed = [];

  const wwwCheck = fetch(`${WWW_ORIGIN}/`, { redirect: 'manual' })
    .then((r) => {
      const loc = r.headers.get('location') || '';
      if ((r.status === 301 || r.status === 308) && loc.startsWith(`${VERCEL_ORIGIN}/`)) {
        passed.push(`www redirect (${r.status} -> ${loc})`);
      } else {
        failures.push(`Expected 301/308 redirect from ${WWW_ORIGIN}/ to ${VERCEL_ORIGIN}/, got ${r.status} (${loc || 'none'})`);
      }
    })
    .catch((err) => failures.push(`www redirect probe error: ${err.message}`));

  const notFoundCheck = fetch(`${VERCEL_ORIGIN}/nonexistent-parity-probe`, { redirect: 'manual' })
    .then(async (r) => {
      const body = await r.text();
      if (r.status === 404 && /404/i.test(body)) {
        passed.push('custom 404 returns HTTP 404');
      } else {
        failures.push(`Custom 404 check failed: status=${r.status}`);
      }
    })
    .catch((err) => failures.push(`Custom 404 probe error: ${err.message}`));

  const routeChecks = PUBLIC_ROUTES.map(async (route) => {
    try {
      const [v, f] = await Promise.all([
        fetchHtml(`${VERCEL_ORIGIN}${route}`),
        fetchHtml(`${FRAMER_ORIGIN}${route}`),
      ]);
      const routeErrors = [];

      if (v.status !== 200) routeErrors.push(`Vercel ${route} returned HTTP ${v.status}`);
      if (f.status !== 200) routeErrors.push(`Framer ${route} returned HTTP ${f.status}`);
      if (routeErrors.length > 0) {
        failures.push(...routeErrors);
        return;
      }

      if (!v.html.includes(GA_ID)) {
        routeErrors.push(`Vercel ${route} missing GA4 ID ${GA_ID}`);
      }
      if (/framerusercontent\.com|fonts\.googleapis\.com/i.test(v.html)) {
        routeErrors.push(`Vercel ${route} has unexpected Framer/Google Fonts asset reference`);
      }

      const vTitle = extractTitle(v.html);
      const fTitle = extractTitle(f.html);
      if (vTitle !== fTitle) {
        routeErrors.push(`Title mismatch on ${route}: Vercel="${vTitle}" vs Framer="${fTitle}"`);
      }

      if (route.startsWith('/work/') || route.startsWith('/writing/')) {
        const vH1 = extractFirstH1(v.html);
        const fH1 = extractFirstH1(f.html);
        if (vH1 && fH1 && vH1 !== fH1) {
          routeErrors.push(`H1 mismatch on ${route}: Vercel="${vH1}" vs Framer="${fH1}"`);
        }
      }

      if (route === '/work') {
        const vLinks = extractRouteLinks(v.html, 'work');
        const fLinks = extractRouteLinks(f.html, 'work');
        if (JSON.stringify(vLinks) !== JSON.stringify(fLinks)) {
          routeErrors.push(`Work archive slugs mismatch: Vercel=[${vLinks.join(', ')}] vs Framer=[${fLinks.join(', ')}]`);
        }
      }

      if (route === '/writing') {
        const vLinks = extractRouteLinks(v.html, 'writing');
        const fLinks = extractRouteLinks(f.html, 'writing');
        if (JSON.stringify(vLinks) !== JSON.stringify(fLinks)) {
          routeErrors.push(`Writing archive slugs mismatch: Vercel=[${vLinks.join(', ')}] vs Framer=[${fLinks.join(', ')}]`);
        }
      }

      if (route === '/about') {
        const vSpot = extractSpotifyPlaylistId(v.html);
        const fSpot = extractSpotifyPlaylistId(f.html);
        if (!vSpot || !fSpot || vSpot !== fSpot) {
          routeErrors.push(`Spotify playlist mismatch on /about: Vercel="${vSpot}" vs Framer="${fSpot}"`);
        }
      }

      if (routeErrors.length > 0) {
        failures.push(...routeErrors);
      } else {
        passed.push(route);
      }
    } catch (err) {
      failures.push(`Error checking ${route}: ${err.message}`);
    }
  });

  await Promise.all([wwwCheck, notFoundCheck, ...routeChecks]);

  const isCron = String(req.headers['user-agent'] || '').toLowerCase().includes('vercel-cron');
  const forceNotify = req.query?.notify === '1';
  let alertSent = false;

  if (failures.length > 0 && (isCron || forceNotify)) {
    try {
      alertSent = await sendAlertEmail(failures, timestamp);
    } catch (_) {
      alertSent = false;
    }
  }

  const payload = {
    ok: failures.length === 0,
    timestamp,
    durationMs: Date.now() - startedAt,
    checked: PUBLIC_ROUTES.length + 2,
    passedCount: passed.length,
    failureCount: failures.length,
    alertSent,
    failures,
    passed,
  };

  res.setHeader('cache-control', 'no-store');
  return res.status(failures.length === 0 ? 200 : 500).json(payload);
}
