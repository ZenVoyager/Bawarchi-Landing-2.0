// Makes the HTML file and browser entry for each search page in src/data/solutions.js
// (qr-code-menu.html, src/client/qr-code-menu.jsx, ...). Run after adding or editing one:
//   node scripts/solution-pages.mjs
// The head is the pricing page's, with this page's title, description, address and schema.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SOLUTIONS } from '../src/data/solutions.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://mybawarchi.com';
const esc = (t) => t.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const tpl = readFileSync(resolve(root, 'pricing.html'), 'utf8');
const title = tpl.match(/<title>(.*?)<\/title>/)[1];
const desc = tpl.match(/name="description" content="(.*?)"/)[1];

for (const s of SOLUTIONS) {
  let h = tpl.split(`"${title}"`).join(`"${esc(s.title)}"`).replace(`<title>${title}</title>`, `<title>${esc(s.title)}</title>`);
  h = h.split(`content="${desc}"`).join(`content="${esc(s.description)}"`);
  h = h.replace(`<meta property="og:url" content="${SITE}/pricing">`, `<meta property="og:url" content="${SITE}/${s.slug}">`);
  h = h.replace(`<link rel="canonical" href="${SITE}/pricing">`, `<link rel="canonical" href="${SITE}/${s.slug}">`);
  // the page draws its own breadcrumb and FAQ schema (src/pages/Solution.jsx): drop the pricing page's breadcrumb
  h = h.replace(/<script type="application\/ld\+json">(.*?)<\/script>/s, (_, json) => {
    const d = JSON.parse(json);
    d['@graph'] = d['@graph'].filter((n) => n['@type'] !== 'BreadcrumbList');
    return `<script type="application/ld+json">${JSON.stringify(d)}</script>`;
  });
  h = h.replace('data-page="pricing"', `data-page="${s.slug}"`).replace('/src/client/pricing.jsx', `/src/client/${s.slug}.jsx`);
  writeFileSync(resolve(root, `${s.slug}.html`), h);
  const entry = resolve(root, `src/client/${s.slug}.jsx`);
  if (!existsSync(entry)) {
    writeFileSync(entry, `import { createRoot, hydrateRoot } from 'react-dom/client';
import '../styles/site.css';
import Solution from '../pages/Solution.jsx';

// The build prerenders this page to HTML; in the browser React hydrates it (in dev it renders).
const page = <Solution slug="${s.slug}" />;
const root = document.getElementById('root');
if (root.firstElementChild) hydrateRoot(root, page);
else createRoot(root).render(page);
`);
  }
  console.log('page', s.slug);
}
