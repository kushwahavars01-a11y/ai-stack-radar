/**
 * Pure helper utilities for scripts/sync-models.mjs.
 */

/**
 * Escapes XML special characters so URLs and IDs are valid inside sitemap.xml.
 * @param {string} value
 * @returns {string}
 */
export function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

/**
 * Normalizes a site URL by removing trailing slashes.
 * @param {string | undefined} rawUrl
 * @returns {string}
 */
export function normalizeSiteUrl(rawUrl) {
  const cleaned = (rawUrl || 'https://aistackradar.example').trim().replace(/\/+$/, '');
  if (!cleaned) {
    return 'https://aistackradar.example';
  }
  return /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;
}

/**
 * Splits a Hugging Face model ID like "meta-llama/Llama-3.3-70B-Instruct" into author and name.
 * @param {string} modelId
 * @returns {{ author: string; name: string }}
 */
export function parseModelId(modelId) {
  const safeId = String(modelId || '').trim();
  const slashIndex = safeId.indexOf('/');
  if (slashIndex === -1) {
    return { author: 'community', name: safeId || 'unknown-model' };
  }
  return {
    author: safeId.slice(0, slashIndex),
    name: safeId.slice(slashIndex + 1),
  };
}

/**
 * Validates and normalizes the strict JSON analysis object returned by Gemini.
 * @param {unknown} payload
 * @returns {{
 *   headline: string;
 *   summary: string;
 *   best_use_cases: string[];
 *   pros: string[];
 *   limitations: string[];
 *   faq_q: string;
 *   faq_a: string;
 * }}
 */
export function validateAnalysisPayload(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Model analysis payload must be a JSON object.');
  }

  const record = /** @type {Record<string, unknown>} */ (payload);
  const requiredStrings = ['headline', 'summary', 'faq_q', 'faq_a'];
  for (const key of requiredStrings) {
    if (typeof record[key] !== 'string' || record[key].trim().length === 0) {
      throw new Error(`Missing or empty string field: ${key}`);
    }
  }

  const requiredArrays = ['best_use_cases', 'pros', 'limitations'];
  for (const key of requiredArrays) {
    if (
      !Array.isArray(record[key]) ||
      record[key].length === 0 ||
      record[key].some((item) => typeof item !== 'string' || item.trim().length === 0)
    ) {
      throw new Error(`Missing or invalid string array field: ${key}`);
    }
  }

  return {
    headline: record.headline.trim(),
    summary: record.summary.trim(),
    best_use_cases: record.best_use_cases.map((s) => s.trim()),
    pros: record.pros.map((s) => s.trim()),
    limitations: record.limitations.map((s) => s.trim()),
    faq_q: record.faq_q.trim(),
    faq_a: record.faq_a.trim(),
  };
}

/**
 * Merges incoming Hugging Face models against existing analyzed records.
 * Updates likes/downloads/pipeline_tag for known models and identifies new models to analyze.
 * @param {Array<Record<string, any>>} existingModels
 * @param {Array<Record<string, any>>} fetchedModels
 * @param {number} maxNewModels
 * @param {string} todayIso
 * @returns {{ updatedModels: Array<Record<string, any>>; modelsToAnalyze: Array<Record<string, any>> }}
 */
export function planModelSync(existingModels, fetchedModels, maxNewModels = 5, todayIso = new Date().toISOString().slice(0, 10)) {
  const existingById = new Map(existingModels.map((model) => [model.id, { ...model }]));
  const modelsToAnalyze = [];

  for (const remote of fetchedModels) {
    const id = remote?.id || remote?.modelId;
    if (!id || typeof id !== 'string') {
      continue;
    }

    const likes = typeof remote.likes === 'number' ? remote.likes : 0;
    const downloads = typeof remote.downloads === 'number' ? remote.downloads : 0;
    const pipelineTag =
      typeof remote.pipeline_tag === 'string' && remote.pipeline_tag.trim()
        ? remote.pipeline_tag.trim()
        : undefined;

    if (existingById.has(id)) {
      const current = existingById.get(id);
      existingById.set(id, {
        ...current,
        likes,
        downloads,
        pipeline_tag: pipelineTag || current.pipeline_tag || 'text-generation',
        last_synced: todayIso,
      });
    } else if (modelsToAnalyze.length < maxNewModels) {
      modelsToAnalyze.push({
        id,
        likes,
        downloads,
        pipeline_tag: pipelineTag || 'text-generation',
        tags: Array.isArray(remote.tags) ? remote.tags.slice(0, 12) : [],
      });
    }
  }

  return {
    updatedModels: Array.from(existingById.values()),
    modelsToAnalyze,
  };
}

/**
 * Generates an XML sitemap listing core anchors and every analyzed model page.
 * @param {string} rawSiteUrl
 * @param {Array<{ id: string; last_synced?: string }>} models
 * @param {string} todayIso
 * @returns {string}
 */
export function buildSitemapXml(rawSiteUrl, models, todayIso = new Date().toISOString().slice(0, 10)) {
  const siteUrl = normalizeSiteUrl(rawSiteUrl);
  const coreEntries = [
    { loc: `${siteUrl}/`, lastmod: todayIso, changefreq: 'daily', priority: '1.0' },
    { loc: `${siteUrl}/#models`, lastmod: todayIso, changefreq: 'daily', priority: '0.9' },
    { loc: `${siteUrl}/#roi-calculator`, lastmod: todayIso, changefreq: 'weekly', priority: '0.8' },
    { loc: `${siteUrl}/#saas-stack`, lastmod: todayIso, changefreq: 'weekly', priority: '0.8' },
  ];

  const modelEntries = models.map((model) => ({
    loc: `${siteUrl}/?model=${encodeURIComponent(model.id)}`,
    lastmod: model.last_synced || todayIso,
    changefreq: 'weekly',
    priority: '0.7',
  }));

  const urlsXml = [...coreEntries, ...modelEntries]
    .map(
      (entry) => `  <url>
    <loc>${escapeXml(entry.loc)}</loc>
    <lastmod>${escapeXml(entry.lastmod)}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;
}

/**
 * Generates robots.txt pointing crawlers to the canonical sitemap.xml.
 * @param {string} rawSiteUrl
 * @returns {string}
 */
export function buildRobotsTxt(rawSiteUrl) {
  const siteUrl = normalizeSiteUrl(rawSiteUrl);
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}
