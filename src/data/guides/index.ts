import { GlobalGuideId, GuideDocumentData } from '../../types';
import { BOUNDARY_RULES_GUIDE } from './boundaryRulesGuide';
import { CODING_PITFALLS_GUIDE } from './codingPitfallsGuide';
import { CROSS_TOPIC_GUIDE } from './crossTopicGuide';
import { INIT_SENTINELS_GUIDE } from './initSentinelsGuide';
import { RECURSION_DESIGN_GUIDE } from './recursionDesignGuide';

export const ALL_GLOBAL_GUIDES: GuideDocumentData[] = [
  CROSS_TOPIC_GUIDE,
  CODING_PITFALLS_GUIDE,
  BOUNDARY_RULES_GUIDE,
  INIT_SENTINELS_GUIDE,
  RECURSION_DESIGN_GUIDE,
];

export const GLOBAL_GUIDE_MAP: Record<GlobalGuideId, GuideDocumentData> = {
  'cross-topic': CROSS_TOPIC_GUIDE,
  'coding-pitfalls': CODING_PITFALLS_GUIDE,
  'boundary-rules': BOUNDARY_RULES_GUIDE,
  'init-sentinels': INIT_SENTINELS_GUIDE,
  'recursion-design': RECURSION_DESIGN_GUIDE,
};
