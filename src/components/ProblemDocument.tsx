import React from 'react';
import {
  AlertCircle,
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import { getLeetCodeUrl, PROBLEM_ENTRY_MAP, TOPIC_MAP } from '../data/catalog';
import { Difficulty, OutlineItem, ProblemHandout, RouteTarget } from '../types';
import { JavaCodeBlock } from './JavaCodeBlock';
import { RichText } from './RichText';
import { SelfTestCurtain } from './SelfTestCurtain';

export const PROBLEM_OUTLINE: OutlineItem[] = [
  { id: 'sec-brief', num: '01', title: '极简题面与核心样例' },
  { id: 'sec-derivation', num: '02', title: '思维推导骨架' },
  { id: 'sec-pitfalls', num: '03', title: '关键决策与避坑' },
  { id: 'sec-ds', num: '04', title: '本题特有数据结构 & API 速查' },
  { id: 'sec-code', num: '05', title: '完整 Java 代码' },
];

const DIFF_STYLE: Record<Difficulty, string> = {
  简单: 'bg-[var(--accent-emerald-soft)] border-[var(--accent-emerald-border)] text-[var(--accent-emerald)]',
  中等: 'bg-[var(--accent-amber-soft)] border-[var(--accent-amber-border)] text-[var(--accent-amber)]',
  困难: 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]',
};

interface ProblemDocumentProps {
  problem: ProblemHandout;
  selfTestMode: boolean;
  onNavigate: (target: RouteTarget) => void;
  prevProblem?: { id: number; title: string };
  nextProblem?: { id: number; title: string };
}

export const ProblemDocument: React.FC<ProblemDocumentProps> = ({
  problem,
  selfTestMode,
  onNavigate,
  prevProblem,
  nextProblem,
}) => {
  const topic = TOPIC_MAP[problem.topicId];
  const entry = PROBLEM_ENTRY_MAP[problem.id];

  return (
    <article className="max-w-[780px] mx-auto px-5 sm:px-8 py-8 sm:py-11 space-y-10">
      {/* Problem Header */}
      <header className="space-y-4 pb-6 border-b border-[var(--border-color)]">
        {topic && (
          <button
            type="button"
            onClick={() => onNavigate({ kind: 'topic', id: topic.id })}
            title="点击查看本专题通用思维"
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

        {/* Compact Meta Badges */}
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

        {/* One-Line Mantra */}
        <div className="rounded-xl bg-[var(--slide-subtle)] border border-[var(--border-color)] px-4 py-3 flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-[var(--accent-blue)] shrink-0 mt-0.5" />
          <div className="text-xs sm:text-sm leading-relaxed">
            <span className="font-bold text-[var(--text-muted)] mr-1.5">一秒口诀</span>
            <span className="font-semibold text-[var(--text-primary)]">{problem.mantra}</span>
          </div>
        </div>
      </header>

      {/* 01. 极简题面 */}
      <section id="sec-brief" className="scroll-mt-20 space-y-3.5">
        <h2 className="flex items-baseline gap-2.5 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
          <span className="font-mono-code text-xs font-bold text-[var(--accent-blue)]">01</span>
          <span>极简题面</span>
        </h2>

        <p className="text-sm sm:text-[15px] text-[var(--text-primary)] leading-relaxed">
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
              约束：{c}
            </span>
          ))}
        </div>
      </section>

      {/* 02. 思维推导骨架 */}
      <section id="sec-derivation" className="scroll-mt-20 space-y-4">
        <h2 className="flex items-baseline gap-2.5 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
          <span className="font-mono-code text-xs font-bold text-[var(--accent-blue)]">02</span>
          <span>思维推导骨架</span>
        </h2>

        <SelfTestCurtain
          active={selfTestMode}
          resetKey={problem.id}
          prompt="先在脑中默念推导链（痛点 → 破局 → 结构），点击核对思维骨架"
        >
          <div className="space-y-4">
            {/* Formula-style step chain */}
            <div className="rounded-xl bg-[var(--slide-subtle)] border border-[var(--border-color)] p-3.5 sm:p-4 flex flex-wrap items-center justify-center gap-2">
              {problem.derivation.steps.map((step, idx) => (
                <React.Fragment key={idx}>
                  <div
                    className={`px-3 py-2 rounded-lg border text-center min-w-[120px] flex-1 basis-[135px] ${
                      step.accent === 'blue'
                        ? 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]'
                        : step.accent === 'red'
                          ? 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]'
                          : 'bg-[var(--slide-bg)] border-[var(--border-color)] text-[var(--text-primary)]'
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase tracking-wider opacity-70">
                      {step.label}
                    </div>
                    <div className="text-xs sm:text-sm font-bold mt-0.5">{step.title}</div>
                    <div className="text-[11px] opacity-85 mt-0.5 leading-snug">{step.sub}</div>
                  </div>
                  {idx < problem.derivation.steps.length - 1 && (
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0 hidden sm:block" />
                  )}
                </React.Fragment>
              ))}
            </div>

            <ul className="space-y-2 text-sm text-[var(--text-secondary)] leading-relaxed pl-1">
              {problem.derivation.bullets.map((b, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-blue)] mt-2 shrink-0" />
                  <span>
                    <RichText parts={b} onNavigate={onNavigate} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </SelfTestCurtain>
      </section>

      {/* 03. 关键决策与避坑 */}
      <section id="sec-pitfalls" className="scroll-mt-20 space-y-4">
        <h2 className="flex items-baseline gap-2.5 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
          <span className="font-mono-code text-xs font-bold text-[var(--accent-blue)]">03</span>
          <span>关键决策与避坑</span>
        </h2>

        <SelfTestCurtain
          active={selfTestMode}
          resetKey={problem.id}
          prompt="想一想本题最容易写错的 1–2 个边界细节，点击展开避坑要点"
        >
          <div className="space-y-3.5">
            <div className="divide-y divide-[var(--border-color)] rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)]">
              {problem.pitfalls.items.map((item, idx) => (
                <div key={idx} className="p-4 space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-[var(--slide-subtle)] text-[var(--text-secondary)]">
                      {item.label}
                    </span>
                    <span className="text-sm sm:text-[15px] font-bold text-[var(--text-primary)]">
                      {item.title}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed m-0">
                    <RichText parts={item.body} onNavigate={onNavigate} />
                  </p>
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

            {problem.pitfalls.contrast && (
              <div className="space-y-3 pt-1">
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] m-0">
                  <RichText parts={problem.pitfalls.contrast.lead} onNavigate={onNavigate} />
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {problem.pitfalls.contrast.columns.map((col, idx) => {
                    const isBlue = col.accent === 'blue';
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-[var(--border-color)] bg-[var(--slide-bg)] p-4 space-y-2"
                      >
                        <span
                          className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded border ${
                            isBlue
                              ? 'bg-[var(--accent-blue-soft)] border-[var(--accent-blue-border)] text-[var(--accent-blue)]'
                              : 'bg-[var(--accent-red-soft)] border-[var(--accent-red-border)] text-[var(--accent-red)]'
                          }`}
                        >
                          {col.tag}
                        </span>
                        <div className="text-sm font-bold text-[var(--text-primary)]">{col.title}</div>
                        <div className="rounded-lg bg-[var(--slide-subtle)] px-3 py-2">
                          <div className="font-mono-code text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                            {col.highlight}
                          </div>
                          {col.sub && (
                            <div className="text-[11px] text-[var(--text-muted)] mt-0.5">{col.sub}</div>
                          )}
                        </div>
                        <p className="text-xs text-[var(--text-secondary)] leading-relaxed m-0">
                          <RichText parts={col.note} onNavigate={onNavigate} />
                        </p>
                      </div>
                    );
                  })}
                </div>
                <div className="text-xs sm:text-sm font-medium text-[var(--text-primary)] bg-[var(--slide-subtle)] border border-[var(--border-color)] rounded-lg px-3.5 py-2.5">
                  <RichText parts={problem.pitfalls.contrast.rule} onNavigate={onNavigate} />
                </div>
              </div>
            )}
          </div>
        </SelfTestCurtain>
      </section>

      {/* 04. 本题特有数据结构 & API 速查 */}
      <section id="sec-ds" className="scroll-mt-20 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-baseline gap-2.5 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
            <span className="font-mono-code text-xs font-bold text-[var(--accent-blue)]">04</span>
            <span>本题特有数据结构 & Java API 速查</span>
          </h2>
          <button
            type="button"
            onClick={() => onNavigate({ kind: 'guide', id: 'java-handbook' })}
            className="no-print inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-blue)] hover:underline cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>全局 Java 避坑手册</span>
          </button>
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

      {/* 05. 完整 Java 代码 */}
      <section id="sec-code" className="scroll-mt-20 space-y-3.5">
        <h2 className="flex items-baseline gap-2.5 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
          <span className="font-mono-code text-xs font-bold text-[var(--accent-blue)]">05</span>
          <span>完整 Java 代码</span>
        </h2>

        <SelfTestCurtain
          active={selfTestMode}
          resetKey={problem.id}
          prompt="先尝试口述或手写核心循环与边界条件，点击展开完整 Java 代码核对"
        >
          <div className="space-y-3">
            <JavaCodeBlock title={problem.code.approach} code={problem.code.java} />
            <div className="rounded-lg bg-[var(--slide-subtle)] border border-[var(--border-color)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              <span className="font-bold text-[var(--text-primary)] mr-1.5">复杂度：</span>
              <RichText parts={problem.code.complexityNote} onNavigate={onNavigate} />
            </div>
          </div>
        </SelfTestCurtain>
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
              <span>去读跨专题通用思维总纲</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text-muted)]">
          <span>LeetCode Hot 100 · 快速复习讲义（17 专题代表题首发）</span>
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
