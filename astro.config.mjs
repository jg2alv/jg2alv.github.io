import { defineConfig } from 'astro/config';

const [githubOwner, githubRepository] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserPage = githubRepository === `${githubOwner}.github.io`;
const inferredBase =
  process.env.GITHUB_ACTIONS === 'true' && githubRepository && !isUserPage
    ? `/${githubRepository}`
    : '/';

export default defineConfig({
  output: 'static',
  devToolbar: { enabled: false },
  site: process.env.SITE_URL ?? (githubOwner ? `https://${githubOwner}.github.io` : 'https://jg2alv.github.io'),
  base: process.env.PUBLIC_BASE_PATH ?? inferredBase,
  trailingSlash: 'always',
});
