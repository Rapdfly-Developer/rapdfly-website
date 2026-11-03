import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Static site. The contact mail function stays in /api (Vercel serverless).
export default defineConfig({
  site: 'https://www.rapdfly.com',
  integrations: [sitemap()],
  server: { port: 4321 },
  devToolbar: { enabled: false },
});
