import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site. The contact mail function stays in /api (Vercel serverless).
export default defineConfig({
  site: 'https://www.rapdfly.com',
  // One address per page: /about, never /about/, to match every link on the site
  trailingSlash: 'never',
  integrations: [sitemap()],
  server: { port: 4321 },
  devToolbar: { enabled: false },
  // Build files are named by content hash only. A name like ProductMedia.css
  // can be caught by ad-blocker filters (seen in Brave), which drops the styles.
  vite: {
    build: {
      rollupOptions: {
        output: {
          assetFileNames: '_astro/[hash][extname]',
          chunkFileNames: '_astro/[hash].js',
          entryFileNames: '_astro/[hash].js',
        },
      },
    },
  },
});
