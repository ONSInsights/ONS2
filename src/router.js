export const NAV_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/my-story', label: 'My Story' },
  { path: '/how-i-think', label: 'How I Think' },
  { path: '/selected-work', label: 'Selected Work' },
  { path: '/journal', label: 'Journal' },
  { path: '/connect', label: 'Connect' },
];

export function normalizePath(pathname) {
  if (!pathname) return '/';
  const lower = pathname.toLowerCase();
  if (lower.length > 1 && lower.endsWith('/')) return lower.slice(0, -1);
  return lower;
}

export function navigate(to) {
  const target = normalizePath(to);
  if (window.location.pathname !== target) {
    window.history.pushState({}, '', target);
  }
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

export function isKnownRoute(pathname) {
  const path = normalizePath(pathname);
  if (NAV_LINKS.some((l) => l.path === path)) return true;
  if (path === '/selected-work') return true;
  if (CASE_SLUGS.some((slug) => path === `/selected-work/${slug}`)) return true;
  if (path === '/journal') return true;
  return ESSAY_SLUGS.some((slug) => path === `/journal/${slug}`);
}

export const CASE_SLUGS = ['deepclear', 'meshtab', 'safesignal', 'museware', 'weave'];

export function parseCaseSlug(pathname) {
  const path = normalizePath(pathname);
  const prefix = '/selected-work/';
  if (!path.startsWith(prefix)) return null;
  const slug = path.slice(prefix.length);
  return CASE_SLUGS.includes(slug) ? slug : null;
}

export const ESSAY_SLUGS = [
  'prd-is-dead',
  'last-mile',
  'no-such-thing-as-a-mistake',
  'the-trust-i-never-had-to-earn-twice',
  'stable-not-solved',
  'a-page-before-the-writing',
  'honest-and-unfinished',
  'somewhere-along-the-way',
  'the-quiet-workaround',
];

export function parseEssaySlug(pathname) {
  const path = normalizePath(pathname);
  const prefix = '/journal/';
  if (!path.startsWith(prefix)) return null;
  const slug = path.slice(prefix.length);
  return ESSAY_SLUGS.includes(slug) ? slug : null;
}

export function getRouteLabel(pathname) {
  const path = normalizePath(pathname);
  const nav = NAV_LINKS.find((l) => l.path === path);
  if (nav) return nav.label;
  if (parseCaseSlug(path)) return 'Case Study';
  if (parseEssaySlug(path)) return 'Essay';
  return 'Home';
}

export function getParentRoute(pathname) {
  const path = normalizePath(pathname);
  if (path === '/') return null;
  if (parseCaseSlug(path)) return { path: '/selected-work', label: 'Selected Work' };
  if (parseEssaySlug(path)) return { path: '/journal', label: 'Journal' };
  return { path: '/', label: 'Home' };
}

export function getBackTarget(currentRoute, previousRoute) {
  const current = normalizePath(currentRoute);
  if (current === '/') return null;
  if (previousRoute) {
    const prev = normalizePath(previousRoute);
    if (prev !== current && isKnownRoute(prev)) {
      return { path: prev, label: getRouteLabel(prev), isHistory: true };
    }
  }
  const parent = getParentRoute(current);
  return parent ? { ...parent, isHistory: false } : null;
}

export function isDarkTopRoute(pathname) {
  const path = normalizePath(pathname);
  if (path === '/how-i-think' || path === '/journal') return true;
  if (parseEssaySlug(path)) return true;
  const caseSlug = parseCaseSlug(path);
  return caseSlug === 'deepclear' || caseSlug === 'safesignal';
}
