import { THEME1_TOPICS } from './theme1';
import { THEME2_TOPICS } from './theme2';
import { THEME3_TOPICS } from './theme3';
import { THEME4_TOPICS } from './theme4';
import type { TopicRevision } from '../types';

export const ALL_TOPICS: TopicRevision[] = [
  ...THEME1_TOPICS,
  ...THEME2_TOPICS,
  ...THEME3_TOPICS,
  ...THEME4_TOPICS,
];

export const TOPICS_BY_ID: Record<string, TopicRevision> = Object.fromEntries(
  ALL_TOPICS.map(t => [t.id, t])
);

export const TOPICS_BY_THEME = {
  'Theme 1': THEME1_TOPICS,
  'Theme 2': THEME2_TOPICS,
  'Theme 3': THEME3_TOPICS,
  'Theme 4': THEME4_TOPICS,
} as const;

export { THEME1_TOPICS, THEME2_TOPICS, THEME3_TOPICS, THEME4_TOPICS };
