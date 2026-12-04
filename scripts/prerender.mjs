// After `vite build`, write each page's HTML into dist so it is readable before any script runs
// (search engines, link previews, slow phones). React then hydrates it in the browser.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const { render, files } = await import(pathToFileURL(resolve(root, 'dist-ssr/entry-server.js')).href);
for (const file of files) {
  const path = resolve(root, 'dist', file);
  const html = readFileSync(path, 'utf8');
  writeFileSync(path, html.replace('<!--app-->', render(file)));
  console.log('prerendered', file);
}
rmSync(resolve(root, 'dist-ssr'), { recursive: true, force: true });

// The sitemap lists every page with the date of this build, so it never falls behind the pages.
const SITE = 'https://mybawarchi.com';
const today = new Date().toISOString().slice(0, 10);
const PRIORITY = { 'index.html': '1.0', 'pricing.html': '0.9', 'features.html': '0.9' };
const urls = files.map((file) => {
  const path = file === 'index.html' ? '/' : `/${file.replace(/\.html$/, '')}`;
  const legal = ['terms.html', 'privacy.html', 'refund-policy.html'].includes(file);
  return `  <url><loc>${SITE}${path}</loc><lastmod>${today}</lastmod><priority>${PRIORITY[file] || (legal ? '0.3' : '0.8')}</priority></url>`;
});
writeFileSync(resolve(root, 'dist/sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
console.log('sitemap', files.length, 'pages');
