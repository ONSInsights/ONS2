import { CASE_ORDER, CASES } from './data/cases.js';
import { ESSAY_ORDER, ESSAYS } from './data/essays.js';
import { CASE_SLUGS, ESSAY_SLUGS, NAV_LINKS } from './router.js';
import { CANONICAL_HOST, DESCRIPTIONS } from './seo.js';

export function getAllCanonicalRoutes() {
  return [
    ...NAV_LINKS.map((link) => link.path),
    ...CASE_SLUGS.map((slug) => `/selected-work/${slug}`),
    ...ESSAY_SLUGS.map((slug) => `/journal/${slug}`),
  ];
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getRouteMeta(route) {
  if (route === '/') {
    return { changefreq: 'weekly', priority: '1.0' };
  }
  if (
    route === '/selected-work' ||
    route === '/journal' ||
    route === '/my-story' ||
    route === '/how-i-think' ||
    route === '/connect'
  ) {
    return { changefreq: 'monthly', priority: '0.8' };
  }
  if (route.startsWith('/selected-work/')) {
    return { changefreq: 'monthly', priority: '0.9' };
  }
  return { changefreq: 'monthly', priority: '0.7' };
}

export function buildSitemapXml(lastmod = new Date().toISOString().slice(0, 10)) {
  const routes = getAllCanonicalRoutes();
  const entries = routes
    .map((route) => {
      const { changefreq, priority } = getRouteMeta(route);
      const loc = `${CANONICAL_HOST}${route === '/' ? '/' : route}`;
      return [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        `    <lastmod>${escapeXml(lastmod)}</lastmod>`,
        `    <changefreq>${changefreq}</changefreq>`,
        `    <priority>${priority}</priority>`,
        '  </url>',
      ].join('\n');
    })
    .join('\n');

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    entries,
    '</urlset>',
    '',
  ].join('\n');
}

export function buildLlmsTxt() {
  const caseLines = CASE_ORDER.map((slug) => {
    const item = CASES[slug];
    const url = `${CANONICAL_HOST}/selected-work/${slug}`;
    const roleRow = item.brief.find(([k]) => k === 'Role');
    const stageRow = item.brief.find(([k]) => k === 'Stage');
    const role = roleRow ? roleRow[1].replace(/\.$/, '') : '';
    const stage = stageRow ? stageRow[1].replace(/\.$/, '') : '';
    const videoSuffix = item.demoVideo ? ` Demo video: ${item.demoVideo.url}` : '';
    return `- [${item.name}](${url}): ${item.tagline} Role: ${role}. Stage: ${stage}. Live demo: ${item.live.url}${videoSuffix}`;
  }).join('\n');

  const essayLines = ESSAY_ORDER.map((slug) => {
    const essay = ESSAYS[slug];
    const url = `${CANONICAL_HOST}/journal/${slug}`;
    return `- [${essay.title}](${url}): ${essay.description}`;
  }).join('\n');

  return `# ONSInsights · Osasumwen Ngozi Scott

> Personal brand, Product Management portfolio, and editorial publication by Osasumwen Ngozi Scott. A different route into product. A perspective worth exploring.

My background may not look like the conventional product management route. But the problems I've worked on, the decisions I've made, and the way I approach building products are worth a closer look. If you're looking for a thoughtful product mind with room to grow and something meaningful to contribute, you're in the right place.

## About Osasumwen Ngozi Scott

- **Role & Focus:** Product Manager exploring product thinking, real-world systems, AI workflows, fintech UX, personal safety, and SME workforce coordination.
- **Background:** Diploma in Maritime Studies and ICT (University of Benin, 2020); B.Eng. Agricultural Engineering, Second Class Upper (2:1), specialising in Food Processing and Storage (University of Benin, 2024); SIWES rotation at NIFOR (2023); NYSC service at the Delta State Tractor Hiring Agency (June 2025 – May 2026); Product Management certification at TSAcademy (January – July 2026).
- **Contact:** hello@onsinsights.com
- **LinkedIn:** https://linkedin.com/in/osasumwen-scott
- **CV (PDF):** ${CANONICAL_HOST}/Osasumwen-Ngozi-Scott-CV.pdf

## What Osasumwen Offers

- **Core Strengths:** User discovery and lived-experience interviews, usability testing, PRD and MVP scoping, workflow design, human-in-the-loop AI reliability, rapid prototyping (Lovable, Google AI Studio, Replit, Figma), and operational execution under real-world constraints.
- **Domains:** AI-enabled products and verification workflows, cross-border fintech UX, personal safety products, and mobile-first SME workforce operations.
- **Open To:** Associate Product Manager and Product Manager roles, product collaborations, and conversations with teams building practical, reliable digital products (remote / global, UTC+1).

## Core Pages

- [Home](${CANONICAL_HOST}/): ${DESCRIPTIONS['/']}
- [My Story](${CANONICAL_HOST}/my-story): ${DESCRIPTIONS['/my-story']}
- [How I Think](${CANONICAL_HOST}/how-i-think): ${DESCRIPTIONS['/how-i-think']}
- [Selected Work](${CANONICAL_HOST}/selected-work): ${DESCRIPTIONS['/selected-work']}
- [Journal](${CANONICAL_HOST}/journal): ${DESCRIPTIONS['/journal']}
- [Connect](${CANONICAL_HOST}/connect): ${DESCRIPTIONS['/connect']}

## Selected Work (5 Live Products & Case Studies)

${caseLines}

## Journal (9 Essays)

${essayLines}

## Discovery

- [Sitemap](${CANONICAL_HOST}/sitemap.xml): XML index of all 20 canonical pages on ONSInsights.
`;
}
