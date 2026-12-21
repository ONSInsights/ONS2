import { CASES } from './data/cases.js';
import { ESSAYS } from './data/essays.js';
import { parseCaseSlug, parseEssaySlug } from './router.js';

// Canonical host for all SEO output (permits, sitemap, head tags).
export const CANONICAL_HOST = 'https://www.onsinsights.com';
export const DEFAULT_OG_IMAGE = 'https://www.onsinsights.com/brand/og-default.png';

export const TITLES = {
  '/': 'Osasumwen Ngozi Scott · Product Manager | ONSInsights',
  '/my-story': 'My Story · ONSInsights',
  '/how-i-think': 'How I Think · ONSInsights',
  '/selected-work': 'Selected Work · ONSInsights',
  '/journal': 'Journal · ONSInsights',
  '/connect': 'Connect · ONSInsights',
  __unknown: 'Page Not Found · ONSInsights',
};

export const DESCRIPTIONS = {
  '/': 'ONSInsights by Product Manager Osasumwen Ngozi Scott. Exploring product thinking, real-world systems, AI workflows, and building things people can actually rely on.',
  '/my-story': 'Every version of me has a story: the chapters behind Osasumwen Ngozi Scott, from Agricultural Engineering to Product Management.',
  '/how-i-think': 'How Osasumwen Ngozi Scott thinks: principles on understanding problems, perspectives, and building good work.',
  '/selected-work': 'Selected work by Osasumwen Ngozi Scott: DeepClear Studios, MeshTab, SafeSignal, Museware, and WEAVE product journeys.',
  '/selected-work/deepclear': 'DeepClear Studios: fail-closed human oversight and E&O clearance verification for AI-assisted film workflows.',
  '/selected-work/meshtab': 'MeshTab: USD-locked multi-currency group expense netting and instant AUSD settlement on Monad Testnet.',
  '/selected-work/safesignal': 'SafeSignal: discreet, low-visibility personal safety reporting with calculator disguise, built solo from lived experience.',
  '/selected-work/museware': 'Museware: plan-before-execution AI app creation with an editable visual canvas and shared undo.',
  '/selected-work/weave': 'WEAVE: mobile-first workforce coordination and earnings transparency for Nigerian SMEs.',
  '/journal': 'The Journal: essays, observations, and reflections on product, technology, people, and everything else.',
  '/journal/prd-is-dead': 'The PRD Is Dead. Long Live The PRD. What product documentation should actually accomplish.',
  '/journal/last-mile': 'The Last Mile Isn\u2019t a Logistics Problem: the distance between building something that works and earning the right to be relied on.',
  '/journal/no-such-thing-as-a-mistake': 'No Such Thing As A Mistake: on decisions, hindsight, and what we choose to learn.',
  '/journal/the-trust-i-never-had-to-earn-twice': 'The Trust I Never Had to Earn Twice: on trust, relationships, and what makes them meaningful.',
  '/journal/stable-not-solved': 'Stable, Not Solved: on the difference between finding stability and having everything figured out.',
  '/journal/a-page-before-the-writing': 'A Page Before the Writing: some decisions get made before the thinking starts.',
  '/journal/honest-and-unfinished': 'Honest and Unfinished: knowing what\u2019s wrong isn\u2019t enough.',
  '/journal/somewhere-along-the-way': 'Somewhere Along the Way: not every habit ends on purpose.',
  '/journal/the-quiet-workaround': 'The Quiet Workaround: somewhere between broken and fine.',
  '/connect': 'Connect with Osasumwen Ngozi Scott. Good conversations have to start somewhere.',
  __unknown: 'This page hasn\u2019t been written yet on ONSInsights.',
};

export const CASE_OG_IMAGES = {
  deepclear: 'https://www.onsinsights.com/work/deepclear-studio.png',
  meshtab: 'https://www.onsinsights.com/work/meshtab-landing.png',
  safesignal: 'https://www.onsinsights.com/work/safesignal-og.png',
  museware: 'https://www.onsinsights.com/work/museware-start.png',
  weave: 'https://www.onsinsights.com/work/weave-og.png',
};

// Mirrors the client head-tag effect in App.jsx so the prerender script can
// stamp identical per-route head tags into static HTML.
export function headForRoute(route) {
  const caseSlug = typeof route === 'string' ? parseCaseSlug(route) : null;
  const essaySlug = typeof route === 'string' ? parseEssaySlug(route) : null;
  let title;
  if (caseSlug && CASES[caseSlug]) {
    title = `${CASES[caseSlug].name} · Selected Work · ONSInsights`;
  } else if (essaySlug && ESSAYS[essaySlug]) {
    title = `${ESSAYS[essaySlug].title} · Journal · ONSInsights`;
  } else {
    title = TITLES[route] || TITLES.__unknown;
  }
  const description = DESCRIPTIONS[route] || DESCRIPTIONS.__unknown;
  const ogImage =
    (caseSlug && CASES[caseSlug] && CASE_OG_IMAGES[caseSlug]) || DEFAULT_OG_IMAGE;
  return {
    title,
    description,
    canonical: `${CANONICAL_HOST}${route}`,
    ogImage,
  };
}
