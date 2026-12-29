import type { APIRoute } from 'astro';
import { getPublicSiteRoot } from '../lib/publicSiteUrl';

export const GET: APIRoute = ({ site }) => {
  const root = getPublicSiteRoot(site, import.meta.env.BASE_URL);
  const escapeXml = (value: string) => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${escapeXml(root.href)}</loc>\n  </url>\n</urlset>\n`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
