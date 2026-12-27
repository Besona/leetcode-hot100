import React from 'react';
import { AlertCircle, ArrowRight, ChevronLeft, ChevronRight, Code2 } from 'lucide-react';
import { PROBLEM_ENTRY_MAP, TOPIC_MAP } from '../data/catalog';
import { ALL_DS_GUIDES } from '../data/ds';
import { ALL_GLOBAL_GUIDES } from '../data/guides';
import { GlobalGuideId, GuideDocumentData, GuideTableBlock, RouteTarget } from '../types';
import { JavaCodeBlock } from './JavaCodeBlock';
import { RichText } from './RichText';

interface GuideDocumentProps {
  guide: GuideDocumentData;
  onNavigate: (target: RouteTarget) => void;
}

const GuideDataTable: React.FC<{
  table: GuideTableBlock;
  onNavigate: (target: RouteTarget) => void;
}> = ({ table, onNavigate }) => (
  <div className="space-y-2">
    {table.heading && (
      <div className="text-xs font-bold text-[var(--text-muted)]">{table.heading}</div>
    )}
    {table.lead && (
      <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0 pb-0.5">
        <RichText parts={table.lead} onNavigate={onNavigate} />
      </p>
    )}
    <div className="overflow-x-auto rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)]">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="bg-[var(--slide-subtle)] border-b border-[var(--border-color)]">
            {table.headers.map((h, i) => (
              <th key={i} className="px-3 py-2.5 font-bold whitespace-nowrap">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--border-color)]">
          {table.rows.map((row, rIdx) => (
            <tr key={rIdx} className={row.highlight ? 'bg-[var(--accent-blue-soft)]/50' : ''}>
              {row.cells.map((cell, cIdx) => {
                const accentCls =
                  cell.accent === 'blue'
                    ? 'text-[var(--accent-blue)]'
                    : cell.accent === 'red'
                      ? 'text-[var(--accent-red)]'
                      : cell.accent === 'muted'
                        ? 'text-[var(--text-muted)]'
                        : 'text-[var(--text-secondary)]';
                return (
                  <td
                    key={cIdx}
                    className={`px-3 py-2.5 leading-relaxed ${cell.code ? 'font-mono-code' : ''} ${
                      cell.bold ? 'font-semibold text-[var(--text-primary)]' : ''
                    } ${accentCls} ${cell.nowrap ? 'whitespace-nowrap' : ''}`}
                  >
                    {cell.rich ? (
                      <RichText parts={cell.rich} onNavigate={onNavigate} />
                    ) : !cell.code && cell.text && cell.text.includes('#') ? (
                      <RichText parts={[cell.text]} onNavigate={onNavigate} />
                    ) : (
                      cell.text
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {table.note && (
      <p className="text-xs text-[var(--text-muted)] pt-0.5 leading-relaxed m-0">
        <RichText parts={table.note} onNavigate={onNavigate} />
      </p>
    )}
  </div>
);

export const GuideDocument: React.FC<GuideDocumentProps> = ({ guide, onNavigate }) => {
  const repEntry = guide.repProblemId ? PROBLEM_ENTRY_MAP[guide.repProblemId] : undefined;

  const prevTopic = guide.topicId && guide.topicId > 1 ? TOPIC_MAP[guide.topicId - 1] : undefined;
  const nextTopic = guide.topicId && guide.topicId < 17 ? TOPIC_MAP[guide.topicId + 1] : undefined;

  const dsIndex = guide.dsId ? ALL_DS_GUIDES.findIndex((d) => d.dsId === guide.dsId) : -1;
  const prevDs = dsIndex > 0 ? ALL_DS_GUIDES[dsIndex - 1] : undefined;
  const nextDs =
    dsIndex >= 0 && dsIndex < ALL_DS_GUIDES.length - 1 ? ALL_DS_GUIDES[dsIndex + 1] : undefined;

  const globalIndex =
    !guide.topicId && !guide.dsId ? ALL_GLOBAL_GUIDES.findIndex((g) => g.key === guide.key) : -1;
  const prevGlobal = globalIndex > 0 ? ALL_GLOBAL_GUIDES[globalIndex - 1] : undefined;
  const nextGlobal =
    globalIndex >= 0 && globalIndex < ALL_GLOBAL_GUIDES.length - 1
      ? ALL_GLOBAL_GUIDES[globalIndex + 1]
      : undefined;

  return (
    <article className="max-w-[780px] mx-auto px-5 sm:px-8 py-8 sm:py-11 space-y-10">
      {/* Header */}
      <header className="space-y-4 pb-6 border-b border-[var(--border-color)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono-code text-xs font-bold tracking-wide text-[var(--accent-blue)]">
            {guide.badge}
          </span>
          {repEntry && (
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'problem', id: repEntry.id })}
              className="no-print inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[var(--accent-blue-border)] bg-[var(--accent-blue-soft)] text-xs font-semibold text-[var(--accent-blue)] hover:opacity-90 transition-opacity cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>
                代表题：#{repEntry.id} {repEntry.title}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="space-y-1">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            {guide.title}
          </h1>
          <div className="text-xs sm:text-sm text-[var(--text-muted)]">{guide.subtitle}</div>
        </div>

        <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
          <RichText parts={guide.intro} onNavigate={onNavigate} />
        </p>

        <div className="rounded-xl bg-[var(--slide-subtle)] border border-[var(--border-color)] px-4 py-3.5 space-y-1.5">
          <div className="text-xs font-bold text-[var(--text-muted)] tracking-wide">本页内容</div>
          <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-primary)] m-0 pl-0 list-none">
            {guide.agenda.map((line, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="font-mono-code text-[11px] font-bold text-[var(--accent-blue)] mt-0.5">
                  {i + 1}.
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </header>

      {/* Sections */}
      {guide.sections.map((sec) => {
        const { block } = sec;

        return (
          <section key={sec.id} id={sec.id} className="scroll-mt-20 space-y-4">
            <h2 className="flex items-baseline gap-2.5 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
              <span className="font-mono-code text-xs font-bold text-[var(--accent-blue)]">
                {sec.num}
              </span>
              <span>{sec.title}</span>
            </h2>

            {block.type === 'formula' && (
              <div className="space-y-4">
                <div className="rounded-xl bg-[var(--slide-subtle)] border border-[var(--border-color)] p-3.5 sm:p-4 flex flex-wrap items-center justify-center gap-2">
                  {block.parts.map((part, idx) => (
                    <React.Fragment key={idx}>
                      <div
                        className={`px-3 py-2 rounded-lg border text-center min-w-[118px] flex-1 basis-[132px] ${
                          part.accent === 'blue'
                            ? 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]'
                            : part.accent === 'red'
                              ? 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]'
                              : 'bg-[var(--slide-bg)] border-[var(--border-color)] text-[var(--text-primary)]'
                        }`}
                      >
                        <div className="text-sm font-bold">{part.text}</div>
                        <div className="text-[11px] opacity-85 mt-0.5 leading-snug">{part.sub}</div>
                      </div>
                      {idx < block.parts.length - 1 && (
                        <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0 hidden sm:block" />
                      )}
                    </React.Fragment>
                  ))}
                </div>

                <ul className="space-y-2 text-sm text-[var(--text-secondary)] leading-relaxed pl-1">
                  {block.bullets.map((b, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)] mt-2 shrink-0" />
                      <span>
                        <RichText parts={b} onNavigate={onNavigate} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {block.type === 'items' && (
              <div className="space-y-3">
                {block.lead && (
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                    <RichText parts={block.lead} onNavigate={onNavigate} />
                  </p>
                )}

                <div className="divide-y divide-[var(--border-color)] rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)]">
                  {block.items.map((item, idx) => (
                    <div key={idx} className="p-4 space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[var(--slide-subtle)] text-[var(--text-secondary)]">
                            {item.label}
                          </span>
                          <span className="text-sm sm:text-[15px] font-bold text-[var(--text-primary)]">
                            {item.title}
                          </span>
                        </div>
                        {item.codeBadge && (
                          <span className="font-mono-code text-[11px] px-2 py-0.5 rounded bg-[var(--accent-blue-soft)] text-[var(--accent-blue)]">
                            {item.codeBadge}
                          </span>
                        )}
                      </div>

                      <ul className="space-y-1 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed pl-4 list-disc m-0">
                        {item.notes.map((n, i) => (
                          <li key={i}>
                            <RichText parts={n} onNavigate={onNavigate} />
                          </li>
                        ))}
                      </ul>

                      {item.warning && (
                        <div className="flex items-start gap-2 text-xs sm:text-sm text-[var(--accent-red)] bg-[var(--accent-red-soft)] border border-[var(--accent-red-border)] rounded-lg px-3 py-2">
                          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                          <span>
                            <RichText parts={item.warning} onNavigate={onNavigate} />
                          </span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {block.callout && (
                  <div
                    className={`rounded-lg px-3.5 py-2.5 text-xs sm:text-sm border flex items-start gap-2 ${
                      block.callout.kind === 'warning'
                        ? 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]'
                        : 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]'
                    }`}
                  >
                    {block.callout.kind === 'warning' && (
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    )}
                    <span>
                      <RichText parts={block.callout.text} onNavigate={onNavigate} />
                    </span>
                  </div>
                )}
              </div>
            )}

            {block.type === 'contrast' && (
              <div className="space-y-3.5">
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                  <RichText parts={block.lead} onNavigate={onNavigate} />
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {block.columns.map((col, idx) => {
                    const isBlue = col.accent === 'blue';
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] p-4 space-y-2.5"
                      >
                        <span
                          className={`inline-block text-xs font-bold px-2 py-0.5 rounded border ${
                            isBlue
                              ? 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]'
                              : 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]'
                          }`}
                        >
                          {col.tag}
                        </span>
                        <div className="text-sm font-bold text-[var(--text-primary)]">{col.title}</div>
                        <div className="rounded-lg bg-[var(--slide-subtle)] px-3 py-2.5 space-y-0.5">
                          <div className="font-mono-code text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                            {col.highlight}
                          </div>
                          {col.sub && (
                            <div className="text-[11px] text-[var(--text-muted)]">{col.sub}</div>
                          )}
                        </div>
                        <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                          <RichText parts={col.note} onNavigate={onNavigate} />
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="text-xs sm:text-sm font-medium text-[var(--text-primary)] bg-[var(--slide-subtle)] border border-[var(--border-color)] rounded-lg px-3.5 py-2.5">
                  <RichText parts={block.rule} onNavigate={onNavigate} />
                </div>
              </div>
            )}

            {block.type === 'table' && (
              <GuideDataTable table={block.table} onNavigate={onNavigate} />
            )}

            {block.type === 'code' && (
              <div className="space-y-2.5">
                {block.lead && (
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                    <RichText parts={block.lead} onNavigate={onNavigate} />
                  </p>
                )}
                <JavaCodeBlock title={block.title} code={block.java} />
                {block.note && (
                  <p className="text-xs text-[var(--text-muted)] m-0">
                    <RichText parts={block.note} onNavigate={onNavigate} />
                  </p>
                )}
              </div>
            )}

            {block.type === 'checklist' && (
              <div className="space-y-3">
                {block.lead && (
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                    <RichText parts={block.lead} onNavigate={onNavigate} />
                  </p>
                )}
                <div className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] p-4">
                  <ul className="space-y-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0 pl-0 list-none">
                    {block.rules.map((rule, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="font-mono-code text-[11px] font-bold text-[var(--accent-blue)] mt-0.5 shrink-0">
                          {i + 1}.
                        </span>
                        <span>
                          <RichText parts={rule} onNavigate={onNavigate} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                {block.takeaway && (
                  <div className="text-xs sm:text-sm text-[var(--text-muted)]">
                    <RichText parts={block.takeaway} onNavigate={onNavigate} />
                  </div>
                )}
              </div>
            )}
          </section>
        );
      })}

      {/* Footer Navigation */}
      <footer className="no-print pt-8 border-t border-[var(--border-color)] space-y-4">
        {guide.topicId && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            {prevTopic ? (
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'topic', id: prevTopic.id })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>
                  上一专题：{prevTopic.num} {prevTopic.name}
                </span>
              </button>
            ) : (
              <span />
            )}

            {nextTopic ? (
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'topic', id: nextTopic.id })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
              >
                <span>
                  下一专题：{nextTopic.num} {nextTopic.name}
                </span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'guide', id: 'cross-topic' })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--accent-blue-border)] bg-[var(--accent-blue-soft)] text-xs sm:text-sm font-semibold text-[var(--accent-blue)] cursor-pointer"
              >
                <span>跨专题通用思维</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {guide.dsId && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            {prevDs ? (
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'ds', id: prevDs.dsId! })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{prevDs.title}</span>
              </button>
            ) : (
              <span />
            )}

            {nextDs ? (
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'ds', id: nextDs.dsId! })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
              >
                <span>{nextDs.title}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'guide', id: 'coding-pitfalls' })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--accent-blue-border)] bg-[var(--accent-blue-soft)] text-xs sm:text-sm font-semibold text-[var(--accent-blue)] cursor-pointer"
              >
                <span>Java 写代码避坑手册</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        {globalIndex >= 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            {prevGlobal ? (
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'guide', id: prevGlobal.key as GlobalGuideId })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{prevGlobal.title}</span>
              </button>
            ) : (
              <span />
            )}

            {nextGlobal ? (
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'guide', id: nextGlobal.key as GlobalGuideId })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
              >
                <span>{nextGlobal.title}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate({ kind: 'problem', id: 1 })}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--accent-blue-border)] bg-[var(--accent-blue-soft)] text-xs sm:text-sm font-semibold text-[var(--accent-blue)] cursor-pointer"
              >
                <span>回到第 1 题（#1 两数之和）</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        )}

        <div className="text-xs text-[var(--text-muted)]">
          LeetCode Hot 100 · 快速复习笔记 · 虚线术语支持悬停/点击速查
        </div>
      </footer>
    </article>
  );
};
