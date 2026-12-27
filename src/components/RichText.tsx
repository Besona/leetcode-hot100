import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { HelpCircle, X } from 'lucide-react';
import { PROBLEM_ENTRY_MAP, TOPIC_MAP } from '../data/catalog';
import { GLOSSARY } from '../data/glossary';
import { RichTextPart, RouteTarget } from '../types';

const InlineBacktickText: React.FC<{ text: string }> = ({ text }) => {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <>
      {parts.map((seg, i) =>
        seg.startsWith('`') && seg.endsWith('`') && seg.length > 2 ? (
          <code
            key={i}
            className="font-mono-code text-[0.9em] px-1 py-0.2 mx-0.5 rounded bg-[var(--slide-subtle)] border border-[var(--border-color)] text-[var(--text-primary)]"
          >
            {seg.slice(1, -1)}
          </code>
        ) : (
          <React.Fragment key={i}>{seg}</React.Fragment>
        )
      )}
    </>
  );
};

const TermChip: React.FC<{ termKey: string }> = ({ termKey }) => {
  const def = GLOSSARY[termKey];
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number; ready: boolean }>({
    top: 0,
    left: 0,
    ready: false,
  });

  const triggerRef = useRef<HTMLButtonElement>(null);
  const popRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<number | null>(null);

  const updatePosition = () => {
    if (!triggerRef.current || !popRef.current) return;
    const tRect = triggerRef.current.getBoundingClientRect();
    const pRect = popRef.current.getBoundingClientRect();
    const margin = 12;

    let top = tRect.top - pRect.height - 10;
    if (top < 62) {
      top = tRect.bottom + 10;
    }
    if (top + pRect.height > window.innerHeight - margin) {
      top = Math.max(margin, window.innerHeight - pRect.height - margin);
    }

    let left = tRect.left + tRect.width / 2 - pRect.width / 2;
    if (left < margin) left = margin;
    if (left + pRect.width > window.innerWidth - margin) {
      left = Math.max(margin, window.innerWidth - pRect.width - margin);
    }

    setCoords({ top, left, ready: true });
  };

  useLayoutEffect(() => {
    if (!open) {
      setCoords((c) => (c.ready ? { ...c, ready: false } : c));
      return;
    }
    updatePosition();
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      const target = e.target as Node;
      if (
        triggerRef.current &&
        !triggerRef.current.contains(target) &&
        popRef.current &&
        !popRef.current.contains(target)
      ) {
        setOpen(false);
        setPinned(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setPinned(false);
      }
    };
    const onViewportChange = () => updatePosition();

    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onViewportChange, true);
    window.addEventListener('resize', onViewportChange);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onViewportChange, true);
      window.removeEventListener('resize', onViewportChange);
    };
  }, [open]);

  if (!def) return <span>{termKey}</span>;

  const cancelClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const scheduleClose = () => {
    if (pinned) return;
    cancelClose();
    closeTimerRef.current = window.setTimeout(() => setOpen(false), 150);
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onMouseEnter={() => {
          cancelClose();
          setOpen(true);
        }}
        onMouseLeave={scheduleClose}
        onClick={(e) => {
          e.stopPropagation();
          if (pinned) {
            setPinned(false);
            setOpen(false);
          } else {
            setPinned(true);
            setOpen(true);
          }
        }}
        className="inline-flex items-center font-medium text-[var(--accent-blue)] border-b border-dashed border-[var(--accent-blue)] hover:bg-[var(--accent-blue-soft)] px-0.5 rounded-t-xs transition-colors cursor-pointer leading-snug"
      >
        {def.term}
      </button>

      {open &&
        createPortal(
          <div
            ref={popRef}
            role="dialog"
            aria-label={`速查说明：${def.term}`}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            style={{
              position: 'fixed',
              top: coords.top,
              left: coords.left,
              zIndex: 9999,
              opacity: coords.ready ? 1 : 0,
            }}
            className="term-popover w-[310px] sm:w-[348px] max-w-[92vw] rounded-xl p-4 text-left whitespace-normal font-normal transition-opacity duration-100"
          >
            <div className="flex items-start justify-between gap-2 pb-2 mb-2 border-b border-[var(--border-color)]">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="inline-flex items-center gap-1 text-sm font-bold text-[var(--accent-blue)]">
                    <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                    {def.term}
                  </span>
                  <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--slide-subtle)] text-[var(--text-muted)]">
                    {def.category}
                  </span>
                </div>
                <div className="text-[11px] font-mono-code text-[var(--text-muted)] mt-0.5 break-all">
                  {def.sub}
                </div>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setPinned(false);
                  setOpen(false);
                }}
                aria-label="关闭"
                className="text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer p-0.5 shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2 text-xs leading-relaxed">
              <div className="text-[var(--text-primary)] font-medium">
                <InlineBacktickText text={def.oneLiner} />
              </div>
              <div className="text-[var(--text-secondary)] bg-[var(--slide-subtle)] rounded-lg px-2.5 py-2">
                <span className="font-semibold text-[var(--text-primary)] mr-1">注意：</span>
                <InlineBacktickText text={def.tip} />
              </div>
              <div className="flex flex-wrap gap-1.5 pt-0.5">
                {def.examples.map((ex, idx) => (
                  <span
                    key={idx}
                    className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-[var(--accent-blue-soft)] text-[var(--accent-blue)] break-all"
                  >
                    {ex}
                  </span>
                ))}
              </div>
              <div className="text-[10px] text-[var(--text-muted)] pt-1 border-t border-[var(--border-color)]">
                关联：{def.ref}
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

interface RichTextProps {
  parts: RichTextPart[];
  onNavigate?: (target: RouteTarget) => void;
}

const PlainTextWithProblemLinks: React.FC<{
  text: string;
  onNavigate?: (target: RouteTarget) => void;
}> = ({ text, onNavigate }) => {
  if (!onNavigate || !text.includes('#')) return <>{text}</>;
  const segments = text.split(/(#\d{1,4})(?!\d)/g);
  return (
    <>
      {segments.map((seg, idx) => {
        const m = seg.match(/^#(\d{1,4})$/);
        if (m) {
          const num = Number(m[1]);
          const entry = PROBLEM_ENTRY_MAP[num];
          if (entry?.ready) {
            return (
              <button
                key={idx}
                type="button"
                title={`跳转到 #${entry.id} ${entry.title}`}
                onClick={() => onNavigate({ kind: 'problem', id: num })}
                className="inline font-semibold text-[var(--accent-blue)] hover:underline cursor-pointer"
              >
                {seg}
              </button>
            );
          }
        }
        return <React.Fragment key={idx}>{seg}</React.Fragment>;
      })}
    </>
  );
};

export const RichText: React.FC<RichTextProps> = ({ parts, onNavigate }) => (
  <>
    {parts.map((part, i) => {
      if (typeof part === 'string') {
        return <PlainTextWithProblemLinks key={i} text={part} onNavigate={onNavigate} />;
      }
      if ('term' in part) return <TermChip key={i} termKey={part.term} />;
      if ('strong' in part)
        return (
          <strong key={i} className="font-semibold text-[var(--text-primary)]">
            {part.strong}
          </strong>
        );
      if ('blue' in part)
        return (
          <span key={i} className="font-semibold text-[var(--accent-blue)]">
            {part.blue}
          </span>
        );
      if ('red' in part)
        return (
          <span key={i} className="font-semibold text-[var(--accent-red)]">
            {part.red}
          </span>
        );
      if ('code' in part)
        return (
          <code
            key={i}
            className="font-mono-code text-[0.86em] px-1.5 py-0.5 mx-0.5 rounded bg-[var(--slide-subtle)] border border-[var(--border-color)] text-[var(--text-primary)]"
          >
            {part.code}
          </code>
        );
      if ('problem' in part) {
        const entry = PROBLEM_ENTRY_MAP[part.problem];
        const label = part.label || (entry ? `#${entry.id} ${entry.title}` : `#${part.problem}`);
        if (entry?.ready && onNavigate) {
          return (
            <button
              key={i}
              type="button"
              onClick={() => onNavigate({ kind: 'problem', id: part.problem })}
              className="inline-flex items-center font-semibold text-[var(--accent-blue)] hover:underline cursor-pointer mx-0.5"
            >
              {label}
            </button>
          );
        }
        return (
          <span key={i} className="font-medium text-[var(--text-primary)] mx-0.5">
            {label}
          </span>
        );
      }
      if ('topic' in part) {
        const topic = TOPIC_MAP[part.topic];
        const label = part.label || (topic ? `专题 ${topic.num} · ${topic.name}` : `专题 ${part.topic}`);
        if (onNavigate) {
          return (
            <button
              key={i}
              type="button"
              onClick={() => onNavigate({ kind: 'topic', id: part.topic })}
              className="inline-flex items-center font-semibold text-[var(--accent-blue)] hover:underline cursor-pointer mx-0.5"
            >
              {label}
            </button>
          );
        }
        return <span key={i}>{label}</span>;
      }
      if ('guide' in part) {
        if (onNavigate) {
          return (
            <button
              key={i}
              type="button"
              onClick={() => onNavigate({ kind: 'guide', id: part.guide })}
              className="inline-flex items-center font-semibold text-[var(--accent-blue)] hover:underline cursor-pointer mx-0.5"
            >
              {part.label}
            </button>
          );
        }
        return <span key={i}>{part.label}</span>;
      }
      if ('ds' in part) {
        if (onNavigate) {
          return (
            <button
              key={i}
              type="button"
              onClick={() => onNavigate({ kind: 'ds', id: part.ds })}
              className="inline-flex items-center font-semibold text-[var(--accent-blue)] hover:underline cursor-pointer mx-0.5"
            >
              {part.label}
            </button>
          );
        }
        return <span key={i}>{part.label}</span>;
      }
      return null;
    })}
  </>
);
