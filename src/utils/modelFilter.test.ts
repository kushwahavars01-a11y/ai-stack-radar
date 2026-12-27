import test from 'node:test';
import assert from 'node:assert/strict';
import type { AIModel } from '../types/models';
import { filterAndSortModels, matchesTaskFilter } from './modelFilter';

const sampleModels: AIModel[] = [
  {
    id: 'openai/whisper-large-v3-turbo',
    author: 'openai',
    name: 'whisper-large-v3-turbo',
    pipeline_tag: 'automatic-speech-recognition',
    likes: 2610,
    downloads: 2945000,
    url: 'https://huggingface.co/openai/whisper-large-v3-turbo',
    last_synced: '2026-12-27',
    headline: 'Fast multilingual transcription.',
    summary: 'Audio speech-to-text model.',
    best_use_cases: ['Meetings'],
    pros: ['Fast'],
    limitations: ['No diarization'],
    faq_q: 'Question?',
    faq_a: 'Answer.',
  },
  {
    id: 'Qwen/Qwen2.5-VL-72B-Instruct',
    author: 'Qwen',
    name: 'Qwen2.5-VL-72B-Instruct',
    pipeline_tag: 'image-to-text',
    likes: 1940,
    downloads: 682100,
    url: 'https://huggingface.co/Qwen/Qwen2.5-VL-72B-Instruct',
    last_synced: '2026-12-27',
    headline: 'Vision-language model.',
    summary: 'Document OCR and chart extraction.',
    best_use_cases: ['Invoices'],
    pros: ['Accurate tables'],
    limitations: ['Large footprint'],
    faq_q: 'Question?',
    faq_a: 'Answer.',
  },
  {
    id: 'deepseek-ai/DeepSeek-R1',
    author: 'deepseek-ai',
    name: 'DeepSeek-R1',
    pipeline_tag: 'text-generation',
    likes: 11240,
    downloads: 3890420,
    url: 'https://huggingface.co/deepseek-ai/DeepSeek-R1',
    last_synced: '2026-12-27',
    headline: 'Open reasoning model.',
    summary: 'Complex math and coding.',
    best_use_cases: ['Code review'],
    pros: ['MIT weights'],
    limitations: ['High VRAM'],
    faq_q: 'Question?',
    faq_a: 'Answer.',
  },
];

test('matchesTaskFilter maps audio filter to speech recognition models', () => {
  assert.equal(matchesTaskFilter(sampleModels[0], 'audio'), true);
  assert.equal(matchesTaskFilter(sampleModels[1], 'audio'), false);
  assert.equal(matchesTaskFilter(sampleModels[1], 'image-to-text'), true);
  assert.equal(matchesTaskFilter(sampleModels[2], 'text-generation'), true);
});

test('filterAndSortModels filters by query and sorts accurately', () => {
  const byAudioQuery = filterAndSortModels(sampleModels, 'audio', 'all', 'likes');
  assert.equal(byAudioQuery.length, 1);
  assert.equal(byAudioQuery[0].id, 'openai/whisper-large-v3-turbo');

  const sortedByLikes = filterAndSortModels(sampleModels, '', 'all', 'likes');
  assert.deepEqual(
    sortedByLikes.map((m) => m.name),
    ['DeepSeek-R1', 'whisper-large-v3-turbo', 'Qwen2.5-VL-72B-Instruct']
  );

  const sortedByName = filterAndSortModels(sampleModels, '', 'all', 'name');
  assert.deepEqual(
    sortedByName.map((m) => m.name),
    ['DeepSeek-R1', 'Qwen2.5-VL-72B-Instruct', 'whisper-large-v3-turbo']
  );
});
