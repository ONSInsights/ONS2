// Build-time prerender: client build → SSR build → stamp all 20 static routes +
// 404 + sitemap.xml + llms.txt. Run with `npm run build` or `node scripts/prerender.mjs`.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { buildLlmsTxt, buildSitemapXml, getAllCanonicalRoutes } from '../src/discovery.js';
import { CANONICAL_HOST } from '../src/seo.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const viteBin = path.join(root, 'node_modules', 'vite', 'bin', 'vite.js');

function runVite(args) {
  execFileSync(process.execPath, [viteBin, ...args], { cwd: root, stdio: 'inherit' });
}

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// 1. Keep public/sitemap.xml and public/llms.txt fresh before the Vite client build
// copies public/ into dist/.
const today = new Date().toISOString().slice(0, 10);
const sitemapXml = buildSitemapXml(today);
const llmsTxt = buildLlmsTxt();
writeFileSync(path.join(root, 'public', 'sitemap.xml'), sitemapXml);
writeFileSync(path.join(root, 'public', 'llms.txt'), llmsTxt);

// 2. Client build (emits dist/ with index.html, assets, robots.txt, sitemap.xml, llms.txt).
runVite(['build']);

// 3. SSR build of the server entry (outDir is temporary; removed below).
const ssrDir = path.join(root, 'dist-ssr');
runVite(['build', '--ssr', 'src/entry-server.jsx', '--outDir', 'dist-ssr']);

// 4. Route list: all canonical routes (6 core + 5 case studies + 9 essays = 20).
const ROUTES = getAllCanonicalRoutes();

const { render } = await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);
const template = readFileSync(path.join(root, 'dist', 'index.html'), 'utf8');

function stamp(base, route, head, { noIndex = false } = {}) {
  let out = base.replace('<div id="root"></div>', `<div id="root">${head.html}</div>`);
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${esc(head.title)}</title>`);
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/s,
    `<meta name="description" content="${esc(head.description)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/s,
    `<meta property="og:title" content="${esc(head.title)}" />`,
  );
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/s,
    `<meta property="og:description" content="${esc(head.description)}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/s,
    `<meta name="twitter:title" content="${esc(head.title)}" />`,
  );
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/s,
    `<meta name="twitter:description" content="${esc(head.description)}" />`,
  );
  if (noIndex) {
    out = out.replace(/<link\s+rel="canonical"[^>]*>\s*/g, '');
    out = out.replace(/<meta\s+property="og:url"[^>]*>\s*/g, '');
  } else {
    const canonical = `${CANONICAL_HOST}${route}`;
    out = out.replace(
      /<link\s+rel="canonical"[^>]*>/,
      `<link rel="canonical" href="${canonical}" />`,
    );
    out = out.replace(
      /<meta\s+property="og:url"[^>]*>/,
      `<meta property="og:url" content="${canonical}" />`,
    );
  }
  if (head.ogImage) {
    out = out.replace(
      /<meta\s+property="og:image"[^>]*>/,
      `<meta property="og:image" content="${esc(head.ogImage)}" />`,
    );
    out = out.replace(
      /<meta\s+name="twitter:image"[^>]*>/,
      `<meta name="twitter:image" content="${esc(head.ogImage)}" />`,
    );
  }
  return out;
}

// 5. Prerender all 20 canonical routes ('/' overwrites dist/index.html in place).
for (const route of ROUTES) {
  const { html, head } = render(route);
  const page = stamp(template, route, { ...head, html });
  const outPath =
    route === '/'
      ? path.join(root, 'dist', 'index.html')
      : path.join(root, 'dist', route.slice(1), 'index.html');
  mkdirSync(path.dirname(outPath), { recursive: true });
  writeFileSync(outPath, page);
  console.log(`prerendered ${route}`);
}

// 6. 404 page (no canonical/indexing signals).
{
  const { html, head } = render('/this-does-not-exist-xyz');
  const page = stamp(template, '/404', { ...head, html }, { noIndex: true });
  writeFileSync(path.join(root, 'dist', '404.html'), page);
  console.log('prerendered /404.html');
}

// 7. Ensure dist/sitemap.xml and dist/llms.txt are written explicitly.
writeFileSync(path.join(root, 'dist', 'sitemap.xml'), sitemapXml);
writeFileSync(path.join(root, 'dist', 'llms.txt'), llmsTxt);
console.log(`sitemap.xml: ${ROUTES.length} urls`);
console.log('llms.txt: generated');

// 8. Clean up the temporary SSR bundle directory.
rmSync(ssrDir, { recursive: true, force: true });
console.log('done.');
