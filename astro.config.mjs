// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// The dev and preview servers don't know .vcf, so phones would get it as a generic download.
// (GitHub Pages serves .vcf with its own vCard type in production.)
function vcardType() {
  // a block body on purpose: a function returned from configureServer would run as a post hook
  const setType = (server) => {
    server.middlewares.use((req, res, next) => {
      if (req.url?.split('?')[0].endsWith('.vcf')) res.setHeader('Content-Type', 'text/vcard; charset=utf-8');
      next();
    });
  };
  return { name: 'vcard-type', configureServer: setType, configurePreviewServer: setType };
}

export default defineConfig({
  site: 'https://dapperav.com',
  // GitHub Pages serves /services/ (directory index) and 301s /services to it, so canonical +
  // sitemap URLs must carry the trailing slash or every one of them points at a redirect.
  // 'ignore' (not 'always') keeps the existing slash-less internal links working in dev.
  trailingSlash: 'ignore',
  // /card is the business card Mark texts to clients: noindex, and left out of the sitemap
  integrations: [sitemap({ filter: (page) => !page.includes('/card') })],
  // pages download in the background as their links scroll into view, so a tap opens them from cache
  // (Astro falls back to prefetch-on-tap on Save-Data / 2G connections)
  prefetch: { prefetchAll: true, defaultStrategy: 'viewport' },
  vite: {
    plugins: [tailwindcss(), vcardType()],
  },
  // Old CRA routes → new pages (static meta-refresh redirects)
  redirects: {
    // Short link for review requests (invoices, texts, QR stickers)
    '/review': 'https://search.google.com/local/writereview?placeid=ChIJu1Q7sb3Sk6gRbGDmkUJWSq4',
    // Briefly-published area pages outside the real service footprint
    '/areas/houston': '/',
    '/areas/cypress': '/areas/katy/',
    '/areas/the-woodlands': '/',
    '/areas/spring': '/areas/katy/',
    '/contact': '/quote/',
    '/portfolio': '/business/',
    // the install-photo page was removed (2026-11-19)
    '/work': '/business/',
    '/pricing': '/services/',
    '/calculator': '/quote/',
    '/services/home-theater': '/services/',
    '/services/smart-home': '/services/',
  },
});
