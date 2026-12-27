/**
 * Cloud Autopilot Sync Script for AI Stack Radar.
 *
 * Fetches the top 20 trending Hugging Face models sorted by likes, updates metrics
 * for already-analyzed models in public/data/models.json, analyzes up to 5 new models
 * per run via gemini-2.5-flash (with a 15s free-tier rate-limit pause between calls),
 * and regenerates public/sitemap.xml and public/robots.txt using SITE_URL.
 *
 * Usage:
 *   GEMINI_API_KEY=... SITE_URL=https://yourdomain.com npm run sync
 */

import 'dotenv/config';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import {
  buildRobotsTxt,
  buildSitemapXml,
  normalizeSiteUrl,
  parseModelId,
  planModelSync,
  validateAnalysisPayload,
} from './sync-utils.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const MODELS_PATH = path.join(PUBLIC_DIR, 'data', 'models.json');
const SITEMAP_PATH = path.join(PUBLIC_DIR, 'sitemap.xml');
const ROBOTS_PATH = path.join(PUBLIC_DIR, 'robots.txt');

const HF_API_URL = 'https://huggingface.co/api/models?sort=likes&direction=-1&limit=20';
const MAX_NEW_MODELS_PER_RUN = 5;
const RATE_LIMIT_DELAY_MS = 15_000;
const MODEL_NAME = 'gemini-2.5-flash';

const ANALYSIS_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    headline: {
      type: 'string',
      description: 'Concise 1-sentence business-focused headline (max 18 words).',
    },
    summary: {
      type: 'string',
      description: 'Clear 2-3 sentence overview tailored to US/UK founders and engineers.',
    },
    best_use_cases: {
      type: 'array',
      items: { type: 'string' },
      description: '3 to 4 practical business or engineering use cases.',
    },
    pros: {
      type: 'array',
      items: { type: 'string' },
      description: '2 to 3 concrete technical or commercial strengths.',
    },
    limitations: {
      type: 'array',
      items: { type: 'string' },
      description: '2 realistic deployment, compute, or licensing limitations.',
    },
    faq_q: {
      type: 'string',
      description: 'One common practical buyer or engineering question.',
    },
    faq_a: {
      type: 'string',
      description: 'Direct, factual 1-2 sentence answer.',
    },
  },
  required: ['headline', 'summary', 'best_use_cases', 'pros', 'limitations', 'faq_q', 'faq_a'],
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function readExistingModels() {
  try {
    const raw = await readFile(MODELS_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      return [];
    }
    throw error;
  }
}

async function fetchTrendingHuggingFaceModels() {
  const response = await fetch(HF_API_URL, {
    headers: { Accept: 'application/json' },
  });

  if (!response.ok) {
    throw new Error(`Hugging Face API request failed: ${response.status} ${response.statusText}`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('Unexpected response format from Hugging Face API.');
  }

  return data;
}

async function analyzeModelWithGemini(ai, modelMeta) {
  const prompt = [
    `Analyze this open-source Hugging Face model for US and UK developers and business founders.`,
    `Model ID: ${modelMeta.id}`,
    `Pipeline Task: ${modelMeta.pipeline_tag}`,
    `Community Likes: ${modelMeta.likes}`,
    `Downloads: ${modelMeta.downloads}`,
    `Tags: ${modelMeta.tags.join(', ') || 'none listed'}`,
    `Return practical, realistic engineering and commercial insights as strict JSON matching the requested schema.`,
  ].join('\n');

  const interaction = await ai.interactions.create({
    model: MODEL_NAME,
    system_instruction:
      'You are an objective AI infrastructure analyst writing concise technical briefs for US and UK CTOs, developers, and founders. Never invent benchmark numbers or unverified licensing claims. Respond only with valid JSON matching the schema.',
    input: prompt,
    store: false,
    response_format: {
      type: 'text',
      mime_type: 'application/json',
      schema: ANALYSIS_RESPONSE_SCHEMA,
    },
  });

  const text = interaction.output_text?.trim();
  if (!text) {
    throw new Error(`Gemini returned empty output for ${modelMeta.id}`);
  }

  const parsed = JSON.parse(text);
  return validateAnalysisPayload(parsed);
}

async function main() {
  const todayIso = new Date().toISOString().slice(0, 10);
  const siteUrl = normalizeSiteUrl(process.env.SITE_URL);
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  console.log('[sync] Fetching top 20 trending models from Hugging Face...');
  const [existingModels, fetchedModels] = await Promise.all([
    readExistingModels(),
    fetchTrendingHuggingFaceModels(),
  ]);

  const { updatedModels, modelsToAnalyze } = planModelSync(
    existingModels,
    fetchedModels,
    MAX_NEW_MODELS_PER_RUN,
    todayIso
  );

  console.log(
    `[sync] Loaded ${existingModels.length} existing models. Updated metrics; found ${modelsToAnalyze.length} new model(s) to analyze.`
  );

  const newlyAnalyzed = [];

  if (modelsToAnalyze.length > 0) {
    if (!apiKey) {
      console.warn(
        '[sync] GEMINI_API_KEY is not set. Skipping new model analysis and only updating existing metrics + SEO files.'
      );
    } else {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      for (let index = 0; index < modelsToAnalyze.length; index += 1) {
        const candidate = modelsToAnalyze[index];
        if (index > 0) {
          console.log(`[sync] Waiting ${RATE_LIMIT_DELAY_MS / 1000}s before next Gemini call...`);
          await sleep(RATE_LIMIT_DELAY_MS);
        }

        try {
          console.log(`[sync] Analyzing (${index + 1}/${modelsToAnalyze.length}): ${candidate.id}`);
          const analysis = await analyzeModelWithGemini(ai, candidate);
          const { author, name } = parseModelId(candidate.id);

          newlyAnalyzed.push({
            id: candidate.id,
            author,
            name,
            pipeline_tag: candidate.pipeline_tag,
            likes: candidate.likes,
            downloads: candidate.downloads,
            url: `https://huggingface.co/${candidate.id}`,
            last_synced: todayIso,
            ...analysis,
          });
        } catch (error) {
          console.error(`[sync] Failed to analyze ${candidate.id}:`, error instanceof Error ? error.message : error);
        }
      }
    }
  }

  const finalModels = [...updatedModels, ...newlyAnalyzed].sort((a, b) => (b.likes || 0) - (a.likes || 0));

  await mkdir(path.dirname(MODELS_PATH), { recursive: true });
  await Promise.all([
    writeFile(MODELS_PATH, `${JSON.stringify(finalModels, null, 2)}\n`, 'utf8'),
    writeFile(SITEMAP_PATH, buildSitemapXml(siteUrl, finalModels, todayIso), 'utf8'),
    writeFile(ROBOTS_PATH, buildRobotsTxt(siteUrl), 'utf8'),
  ]);

  console.log(
    `[sync] Complete. Saved ${finalModels.length} models to public/data/models.json, plus sitemap.xml and robots.txt for ${siteUrl}.`
  );
}

main().catch((error) => {
  console.error('[sync] Fatal error:', error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
