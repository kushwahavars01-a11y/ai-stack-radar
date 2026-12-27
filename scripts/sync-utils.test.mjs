import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildRobotsTxt,
  buildSitemapXml,
  parseModelId,
  planModelSync,
  validateAnalysisPayload,
} from './sync-utils.mjs';

test('parseModelId splits owner and model name', () => {
  assert.deepEqual(parseModelId('meta-llama/Llama-3.3-70B-Instruct'), {
    author: 'meta-llama',
    name: 'Llama-3.3-70B-Instruct',
  });
  assert.deepEqual(parseModelId('standalone-model'), {
    author: 'community',
    name: 'standalone-model',
  });
});

test('planModelSync updates existing models without duplicating and caps new models', () => {
  const existing = [
    { id: 'org/existing', likes: 100, downloads: 1000, pipeline_tag: 'text-generation', headline: 'Keep me' },
  ];
  const fetched = [
    { id: 'org/existing', likes: 250, downloads: 5000, pipeline_tag: 'text-generation' },
    { id: 'org/new-1', likes: 90, downloads: 900, pipeline_tag: 'image-to-text' },
    { id: 'org/new-2', likes: 80, downloads: 800, pipeline_tag: 'audio' },
    { id: 'org/new-3', likes: 70, downloads: 700, pipeline_tag: 'text-generation' },
  ];

  const { updatedModels, modelsToAnalyze } = planModelSync(existing, fetched, 2, '2026-12-27');

  assert.equal(updatedModels.length, 1);
  assert.equal(updatedModels[0].likes, 250);
  assert.equal(updatedModels[0].downloads, 5000);
  assert.equal(updatedModels[0].headline, 'Keep me');
  assert.equal(modelsToAnalyze.length, 2);
  assert.deepEqual(
    modelsToAnalyze.map((m) => m.id),
    ['org/new-1', 'org/new-2']
  );
});

test('validateAnalysisPayload enforces strict JSON schema fields', () => {
  const valid = validateAnalysisPayload({
    headline: 'Fast open model',
    summary: 'Built for production teams.',
    best_use_cases: ['Support automation'],
    pros: ['Fast inference'],
    limitations: ['Limited context'],
    faq_q: 'Is it commercial?',
    faq_a: 'Yes, under MIT license.',
  });
  assert.equal(valid.headline, 'Fast open model');

  assert.throws(() => validateAnalysisPayload({ headline: 'Incomplete' }), /Missing or empty string field/);
});

test('buildSitemapXml and buildRobotsTxt normalize SITE_URL and escape XML', () => {
  const sitemap = buildSitemapXml('https://example.com/', [{ id: 'a/b&c', last_synced: '2026-12-27' }], '2026-12-27');
  assert.match(sitemap, /<loc>https:\/\/example\.com\/<\/loc>/);
  assert.match(sitemap, /model=a%2Fb%26c/);

  const robots = buildRobotsTxt('https://example.com/');
  assert.equal(robots, 'User-agent: *\nAllow: /\n\nSitemap: https://example.com/sitemap.xml\n');
});
