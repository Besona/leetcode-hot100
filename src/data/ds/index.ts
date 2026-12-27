import { DsGuideId, GuideDocumentData } from '../../types';
import { DS_PART_1 } from './dsPart1';
import { DS_PART_2 } from './dsPart2';

export const ALL_DS_GUIDES: GuideDocumentData[] = [...DS_PART_1, ...DS_PART_2];

export const DS_GUIDE_MAP: Record<DsGuideId, GuideDocumentData> = Object.fromEntries(
  ALL_DS_GUIDES.map((g) => [g.dsId!, g])
) as Record<DsGuideId, GuideDocumentData>;
