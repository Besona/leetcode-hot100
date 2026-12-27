import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  ChevronDown,
  ChevronRight,
  Compass,
  Database,
  ExternalLink,
  GitBranch,
  Scale,
  Search,
  Shield,
  Sparkles,
  X,
} from 'lucide-react';
import { getLeetCodeUrl, PROBLEM_ENTRY_MAP, PROBLEMS_CATALOG, TOPICS } from '../data/catalog';
import { ALL_DS_GUIDES } from '../data/ds';
import { GlobalGuideId, OutlineItem, ProblemEntry, RouteTarget } from '../types';

export type DrawerTab = 'outline' | 'catalog';
export type CatalogViewMode = 'taxonomy' | 'all100';

const GLOBAL_ITEMS: {
  id: GlobalGuideId;
  title: string;
  sub: string;
  icon: React.ReactNode;
}[] = [
  {
    id: 'cross-topic',
    title: '跨专题通用思维',
    sub: '优化方向 · 约束反推 · 跨专题迁移',
    icon: <Compass className="w-3.5 h-3.5 text-[var(--accent-blue)] shrink-0" />,
  },
  {
    id: 'coding-pitfalls',
    title: 'Java 写代码避坑手册',
    sub: '包装类 == · 比较器溢出 · 深拷贝 · 容器坑',
    icon: <AlertTriangle className="w-3.5 h-3.5 text-[var(--accent-red)] shrink-0" />,
  },
  {
    id: 'boundary-rules',
    title: '边界条件与 <= 等号专项',
    sub: '< vs <= · > vs >= · 循环上界与 ±1',
    icon: <Scale className="w-3.5 h-3.5 text-[var(--accent-amber)] shrink-0" />,
  },
  {
    id: 'init-sentinels',
    title: '初始化与哨兵值技巧',
    sub: 'dummy · 双哨兵 · amount+1 · (0,1)',
    icon: <Shield className="w-3.5 h-3.5 text-[var(--accent-emerald)] shrink-0" />,
  },
  {
    id: 'recursion-design',
    title: '递归与回溯通用设计',
    sub: '返回值定义 · 何时撤销状态 · 三类 DFS',
    icon: <GitBranch className="w-3.5 h-3.5 text-[var(--accent-blue)] shrink-0" />,
  },
];

interface StudyDrawerProps {
  open: boolean;
  onClose: () => void;
  outline: OutlineItem[];
  route: RouteTarget;
  onNavigate: (target: RouteTarget) => void;
  initialTab?: DrawerTab;
  initialMode?: CatalogViewMode;
}

export const StudyDrawer: React.FC<StudyDrawerProps> = ({
  open,
  onClose,
  outline,
  route,
  onNavigate,
  initialTab = 'outline',
  initialMode = 'taxonomy',
}) => {
  const [tab, setTab] = useState<DrawerTab>(initialTab);
  const [mode, setMode] = useState<CatalogViewMode>(initialMode);
  const [dsExpanded, setDsExpanded] = useState<boolean>(false);
  const [expandedTopics, setExpandedTopics] = useState<Record<number, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [onlyReady, setOnlyReady] = useState(false);

  const problemsByTopic = useMemo(() => {
    const map: Record<number, ProblemEntry[]> = {};
    for (const t of TOPICS) map[t.id] = [];
    for (const p of PROBLEMS_CATALOG) {
      map[p.topicId]?.push(p);
    }
    return map;
  }, []);

  const activeTopicId = useMemo(() => {
    if (route.kind === 'topic') return route.id;
    if (route.kind === 'problem') return PROBLEM_ENTRY_MAP[route.id]?.topicId ?? 1;
    return 0;
  }, [route]);

  useEffect(() => {
    if (!open) return;
    setTab(initialTab);
    setMode(initialMode);
    setDsExpanded(route.kind === 'ds');
    if (activeTopicId > 0) {
      setExpandedTopics({ [activeTopicId]: true });
    } else {
      setExpandedTopics({});
    }
  }, [open, initialTab, initialMode, activeTopicId, route.kind]);

  const totalReady = useMemo(
    () => PROBLEMS_CATALOG.filter((p) => p.ready).length,
    []
  );

  const filteredProblems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROBLEMS_CATALOG.filter((p) => {
      if (onlyReady && !p.ready) return false;
      if (!q) return true;
      return (
        String(p.id).includes(q) ||
        p.title.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, onlyReady]);

  if (!open) return null;

  const jumpToSection = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const go = (target: RouteTarget) => {
    onNavigate(target);
    onClose();
  };

  const renderProblemRow = (p: ProblemEntry) => {
    const isCurrent = route.kind === 'problem' && route.id === p.id;

    if (p.ready) {
      return (
        <button
          key={p.id}
          type="button"
          onClick={() => go({ kind: 'problem', id: p.id })}
          className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
            isCurrent
              ? 'bg-[var(--accent-blue-soft)] text-[var(--accent-blue)] font-semibold border border-[var(--accent-blue-border)]'
              : 'text-[var(--text-primary)] hover:bg-[var(--slide-subtle)] font-medium'
          }`}
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="font-mono-code text-[11px] opacity-75 shrink-0 w-7">#{p.id}</span>
            <span className="truncate">{p.title}</span>
          </div>
          <span
            className={`text-[10px] shrink-0 ${
              isCurrent ? 'text-[var(--accent-blue)]' : 'text-[var(--accent-emerald)]'
            }`}
          >
            {isCurrent ? '正在看' : '已整理'}
          </span>
        </button>
      );
    }

    return (
      <div
        key={p.id}
        className="px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 text-[var(--text-muted)] hover:bg-[var(--slide-subtle)]"
      >
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono-code text-[11px] opacity-70 shrink-0 w-7">#{p.id}</span>
          <span className="truncate">{p.title}</span>
        </div>
        <a
          href={getLeetCodeUrl(p.slug)}
          target="_blank"
          rel="noreferrer"
          title="前往力扣原题"
          className="text-[var(--text-muted)] hover:text-[var(--accent-blue)] shrink-0"
        >
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    );
  };

  return (
    <div className="no-print fixed inset-0 z-50 flex">
      <div className="fixed inset-0 bg-black/45" onClick={onClose} />

      <aside className="relative z-10 w-[332px] max-w-[90vw] h-full bg-[var(--slide-bg)] border-r border-[var(--border-color)] flex flex-col">
        {/* Top Drawer Header */}
        <div className="p-3.5 border-b border-[var(--border-color)] space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="inline-flex rounded-lg bg-[var(--slide-subtle)] p-0.5 border border-[var(--border-color)] text-xs">
              <button
                type="button"
                onClick={() => setTab('outline')}
                className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                  tab === 'outline'
                    ? 'bg-[var(--slide-bg)] text-[var(--accent-blue)] shadow-xs'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                本页大纲
              </button>
              <button
                type="button"
                onClick={() => setTab('catalog')}
                className={`px-3 py-1 rounded-md font-semibold cursor-pointer ${
                  tab === 'catalog'
                    ? 'bg-[var(--slide-bg)] text-[var(--accent-blue)] shadow-xs'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                体系与题库
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="关闭目录"
              className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {tab === 'catalog' && (
            <div className="grid grid-cols-2 rounded-lg bg-[var(--slide-subtle)] p-0.5 border border-[var(--border-color)] text-[11px]">
              <button
                type="button"
                onClick={() => setMode('taxonomy')}
                className={`py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                  mode === 'taxonomy'
                    ? 'bg-[var(--slide-bg)] text-[var(--accent-blue)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                }`}
              >
                体系总览
              </button>
              <button
                type="button"
                onClick={() => setMode('all100')}
                className={`py-1 rounded-md font-semibold transition-colors cursor-pointer ${
                  mode === 'all100'
                    ? 'bg-[var(--slide-bg)] text-[var(--text-primary)] shadow-xs'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                }`}
              >
                100 题速搜
              </button>
            </div>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-3 space-y-2">
          {/* Tab 1: Current Page Outline */}
          {tab === 'outline' && (
            <div className="space-y-1">
              {outline.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => jumpToSection(sec.id)}
                  className="w-full text-left px-3 py-2 rounded-lg text-xs text-[var(--text-secondary)] hover:bg-[var(--slide-subtle)] hover:text-[var(--text-primary)] cursor-pointer flex items-baseline gap-2.5"
                >
                  <span className="font-mono-code text-[11px] font-bold text-[var(--accent-blue)] shrink-0">
                    {sec.num}
                  </span>
                  <span className="truncate">{sec.title}</span>
                </button>
              ))}
            </div>
          )}

          {/* Tab 2A: 3-tier knowledge tree */}
          {tab === 'catalog' && mode === 'taxonomy' && (
            <div className="space-y-4">
              {/* Block 1: 5 Global Universal Guides */}
              <div className="space-y-1">
                <div className="px-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  全题目通用专题（5 篇）
                </div>
                {GLOBAL_ITEMS.map((item) => {
                  const isActive = route.kind === 'guide' && route.id === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => go({ kind: 'guide', id: item.id })}
                      className={`w-full text-left px-3 py-2 rounded-xl border text-xs flex items-center gap-2.5 cursor-pointer transition-colors ${
                        isActive
                          ? 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)] font-bold'
                          : 'bg-[var(--slide-subtle)]/45 border-[var(--border-color)] text-[var(--text-primary)] hover:border-[var(--accent-blue-border)] font-semibold'
                      }`}
                    >
                      {item.icon}
                      <div className="min-w-0">
                        <div className="truncate">{item.title}</div>
                        <div className="text-[10px] font-normal text-[var(--text-muted)] truncate">
                          {item.sub}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Block 2: 6 Standalone Data Structure Guides (Collapsible) */}
              <div className="space-y-1">
                <div className="px-1 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  Java 数据结构常用方法（分篇速查）
                </div>

                <div
                  className={`rounded-xl border transition-colors ${
                    route.kind === 'ds'
                      ? 'border-[var(--accent-blue-border)] bg-[var(--slide-subtle)]/35'
                      : 'border-[var(--border-color)] bg-[var(--slide-bg)]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setDsExpanded((v) => !v)}
                    className="w-full text-left px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {dsExpanded ? (
                        <ChevronDown className="w-3.5 h-3.5 text-[var(--accent-blue)] shrink-0" />
                      ) : (
                        <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                      )}
                      <Database className="w-3.5 h-3.5 text-[var(--accent-blue)] shrink-0" />
                      <span className="text-xs font-bold text-[var(--text-primary)] truncate">
                        按数据结构分篇查阅
                      </span>
                    </div>
                    <span className="font-mono-code text-[10px] text-[var(--text-muted)] shrink-0">
                      6 篇
                    </span>
                  </button>

                  {dsExpanded && (
                    <div className="px-2 pb-2 pt-1.5 space-y-1 border-t border-[var(--border-color)]">
                      {ALL_DS_GUIDES.map((ds, idx) => {
                        const isActive = route.kind === 'ds' && route.id === ds.dsId;
                        return (
                          <button
                            key={ds.key}
                            type="button"
                            onClick={() => go({ kind: 'ds', id: ds.dsId! })}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                              isActive
                                ? 'bg-[var(--accent-blue-soft)] text-[var(--accent-blue)] font-semibold border border-[var(--accent-blue-border)]'
                                : 'text-[var(--text-primary)] hover:bg-[var(--slide-subtle)] font-medium'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <BookOpen className="w-3 h-3 opacity-70 shrink-0" />
                              <span className="truncate">
                                {String(idx + 1).padStart(2, '0')} · {ds.title.replace('常用方法', '').replace('常用结构与操作原语', '').replace('常用建构写法', '')}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Block 3: 17 Algorithm Topics */}
              <div className="space-y-1.5">
                <div className="px-1 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                  <span>17 大算法专题（导读 + 题库）</span>
                  <span className="font-mono-code">
                    {totalReady} / {PROBLEMS_CATALOG.length}
                  </span>
                </div>

                {TOPICS.map((topic) => {
                  const isExpanded = !!expandedTopics[topic.id];
                  const items = problemsByTopic[topic.id] || [];
                  const readyCount = items.filter((p) => p.ready).length;
                  const isActiveTopic =
                    (route.kind === 'topic' && route.id === topic.id) ||
                    (route.kind === 'problem' && PROBLEM_ENTRY_MAP[route.id]?.topicId === topic.id);

                  return (
                    <div
                      key={topic.id}
                      className={`rounded-xl border transition-colors ${
                        isActiveTopic
                          ? 'border-[var(--accent-blue-border)] bg-[var(--slide-subtle)]/35'
                          : 'border-[var(--border-color)] bg-[var(--slide-bg)]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedTopics((prev) => ({ ...prev, [topic.id]: !prev[topic.id] }))
                        }
                        className="w-full text-left px-3 py-2.5 flex items-center justify-between gap-2 cursor-pointer"
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          {isExpanded ? (
                            <ChevronDown className="w-3.5 h-3.5 text-[var(--accent-blue)] shrink-0" />
                          ) : (
                            <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                          )}
                          <div className="min-w-0">
                            <div
                              className={`text-xs font-bold truncate ${
                                isActiveTopic
                                  ? 'text-[var(--accent-blue)]'
                                  : 'text-[var(--text-primary)]'
                              }`}
                            >
                              {topic.num} · {topic.name}
                            </div>
                            <div className="text-[10px] text-[var(--text-muted)] truncate">
                              {topic.enName}
                            </div>
                          </div>
                        </div>
                        <span className="font-mono-code text-[10px] text-[var(--text-muted)] shrink-0">
                          {readyCount}/{items.length}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="px-2 pb-2.5 pt-1.5 space-y-1 border-t border-[var(--border-color)]">
                          <button
                            type="button"
                            onClick={() => go({ kind: 'topic', id: topic.id })}
                            className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                              route.kind === 'topic' && route.id === topic.id
                                ? 'bg-[var(--accent-blue-soft)] text-[var(--accent-blue)] font-bold border border-[var(--accent-blue-border)]'
                                : 'bg-[var(--slide-subtle)]/70 text-[var(--accent-blue)] hover:bg-[var(--accent-blue-soft)] font-semibold'
                            }`}
                          >
                            <span className="inline-flex items-center gap-1.5 truncate">
                              <Sparkles className="w-3 h-3 shrink-0" />
                              <span className="truncate">专题通用思维导读</span>
                            </span>
                            <span className="text-[10px] shrink-0">导读</span>
                          </button>

                          {items.map((p) => renderProblemRow(p))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Tab 2B: Searchable 100-problem list */}
          {tab === 'catalog' && mode === 'all100' && (
            <div className="space-y-2.5">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜题号 / 题名 / 标签（如 239 或 栈）"
                  className="w-full pl-8 pr-3 py-1.5 rounded-lg border border-[var(--border-color)] bg-[var(--slide-subtle)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent-blue)]"
                />
              </div>

              <div className="flex items-center justify-between px-0.5 text-[11px]">
                <span className="text-[var(--text-muted)]">匹配 {filteredProblems.length} 题</span>
                {totalReady < PROBLEMS_CATALOG.length && (
                  <button
                    type="button"
                    onClick={() => setOnlyReady((v) => !v)}
                    className={`px-2 py-0.5 rounded-md border text-[11px] font-medium cursor-pointer transition-colors ${
                      onlyReady
                        ? 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]'
                        : 'border-[var(--border-color)] text-[var(--text-secondary)]'
                    }`}
                  >
                    只看已整理 ({totalReady})
                  </button>
                )}
              </div>

              <div className="space-y-0.5">
                {filteredProblems.map((p) => renderProblemRow(p))}
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
};
