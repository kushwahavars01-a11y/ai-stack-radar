import type { SaaSRecommendation } from '../types/models';

export const SAAS_STACK: SaaSRecommendation[] = [
  {
    id: 'reclaim-ai',
    name: 'Reclaim.AI',
    category: 'Scheduling & Focus Time',
    tagline: 'Defend deep-work engineering blocks automatically across Google and Outlook calendars.',
    description:
      'Rebalances recurring 1:1s, habits, and project deadlines around urgent meetings so technical teams protect uninterrupted coding hours every week.',
    bestFor: 'Product & engineering squads managing heavy meeting loads',
    typicalSavings: 'Up to 7.6 hrs/week per employee',
    affiliateUrl: 'https://ai-stack-radar.example/go/reclaim-ai?ref=stack-radar',
  },
  {
    id: 'meetgeek',
    name: 'MeetGeek',
    category: 'Meeting Intelligence',
    tagline: 'Automated recording, structured recaps, and searchable action items for every call.',
    description:
      'Joins Zoom, Google Meet, and Teams sessions to extract key decisions, owner assignments, and topic chapters—pushing summaries straight into Slack or Notion.',
    bestFor: 'Founders, client delivery leads, and remote sales teams',
    typicalSavings: 'Eliminates 4+ hrs/week of manual note-taking',
    affiliateUrl: 'https://ai-stack-radar.example/go/meetgeek?ref=stack-radar',
  },
  {
    id: 'castmagic',
    name: 'Castmagic',
    category: 'Audio & Content Ops',
    tagline: 'Turn raw podcasts, webinars, and voice memos into ship-ready marketing assets.',
    description:
      'Converts single long-form recordings into timestamps, newsletter drafts, LinkedIn threads, and show notes using repeatable workspace prompt templates.',
    bestFor: 'B2B founders, media teams, and podcast-led growth functions',
    typicalSavings: 'Cuts post-production copywriting time by 70%',
    affiliateUrl: 'https://ai-stack-radar.example/go/castmagic?ref=stack-radar',
  },
  {
    id: 'gamma',
    name: 'Gamma',
    category: 'Presentations & Memos',
    tagline: 'Generate polished investor decks, client proposals, and product briefs in minutes.',
    description:
      'Transforms rough bullet outlines into responsive, brand-consistent slide decks and web memos without manual spacing or template wrestling.',
    bestFor: 'Executives, consultants, and early-stage fundraising teams',
    typicalSavings: 'Ships client-ready decks 5x faster than slides',
    affiliateUrl: 'https://ai-stack-radar.example/go/gamma?ref=stack-radar',
  },
];
