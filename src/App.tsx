import { useEffect, useMemo, useState } from 'react';
import { EyeOff, List, Moon, Sun } from 'lucide-react';
import { ORDERED_READY_IDS, PROBLEM_ENTRY_MAP, TOPIC_MAP } from './data/catalog';
import { DS_GUIDE_MAP } from './data/ds';
import { GLOBAL_GUIDE_MAP } from './data/guides';
import { getProblemById } from './data/problems';
import { TOPIC_GUIDE_MAP } from './data/topics';
import { GuideDocument } from './components/GuideDocument';
import { PROBLEM_OUTLINE, ProblemDocument } from './components/ProblemDocument';
import { CatalogViewMode, DrawerTab, StudyDrawer } from './components/StudyDrawer';
import { DsGuideId, GlobalGuideId, OutlineItem, RouteTarget } from './types';

const PREFS_KEY = 'hot100_review_prefs_v1';

interface Prefs {
  darkMode: boolean;
  selfTestMode: boolean;
}

function loadPrefs(): Prefs {
  try {
    const raw = localStorage.getItem(PREFS_KEY);
    if (raw) return { darkMode: false, selfTestMode: false, ...JSON.parse(raw) };
  } catch {
    // ignore
  }
  return { darkMode: false, selfTestMode: false };
}

function parseHash(): RouteTarget {
  if (typeof window === 'undefined') return { kind: 'problem', id: 49 };
  const hash = window.location.hash.replace(/^#/, '');

  const pMatch = hash.match(/^p\/(\d+)$/i);
  if (pMatch) {
    const id = Number(pMatch[1]);
    if (getProblemById(id)) return { kind: 'problem', id };
  }

  const tMatch = hash.match(/^topic\/(\d+)$/i);
  if (tMatch) {
    const id = Number(tMatch[1]);
    if (TOPIC_GUIDE_MAP[id]) return { kind: 'topic', id };
  }

  const gMatch = hash.match(/^guide\/([a-z-]+)$/i);
  if (gMatch && gMatch[1] in GLOBAL_GUIDE_MAP) {
    return { kind: 'guide', id: gMatch[1] as GlobalGuideId };
  }

  const dMatch = hash.match(/^ds\/([a-z-]+)$/i);
  if (dMatch && dMatch[1] in DS_GUIDE_MAP) {
    return { kind: 'ds', id: dMatch[1] as DsGuideId };
  }

  return { kind: 'problem', id: 49 };
}

function toHash(route: RouteTarget): string {
  if (route.kind === 'problem') return `#p/${route.id}`;
  if (route.kind === 'topic') return `#topic/${route.id}`;
  if (route.kind === 'ds') return `#ds/${route.id}`;
  return `#guide/${route.id}`;
}

export function App() {
  const [route, setRoute] = useState<RouteTarget>(parseHash);
  const [prefs, setPrefs] = useState<Prefs>(loadPrefs);
  const [drawer, setDrawer] = useState<{
    open: boolean;
    tab: DrawerTab;
    mode: CatalogViewMode;
  }>({
    open: false,
    tab: 'catalog',
    mode: 'taxonomy',
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', prefs.darkMode);
    try {
      localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // ignore
    }
  }, [prefs]);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const currentProblem = route.kind === 'problem' ? getProblemById(route.id) : undefined;
  const currentGuide = useMemo(() => {
    if (route.kind === 'topic') return TOPIC_GUIDE_MAP[route.id];
    if (route.kind === 'guide') return GLOBAL_GUIDE_MAP[route.id];
    if (route.kind === 'ds') return DS_GUIDE_MAP[route.id];
    return undefined;
  }, [route]);

  const headerTitle = useMemo(() => {
    if (currentProblem) return `#${currentProblem.id} · ${currentProblem.title}`;
    if (route.kind === 'topic') {
      const t = TOPIC_MAP[route.id];
      return t ? `专题 ${t.num} · ${t.name}通用思维` : '专题通用思维';
    }
    if (currentGuide) return currentGuide.title;
    return 'LeetCode Hot 100';
  }, [currentProblem, currentGuide, route]);

  const outline: OutlineItem[] = useMemo(() => {
    if (currentProblem) return PROBLEM_OUTLINE;
    if (currentGuide) {
      return currentGuide.sections.map((s) => ({ id: s.id, num: s.num, title: s.title }));
    }
    return [];
  }, [currentProblem, currentGuide]);

  useEffect(() => {
    document.title = `${headerTitle} · Hot 100 快速复习`;
    const targetHash = toHash(route);
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [route, headerTitle]);

  const navigate = (target: RouteTarget) => {
    setRoute(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const { prevProblem, nextProblem } = useMemo(() => {
    if (route.kind !== 'problem') return {};
    const idx = ORDERED_READY_IDS.indexOf(route.id);
    if (idx === -1) return {};
    const prevId = ORDERED_READY_IDS[idx - 1];
    const nextId = ORDERED_READY_IDS[idx + 1];
    return {
      prevProblem: prevId ? { id: prevId, title: PROBLEM_ENTRY_MAP[prevId].title } : undefined,
      nextProblem: nextId ? { id: nextId, title: PROBLEM_ENTRY_MAP[nextId].title } : undefined,
    };
  }, [route]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Minimal Header: 目录 + 标题 | 自测 + 暗黑 */}
      <header className="no-print sticky top-0 z-30 bg-[var(--desk-bg)]/90 backdrop-blur-md border-b border-[var(--border-color)]">
        <div className="max-w-[780px] mx-auto px-5 sm:px-8 h-13 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawer({ open: true, tab: 'catalog', mode: 'taxonomy' })}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer shrink-0"
            >
              <List className="w-3.5 h-3.5" />
              <span>目录</span>
            </button>
            <span className="text-xs sm:text-sm font-semibold text-[var(--text-secondary)] truncate">
              {headerTitle}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setPrefs((p) => ({ ...p, selfTestMode: !p.selfTestMode }))}
              title="开启后单题页自动遮挡思路推导与 Java 代码，保留题面与 API 速查"
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
                prefs.selfTestMode
                  ? 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]'
                  : 'bg-[var(--slide-bg)] border-[var(--border-color)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <EyeOff className="w-3.5 h-3.5" />
              <span>自测</span>
            </button>

            <button
              type="button"
              onClick={() => setPrefs((p) => ({ ...p, darkMode: !p.darkMode }))}
              aria-label="切换浅色/暗黑模式"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
            >
              {prefs.darkMode ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              <span>{prefs.darkMode ? '浅色' : '暗黑'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Single-Column Document Flow */}
      <main className="flex-1">
        {currentProblem ? (
          <ProblemDocument
            problem={currentProblem}
            selfTestMode={prefs.selfTestMode}
            onNavigate={navigate}
            prevProblem={prevProblem}
            nextProblem={nextProblem}
          />
        ) : currentGuide ? (
          <GuideDocument guide={currentGuide} onNavigate={navigate} />
        ) : null}
      </main>

      {/* Slide-out Outline & Knowledge Tree Drawer */}
      <StudyDrawer
        open={drawer.open}
        onClose={() => setDrawer((d) => ({ ...d, open: false }))}
        outline={outline}
        route={route}
        onNavigate={navigate}
        initialTab={drawer.tab}
        initialMode={drawer.mode}
      />
    </div>
  );
}

export default App;
