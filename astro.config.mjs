import { defineConfig } from 'astro/config';

const [owner = '', repository = ''] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = repository.toLowerCase() === `${owner}.github.io`.toLowerCase();
const runningInGitHubActions = process.env.GITHUB_ACTIONS === 'true';
const configuredSite = process.env.SITE_URL?.trim();
const configuredBase = process.env.SITE_BASE?.trim() || undefined;
const normalizedBase = configuredBase
  ? `/${configuredBase.replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/')
  : '';
const base = configuredBase !== undefined
  ? (configuredBase === '/' ? '/' : normalizedBase)
  : runningInGitHubActions && repository && !isUserSite
    ? `/${repository}/`
    : '/';
const site = configuredSite
  ? new URL(configuredSite).origin
  : owner
    ? `https://${owner}.github.io`
    : 'http://localhost:4321';

if (runningInGitHubActions && ['localhost', '127.0.0.1'].includes(new URL(site).hostname)) {
  throw new Error('GitHub Actions cannot build public metadata with localhost. Set SITE_URL or provide GITHUB_REPOSITORY.');
}

export default defineConfig({
  site,
  base,
  output: 'static',
});
