import { renderToString } from 'react-dom/server';
import App from './App.jsx';
import { headForRoute } from './seo.js';
import { normalizePath } from './router.js';

// Server entry for build-time prerendering (consumed by scripts/prerender.mjs
// via `vite build --ssr`). Renders one route to an HTML string with story lens
// forced (LensProvider defaults to 'story' when `window` is undefined) and
// returns the per-route head data stamped from shared constants.
export function render(route) {
  const path = normalizePath(route);
  const html = renderToString(<App initialRoute={path} />);
  const head = headForRoute(path);
  return { html, head };
}
