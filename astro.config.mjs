// @ts-check
import { defineConfig } from 'astro/config';

// For GitHub Pages:
// - Repository named <username>.github.io: SITE_URL=https://<username>.github.io and BASE_PATH=/
// - Any other repository name:            SITE_URL=https://<username>.github.io and BASE_PATH=/<repo-name>
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://example.github.io',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  // Inline CSS so the résumé page renders correctly when printed to PDF from a local file.
  build: { inlineStylesheets: 'always' },
});
