import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

// Eight real pages (no client-side router): each HTML file is its own React entry, so every page
// has its own URL, title and share tags, and the build prerenders each one to static HTML.
// The design kit (the taste-skill system) lives in public/assets and is served as plain files at
// /assets/...; Vite's own bundles go to /static so the two never mix.
// The live site serves /features as features.html (see docker/nginx.conf); do the same in
// `vite` and `vite preview` so the clean links work locally too.
const PAGES = ['features', 'pricing', 'how-it-works', 'terms', 'privacy', 'refund-policy', 'contact'];
const cleanUrls = () => {
  const rewrite = (req, _res, next) => {
    const [path, query] = req.url.split('?');
    const page = path.replace(/^\/|\/$/g, '');
    if (PAGES.includes(page)) req.url = `/${page}.html${query ? `?${query}` : ''}`;
    next();
  };
  return {
    name: 'clean-urls',
    configureServer: (server) => { server.middlewares.use(rewrite); },
    configurePreviewServer: (server) => { server.middlewares.use(rewrite); },
  };
};

export default defineConfig({
  plugins: [react(), cleanUrls()],
  build: {
    assetsDir: 'static',
    rollupOptions: {
      input: {
        home: resolve(__dirname, 'index.html'),
        features: resolve(__dirname, 'features.html'),
        pricing: resolve(__dirname, 'pricing.html'),
        howItWorks: resolve(__dirname, 'how-it-works.html'),
        terms: resolve(__dirname, 'terms.html'),
        privacy: resolve(__dirname, 'privacy.html'),
        refunds: resolve(__dirname, 'refund-policy.html'),
        contact: resolve(__dirname, 'contact.html'),
      },
    },
  },
});
