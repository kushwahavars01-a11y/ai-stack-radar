export interface AIModel {
  id: string;
  author: string;
  name: string;
  pipeline_tag: string;
  likes: number;
  downloads: number;
  url: string;
  last_synced: string;
  headline: string;
  summary: string;
  best_use_cases: string[];
  pros: string[];
  limitations: string[];
  faq_q: string;
  faq_a: string;
}

export type TaskFilter = 'all' | 'text-generation' | 'image-to-text' | 'audio' | 'text-to-image';

export type SortOption = 'likes' | 'downloads' | 'name';

export interface SaaSRecommendation {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  bestFor: string;
  typicalSavings: string;
  affiliateUrl: string;
}
