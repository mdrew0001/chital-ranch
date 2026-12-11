// Runs after `vite build`. The site is a single-page app, so every address
// would otherwise serve the same index.html with one generic title. Search
// engines and link previews (Facebook, iMessage) read that raw HTML without
// running JavaScript, so this writes a copy of index.html per page with the
// right title, description, canonical URL and share image, plus sitemap.xml
// and robots.txt.

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const SITE_URL = 'https://www.crfallow.com';
const pages = JSON.parse(readFileSync(join(root, 'seo', 'pages.json'), 'utf8'));
const template = readFileSync(join(dist, 'index.html'), 'utf8');

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const business = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'CR Fallow',
  description:
    'Chocolate fallow deer breeder at Chital Ranch in Floresville, Texas: breeder bucks, does, yearlings and semen.',
  url: SITE_URL,
  telephone: '+1-210-275-7107',
  email: 'info@crfallow.com',
  image: `${SITE_URL}/images/hero-bg.jpg`,
  logo: `${SITE_URL}/images/logo.png`,
  parentOrganization: { '@type': 'Organization', name: 'Chital Ranch' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '1424 County Road 329',
    addressLocality: 'Floresville',
    addressRegion: 'TX',
    postalCode: '78114',
    addressCountry: 'US',
  },
};

for (const page of pages) {
  const url = `${SITE_URL}${page.path}`;
  const head = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="CR Fallow" />`,
    `<meta property="og:title" content="${esc(page.title)}" />`,
    `<meta property="og:description" content="${esc(page.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${SITE_URL}${page.image}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    page.path === '/'
      ? `<script type="application/ld+json">${JSON.stringify(business)}</script>`
      : '',
  ]
    .filter(Boolean)
    .join('\n    ');

  const html = template.replace(/<title>[\s\S]*?<\/title>/, head);
  const out = page.path === '/' ? join(dist, 'index.html') : join(dist, page.path.slice(1), 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map(
    (p) =>
      `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${today}</lastmod><priority>${
        p.path === '/' ? '1.0' : ['/sale', '/breeders', '/visit', '/about'].includes(p.path) ? '0.8' : '0.6'
      }</priority></url>`,
  ),
  '</urlset>',
  '',
].join('\n');
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
writeFileSync(join(dist, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`prerender-meta: wrote ${pages.length} pages, sitemap.xml and robots.txt`);
