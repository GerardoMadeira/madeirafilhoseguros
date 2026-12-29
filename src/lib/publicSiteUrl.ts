export function getPublicSiteRoot(site: URL | undefined, base: string): URL {
  if (!site) {
    throw new Error('Astro did not provide a site URL for the public metadata routes.');
  }

  return new URL(base.endsWith('/') ? base : `${base}/`, site);
}
