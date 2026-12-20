import test from 'node:test';
import assert from 'node:assert/strict';

import {
  CASE_SLUGS,
  ESSAY_SLUGS,
  NAV_LINKS,
  getBackTarget,
  getParentRoute,
  getRouteLabel,
  isDarkTopRoute,
  isKnownRoute,
  normalizePath,
  parseCaseSlug,
  parseEssaySlug,
} from './router.js';
import { CASES, CASE_ORDER } from './data/cases.js';
import { ESSAYS, ESSAY_ORDER, FEATURED_HOMEPAGE_ESSAYS } from './data/essays.js';
import { CASE_OG_IMAGES, DEFAULT_OG_IMAGE, headForRoute } from './seo.js';
import { buildLlmsTxt, buildSitemapXml, getAllCanonicalRoutes } from './discovery.js';
import { extractYouTubeId, getYouTubeEmbedUrl } from './utils/video.js';

test('router normalizes trailing slashes and uppercase paths', () => {
  assert.equal(normalizePath(''), '/');
  assert.equal(normalizePath('/Selected-Work/'), '/selected-work');
  assert.equal(normalizePath('/Selected-Work/SafeSignal/'), '/selected-work/safesignal');
  assert.equal(normalizePath('/'), '/');
});

test('router recognizes all 5 locked product case routes and rejects unknown slugs', () => {
  assert.deepEqual(CASE_SLUGS, ['deepclear', 'meshtab', 'safesignal', 'museware', 'weave']);
  assert.deepEqual(CASE_ORDER, CASE_SLUGS);

  for (const slug of CASE_SLUGS) {
    assert.equal(parseCaseSlug(`/selected-work/${slug}`), slug);
    assert.equal(isKnownRoute(`/selected-work/${slug}`), true);
  }
  assert.equal(parseCaseSlug('/selected-work/nonexistent'), null);
  assert.equal(isKnownRoute('/selected-work/nonexistent'), false);
});

test('router recognizes all 9 journal essays and primary nav routes', () => {
  assert.equal(ESSAY_SLUGS.length, 9);
  assert.deepEqual(ESSAY_ORDER, ESSAY_SLUGS);
  assert.deepEqual(FEATURED_HOMEPAGE_ESSAYS, ['last-mile', 'the-quiet-workaround', 'prd-is-dead']);

  for (const link of NAV_LINKS) {
    assert.equal(isKnownRoute(link.path), true);
  }
  for (const slug of ESSAY_SLUGS) {
    assert.equal(parseEssaySlug(`/journal/${slug}`), slug);
    assert.equal(isKnownRoute(`/journal/${slug}`), true);
    assert.ok(ESSAYS[slug]?.body?.length > 0, `Essay ${slug} should have body content`);
  }
});

test('back navigation helpers resolve history, logical parents, and surface themes accurately', () => {
  assert.equal(getParentRoute('/'), null);
  assert.deepEqual(getParentRoute('/selected-work/safesignal'), {
    path: '/selected-work',
    label: 'Selected Work',
  });
  assert.deepEqual(getParentRoute('/journal/last-mile'), {
    path: '/journal',
    label: 'Journal',
  });
  assert.deepEqual(getParentRoute('/my-story'), {
    path: '/',
    label: 'Home',
  });

  assert.equal(getBackTarget('/', '/selected-work'), null);
  assert.deepEqual(getBackTarget('/selected-work/safesignal', '/'), {
    path: '/',
    label: 'Home',
    isHistory: true,
  });
  assert.deepEqual(getBackTarget('/selected-work/safesignal', null), {
    path: '/selected-work',
    label: 'Selected Work',
    isHistory: false,
  });
  assert.equal(getRouteLabel('/how-i-think'), 'How I Think');

  assert.equal(isDarkTopRoute('/selected-work/safesignal'), true);
  assert.equal(isDarkTopRoute('/selected-work/deepclear'), true);
  assert.equal(isDarkTopRoute('/journal'), true);
  assert.equal(isDarkTopRoute('/journal/last-mile'), true);
  assert.equal(isDarkTopRoute('/how-i-think'), true);
  assert.equal(isDarkTopRoute('/selected-work'), false);
  assert.equal(isDarkTopRoute('/selected-work/meshtab'), false);
  assert.equal(isDarkTopRoute('/my-story'), false);
});

test('all 5 case studies contain verified structure and zero legacy unverified WEAVE placeholders', () => {
  for (const slug of CASE_ORDER) {
    const c = CASES[slug];
    assert.ok(c, `Missing case ${slug}`);
    assert.ok(c.hero?.src, `Case ${slug} should have a real hero screenshot`);
    assert.ok(c.live?.url?.startsWith('https://'), `Case ${slug} should have a live demo URL`);
    assert.ok(CASE_OG_IMAGES[slug], `Case ${slug} should have a dedicated OG image`);

    const serialized = JSON.stringify(c);
    assert.equal(serialized.includes('my developer'), false, `Case ${slug} must use "my engineering partner"`);
    assert.equal(serialized.includes('90/100'), false, `Case ${slug} must not include unverified 90/100 metric`);
    assert.equal(serialized.includes('9,999'), false, `Case ${slug} must not include unverified pricing`);
  }
});

test('SEO headForRoute returns persistent OG image and canonical URLs across routes', () => {
  const home = headForRoute('/');
  assert.equal(home.ogImage, DEFAULT_OG_IMAGE);
  assert.equal(home.canonical, 'https://www.onsinsights.com/');

  const safe = headForRoute('/selected-work/safesignal');
  assert.equal(safe.ogImage, CASE_OG_IMAGES.safesignal);
  assert.match(safe.title, /SafeSignal/);

  const unknown = headForRoute('/does-not-exist');
  assert.match(unknown.title, /Page Not Found/);
  assert.equal(unknown.ogImage, DEFAULT_OG_IMAGE);
});

test('discovery generates valid sitemap.xml with all 20 canonical routes', () => {
  const routes = getAllCanonicalRoutes();
  assert.equal(routes.length, 20);
  assert.equal(new Set(routes).size, 20);

  const xml = buildSitemapXml('2026-12-20');
  assert.ok(xml.startsWith('<?xml version="1.0" encoding="UTF-8"?>'));
  assert.ok(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
  assert.ok(xml.includes('<lastmod>2026-12-20</lastmod>'));
  for (const route of routes) {
    assert.ok(
      xml.includes(`<loc>https://www.onsinsights.com${route}</loc>`),
      `Sitemap should contain ${route}`,
    );
  }
});

test('discovery generates llms.txt with positioning, all 5 products, all 9 essays, and contact info', () => {
  const llms = buildLlmsTxt();
  assert.ok(llms.includes('# ONSInsights · Osasumwen Ngozi Scott'));
  assert.ok(llms.includes('A different route into product. A perspective worth exploring.'));
  assert.ok(llms.includes("you're in the right place."));
  assert.ok(llms.includes('hello@onsinsights.com'));
  assert.ok(llms.includes('https://www.onsinsights.com/sitemap.xml'));

  for (const slug of CASE_ORDER) {
    assert.ok(
      llms.includes(`https://www.onsinsights.com/selected-work/${slug}`),
      `llms.txt should link to case study ${slug}`,
    );
  }
  for (const slug of ESSAY_ORDER) {
    assert.ok(
      llms.includes(`https://www.onsinsights.com/journal/${slug}`),
      `llms.txt should link to essay ${slug}`,
    );
  }
  assert.equal(llms.includes('\u2014'), false, 'llms.txt must not contain em dashes');
});

test('site copy contains zero em dashes and accurate WEAVE 10-person PM team wording', () => {
  assert.equal(JSON.stringify(CASES).includes('\u2014'), false, 'CASES must not contain em dashes');
  assert.equal(JSON.stringify(ESSAYS).includes('\u2014'), false, 'ESSAYS must not contain em dashes');

  const weaveText = JSON.stringify(CASES.weave);
  assert.equal(weaveText.includes('4 PMs'), false, 'WEAVE must not split team into 4 PMs / 2 designers');
  assert.equal(weaveText.includes('2 designers'), false, 'WEAVE must not mention 2 designers');
  assert.equal(weaveText.includes('cross-functional'), false, 'WEAVE must describe a 10-person team of Product Managers');
  assert.ok(weaveText.includes('10-person team'), 'WEAVE should describe a 10-person team');
  assert.equal(CASES.weave.demoVideo?.url, 'https://youtu.be/N7HCPQzKU0Q?si=JOJhXrE6u-AwHxCp');
  assert.ok(buildLlmsTxt().includes('https://youtu.be/N7HCPQzKU0Q?si=JOJhXrE6u-AwHxCp'));

  for (const route of getAllCanonicalRoutes()) {
    const head = headForRoute(route);
    assert.equal(head.title.includes('\u2014'), false, `Title for ${route} must not contain em dash`);
    assert.equal(head.description.includes('\u2014'), false, `Description for ${route} must not contain em dash`);
  }

  const llms = buildLlmsTxt();
  assert.equal(llms.includes('(undefined)'), false, 'llms.txt must not render undefined dates');
  for (const slug of ESSAY_ORDER) {
    assert.equal('date' in ESSAYS[slug], false, `Essay ${slug} must not expose a publish date`);
  }
});

test('video utility extracts YouTube IDs and builds privacy-enhanced embed URLs', () => {
  assert.equal(extractYouTubeId('https://youtu.be/N7HCPQzKU0Q?si=JOJhXrE6u-AwHxCp'), 'N7HCPQzKU0Q');
  assert.equal(extractYouTubeId('https://www.youtube.com/watch?v=N7HCPQzKU0Q&t=12s'), 'N7HCPQzKU0Q');
  assert.equal(extractYouTubeId('https://www.youtube.com/embed/N7HCPQzKU0Q'), 'N7HCPQzKU0Q');
  assert.equal(extractYouTubeId('https://example.com/not-youtube'), null);
  assert.equal(
    getYouTubeEmbedUrl(CASES.weave.demoVideo.url),
    'https://www.youtube-nocookie.com/embed/N7HCPQzKU0Q?autoplay=1&rel=0&modestbranding=1',
  );
});

