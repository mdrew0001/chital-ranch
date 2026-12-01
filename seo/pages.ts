// Per-page titles, descriptions and share images. The data lives in pages.json so the build script can read it too. Used at runtime by
// PageMeta (client-side navigation) and at build time by
// scripts/prerender-meta.mjs (static HTML, sitemap.xml) so search engines and
// link previews see the right text without running JavaScript.

import pages from './pages.json';

export const SITE_URL = 'https://www.crfallow.com';

export interface PageSeo {
  path: string;
  title: string;
  description: string;
  image: string;
}

export const PAGES: PageSeo[] = pages;

export const seoForPath = (path: string): PageSeo =>
  PAGES.find((p) => p.path === path) ?? PAGES[0];
