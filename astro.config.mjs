import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://theaiduet.com',
  // Host serves /posts/slug/index.html and 301s /posts/slug -> /posts/slug/.
  // Lock the whole site to the trailing-slash form so internal links, canonicals
  // and the sitemap all point at the final URL instead of a redirect.
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap()],
});
