import React from 'react';
import { BookOpen, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { getLeetCodeUrl, PROBLEM_ENTRY_MAP, TOPIC_MAP } from '../data/catalog';
import { DS_GUIDE_MAP } from '../data/ds';
import { Difficulty, OutlineItem, ProblemHandout, RouteTarget } from '../types';
import { JavaCodeBlock } from './JavaCodeBlock';
import { RichText } from './RichText';

export const PROBLEM_OUTLINE: OutlineItem[] = [
  { id: 'sec-brief', num: '01', title: '极简题面' },
  { id: 'sec-code', num: '02', title: 'Java 代码' },
  { id: 'sec-walkthrough', num: '03', title: '代码思路' },
  { id: 'sec-ds', num: '04', title: '数据结构 & API 速查' },
];

const DIFF_STYLE: Record<Difficulty, string> = {
  简单: 'bg-[var(--accent-emerald-soft)] border-[var(--accent-emerald-border)] text-[var(--accent-emerald)]',
  中等: 'bg-[var(--accent-amber-soft)] border-[var(--accent-amber-border)] text-[var(--accent-amber)]',
  困难: 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]',
};

interface ProblemDocumentProps {
  problem: ProblemHandout;
  onNavigate: (target: RouteTarget) => void;
  prevProblem?: { id: number; title: string };
  nextProblem?: { id: number; title: string };
}

export const ProblemDocument: React.FC<ProblemDocumentProps> = ({
  problem,
  onNavigate,
  prevProblem,
  nextProblem,
}) => {
  const topic = TOPIC_MAP[problem.topicId];
  const entry = PROBLEM_ENTRY_MAP[problem.id];
  const relatedDsDoc = problem.dataStructures.relatedDs
    ? DS_GUIDE_MAP[problem.dataStructures.relatedDs]
    : undefined;

  return (
    <article className="max-w-[780px] mx-auto px-5 sm:px-8 py-8 sm:py-11 space-y-10">
      {/* Header */}
      <header className="space-y-4 pb-6 border-b border-[var(--border-color)]">
        {topic && (
          <button
            type="button"
            onClick={() => onNavigate({ kind: 'topic', id: topic.id })}
            title="查看本专题通用思维"
            className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
          >
            <span>
              专题 {topic.num} · {topic.name}
            </span>
            <span className="opacity-50">›</span>
            <span className="underline decoration-dashed underline-offset-4">查看专题通用思维</span>
          </button>
        )}

        <div className="flex flex-wrap items-baseline gap-2.5">
          <span className="font-mono-code text-sm font-bold text-[var(--accent-blue)]">
            #{problem.id}
          </span>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]">
            {problem.title}
          </h1>
          <span className="text-xs sm:text-sm text-[var(--text-muted)]">{problem.enTitle}</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className={`px-2 py-0.5 rounded-md border font-semibold ${DIFF_STYLE[problem.difficulty]}`}>
            {problem.difficulty}
          </span>
          <span className="font-mono-code px-2 py-0.5 rounded-md border border-[var(--border-color)] bg-[var(--slide-bg)] text-[var(--text-secondary)]">
            时间 {problem.timeComplexity}
          </span>
          <span className="font-mono-code px-2 py-0.5 rounded-md border border-[var(--border-color)] bg-[var(--slide-bg)] text-[var(--text-secondary)]">
            空间 {problem.spaceComplexity}
          </span>
          {problem.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 rounded-md bg-[var(--slide-subtle)] text-[var(--text-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* 01. 极简题面 */}
      <section id="sec-brief" className="scroll-mt-20 space-y-3.5">
        <h2 className="flex items-baseline gap-2.5 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
          <span className="font-mono-code text-xs font-bold text-[var(--accent-blue)]">01</span>
          <span>极简题面</span>
        </h2>

        <p className="text-sm sm:text-[15px] text-[var(--text-primary)] leading-relaxed m-0">
          <RichText parts={problem.brief.summary} onNavigate={onNavigate} />
        </p>

        <div className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] p-4 space-y-2 text-xs sm:text-sm">
          <div className="font-mono-code space-y-1">
            <div className="flex items-baseline gap-2">
              <span className="text-[11px] font-bold text-[var(--text-muted)] shrink-0">输入</span>
              <span className="text-[var(--text-primary)] break-all">{problem.brief.example.input}</span>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-[11px] font-bold text-[var(--accent-blue)] shrink-0">输出</span>
              <span className="font-semibold text-[var(--accent-blue)] break-all">
                {problem.brief.example.output}
              </span>
            </div>
          </div>
          {problem.brief.example.note && (
            <div className="text-xs text-[var(--text-secondary)] pt-1.5 border-t border-[var(--border-color)]">
              {problem.brief.example.note}
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {problem.brief.constraints.map((c, idx) => (
            <span
              key={idx}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-[var(--slide-subtle)] border border-[var(--border-color)] text-[var(--text-secondary)]"
            >
              {c}
            </span>
          ))}
        </div>
      </section>

      {/* 02. Java 代码（先见代码） */}
      <section id="sec-code" className="scroll-mt-20 space-y-3.5">
        <h2 className="flex items-baseline gap-2.5 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
          <span className="font-mono-code text-xs font-bold text-[var(--accent-blue)]">02</span>
          <span>Java 代码</span>
        </h2>

        <JavaCodeBlock title={problem.code.approach} code={problem.code.java} />

        <div className="rounded-lg bg-[var(--slide-subtle)] border border-[var(--border-color)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
          <span className="font-bold text-[var(--text-primary)] mr-1.5">复杂度：</span>
          <RichText parts={problem.code.complexityNote} onNavigate={onNavigate} />
        </div>
      </section>

      {/* 03. 代码思路（对着代码自然段拆解） */}
      <section id="sec-walkthrough" className="scroll-mt-20 space-y-3.5">
        <h2 className="flex items-baseline gap-2.5 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
          <span className="font-mono-code text-xs font-bold text-[var(--accent-blue)]">03</span>
          <span>代码思路</span>
        </h2>

        <ol className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] px-5 py-4 space-y-3.5 text-sm sm:text-[15px] text-[var(--text-secondary)] leading-[1.82] m-0 list-none">
          {problem.walkthrough.map((para, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <span className="font-mono-code text-xs sm:text-sm font-bold text-[var(--accent-blue)] shrink-0 mt-0.5 select-none">
                {idx + 1}.
              </span>
              <span>
                <RichText parts={para} onNavigate={onNavigate} />
              </span>
            </li>
          ))}
        </ol>
      </section>

      {/* 04. 数据结构 & API 速查 */}
      <section id="sec-ds" className="scroll-mt-20 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-baseline gap-2.5 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            <span className="font-mono-code text-xs font-bold text-[var(--accent-blue)]">04</span>
            <span>数据结构 & API 速查</span>
          </h2>
          {relatedDsDoc ? (
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'ds', id: relatedDsDoc.dsId! })}
              className="no-print inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-blue)] hover:underline cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>完整速查：{relatedDsDoc.title.split('（')[0]}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'guide', id: 'boundary-rules' })}
              className="no-print inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-blue)] hover:underline cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>边界条件与 &lt;= 专项</span>
            </button>
          )}
        </div>

        {problem.dataStructures.lead && (
          <p className="text-sm text-[var(--text-secondary)] leading-relaxed m-0">
            <RichText parts={problem.dataStructures.lead} onNavigate={onNavigate} />
          </p>
        )}

        <div className="divide-y divide-[var(--border-color)] rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)]">
          {problem.dataStructures.methods.map((m, idx) => (
            <div key={idx} className="p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <code className="font-mono-code text-xs sm:text-[13px] font-semibold text-[var(--accent-blue)] bg-[var(--accent-blue-soft)] border border-[var(--accent-blue-border)] px-2 py-0.5 rounded-md break-all">
                  {m.method}
                </code>
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--slide-subtle)] text-[var(--text-secondary)] font-medium">
                    {m.structure}
                  </span>
                  {m.complexity && (
                    <span className="font-mono-code text-[11px] px-1.5 py-0.5 rounded border border-[var(--border-color)] text-[var(--text-muted)]">
                      {m.complexity}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                <span className="font-semibold text-[var(--text-primary)] mr-1.5">{m.action}：</span>
                <RichText parts={m.tip} onNavigate={onNavigate} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Navigation */}
      <footer className="no-print pt-8 border-t border-[var(--border-color)] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {prevProblem ? (
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'problem', id: prevProblem.id })}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>
                上一题：#{prevProblem.id} {prevProblem.title}
              </span>
            </button>
          ) : (
            <span />
          )}

          {nextProblem ? (
            <button
              type="button"
              onClick={() => onNavigate({ kind: 'problem', id: nextProblem.id })}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-blue)] hover:text-[var(--accent-blue)] transition-colors cursor-pointer"
            >
              <span>
                下一题：#{nextProblem.id} {nextProblem.title}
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

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span>LeetCode Hot 100 · 快速复习笔记</span>
          {entry && (
            <a
              href={getLeetCodeUrl(entry.slug)}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--accent-blue)] transition-colors"
            >
              力扣原题（#{entry.id} {entry.title}）
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </footer>
    </article>
  );
};
