import type { AIModel, SortOption, TaskFilter } from '../types/models';

const AUDIO_PIPELINE_TAGS = new Set([
  'automatic-speech-recognition',
  'text-to-speech',
  'audio-to-audio',
  'audio-classification',
  'text-to-audio',
  'audio',
]);

export function matchesTaskFilter(model: AIModel, filter: TaskFilter): boolean {
  if (filter === 'all') {
    return true;
  }
  const tag = (model.pipeline_tag || '').toLowerCase();
  if (filter === 'audio') {
    return AUDIO_PIPELINE_TAGS.has(tag) || tag.includes('audio') || tag.includes('speech');
  }
  return tag === filter;
}

export function getReadableTaskLabel(pipelineTag: string): string {
  const tag = (pipelineTag || '').toLowerCase();
  if (tag === 'automatic-speech-recognition') {
    return 'audio · speech-to-text';
  }
  return tag || 'general';
}

export function filterAndSortModels(
  models: AIModel[],
  query: string,
  taskFilter: TaskFilter,
  sortBy: SortOption
): AIModel[] {
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = models.filter((model) => {
    if (!matchesTaskFilter(model, taskFilter)) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    const isAudioQuery = normalizedQuery === 'audio';
    if (isAudioQuery && matchesTaskFilter(model, 'audio')) {
      return true;
    }

    const searchable = [
      model.id,
      model.name,
      model.author,
      model.pipeline_tag,
      getReadableTaskLabel(model.pipeline_tag),
      model.headline,
      model.summary,
    ]
      .join(' ')
      .toLowerCase();

    return searchable.includes(normalizedQuery);
  });

  return [...filtered].sort((a, b) => {
    if (sortBy === 'downloads') {
      return b.downloads - a.downloads;
    }
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    }
    return b.likes - a.likes;
  });
}

export const TASK_FILTER_OPTIONS: Array<{ value: TaskFilter; label: string }> = [
  { value: 'all', label: 'All Tasks' },
  { value: 'text-generation', label: 'text-generation' },
  { value: 'image-to-text', label: 'image-to-text' },
  { value: 'audio', label: 'audio' },
  { value: 'text-to-image', label: 'text-to-image' },
];
