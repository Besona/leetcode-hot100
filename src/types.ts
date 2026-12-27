export type Difficulty = '简单' | '中等' | '困难';

export type GlobalGuideId =
  | 'cross-topic'
  | 'coding-pitfalls'
  | 'boundary-rules'
  | 'init-sentinels'
  | 'recursion-design';

export type DsGuideId =
  | 'array-string'
  | 'map-set'
  | 'stack-queue'
  | 'heap'
  | 'linked-list'
  | 'tree-graph';

export type RouteTarget =
  | { kind: 'problem'; id: number }
  | { kind: 'topic'; id: number }
  | { kind: 'guide'; id: GlobalGuideId }
  | { kind: 'ds'; id: DsGuideId };

export type RichTextPart =
  | string
  | { term: string }
  | { strong: string }
  | { blue: string }
  | { red: string }
  | { code: string }
  | { problem: number; label?: string }
  | { topic: number; label?: string }
  | { guide: GlobalGuideId; label: string }
  | { ds: DsGuideId; label: string };

export interface TopicMeta {
  id: number;
  num: string;
  name: string;
  enName: string;
  count: number;
  repProblemId: number;
  oneLiner: string;
}

export interface ProblemEntry {
  id: number;
  title: string;
  slug: string;
  topicId: number;
  difficulty: Difficulty;
  tags: string[];
  ready: boolean;
}

export interface ApiMethodRow {
  method: string;
  structure: string;
  action: string;
  complexity?: string;
  tip: RichTextPart[];
}

export interface ContrastColumn {
  tag: string;
  title: string;
  accent: 'blue' | 'red';
  highlight: string;
  sub?: string;
  note: RichTextPart[];
}

export interface DerivationNote {
  label?: string;
  body: RichTextPart[];
  kind?: 'normal' | 'pitfall';
}

export interface ProblemHandout {
  id: number;
  topicId: number;
  title: string;
  enTitle: string;
  difficulty: Difficulty;
  timeComplexity: string;
  spaceComplexity: string;
  tags: string[];
  brief: {
    summary: RichTextPart[];
    example: {
      input: string;
      output: string;
      note?: string;
    };
    constraints: string[];
  };
  derivation: {
    steps: {
      label: string;
      title: string;
      sub: string;
      accent?: 'blue' | 'red';
    }[];
    notes: DerivationNote[];
    contrast?: {
      lead: RichTextPart[];
      columns: [ContrastColumn, ContrastColumn];
      rule: RichTextPart[];
    };
  };
  code: {
    approach: string;
    java: string;
    complexityNote: RichTextPart[];
  };
  dataStructures: {
    lead?: RichTextPart[];
    relatedDs?: DsGuideId;
    methods: ApiMethodRow[];
  };
}

export interface GuideTableCell {
  text?: string;
  rich?: RichTextPart[];
  code?: boolean;
  bold?: boolean;
  accent?: 'blue' | 'red' | 'muted';
  nowrap?: boolean;
}

export interface GuideTableBlock {
  heading?: string;
  lead?: RichTextPart[];
  headers: string[];
  rows: {
    cells: GuideTableCell[];
    highlight?: boolean;
  }[];
  note?: RichTextPart[];
}

export interface GuideRowItem {
  label: string;
  title: string;
  codeBadge?: string;
  notes: RichTextPart[][];
  warning?: RichTextPart[];
}

export type GuideSectionBlock =
  | {
      type: 'formula';
      parts: { text: string; sub: string; accent?: 'blue' | 'red' }[];
      bullets: RichTextPart[][];
    }
  | {
      type: 'items';
      lead?: RichTextPart[];
      items: GuideRowItem[];
      callout?: { kind: 'info' | 'warning'; text: RichTextPart[] };
    }
  | {
      type: 'contrast';
      lead: RichTextPart[];
      columns: [ContrastColumn, ContrastColumn];
      rule: RichTextPart[];
    }
  | {
      type: 'table';
      table: GuideTableBlock;
    }
  | {
      type: 'code';
      lead?: RichTextPart[];
      title: string;
      java: string;
      note?: RichTextPart[];
    }
  | {
      type: 'checklist';
      lead?: RichTextPart[];
      heading?: string;
      rules: RichTextPart[][];
      takeaway?: RichTextPart[];
    };

export interface GuideSection {
  id: string;
  num: string;
  title: string;
  block: GuideSectionBlock;
}

export interface GuideDocumentData {
  key: string;
  badge: string;
  title: string;
  subtitle: string;
  intro: RichTextPart[];
  agenda: string[];
  sections: GuideSection[];
  topicId?: number;
  repProblemId?: number;
  dsId?: DsGuideId;
}

export interface OutlineItem {
  id: string;
  num: string;
  title: string;
}
