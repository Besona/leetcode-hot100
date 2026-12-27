import { GuideDocumentData } from '../../types';
import { TOPICS_PART_1 } from './topicsPart1';
import { TOPICS_PART_2 } from './topicsPart2';
import { TOPICS_PART_3 } from './topicsPart3';

export const ALL_TOPIC_GUIDES: GuideDocumentData[] = [
  ...TOPICS_PART_1,
  ...TOPICS_PART_2,
  ...TOPICS_PART_3,
];

export const TOPIC_GUIDE_MAP: Record<number, GuideDocumentData> = Object.fromEntries(
  ALL_TOPIC_GUIDES.map((g) => [g.topicId!, g])
);
