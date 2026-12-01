import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_URL, seoForPath } from '../seo/pages';

const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
};

// Keeps the title, description and canonical link in step with the page as
// visitors navigate. The first load already has them from the static HTML
// written by scripts/prerender-meta.mjs.
const PageMeta: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = seoForPath(pathname);
    const url = `${SITE_URL}${page.path === '/' ? '/' : page.path}`;
    document.title = page.title;
    setMeta('meta[name="description"]', 'name', 'description', page.description);
    setMeta('meta[property="og:title"]', 'property', 'og:title', page.title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', page.description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[property="og:image"]', 'property', 'og:image', `${SITE_URL}${page.image}`);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [pathname]);

  return null;
};

export default PageMeta;
