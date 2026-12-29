import type { APIRoute } from 'astro';
import { getPublicSiteRoot } from '../lib/publicSiteUrl';

export const GET: APIRoute = ({ site }) => {
  const root = getPublicSiteRoot(site, import.meta.env.BASE_URL);
  const sitemapUrl = new URL('sitemap.xml', root);
  const body = `User-agent: *\nAllow: /\n\nSitemap: ${sitemapUrl.href}\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
