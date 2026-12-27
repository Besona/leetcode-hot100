import React, { useMemo, useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface Token {
  type: 'plain' | 'comment' | 'string' | 'keyword' | 'type' | 'number' | 'fn';
  text: string;
}

const JAVA_KEYWORDS = new Set([
  'import', 'class', 'public', 'private', 'protected', 'static', 'final', 'void',
  'int', 'long', 'double', 'float', 'boolean', 'char', 'byte', 'short',
  'if', 'else', 'for', 'while', 'do', 'break', 'continue', 'return', 'new',
  'this', 'true', 'false', 'null', 'switch', 'case', 'default', 'try', 'catch',
]);

const JAVA_TYPES = new Set([
  'String', 'StringBuilder', 'Integer', 'Long', 'Character', 'Boolean',
  'Map', 'HashMap', 'Set', 'HashSet', 'List', 'ArrayList', 'LinkedList',
  'Queue', 'Deque', 'ArrayDeque', 'PriorityQueue', 'Arrays', 'Collections',
  'Math', 'TreeNode', 'ListNode', 'Node', 'Solution', 'LRUCache', 'Object',
]);

function tokenizeJavaLine(line: string): Token[] {
  const tokens: Token[] = [];
  let i = 0;
  const n = line.length;

  while (i < n) {
    // Line comment
    if (line[i] === '/' && line[i + 1] === '/') {
      tokens.push({ type: 'comment', text: line.slice(i) });
      break;
    }

    // String or char literal
    if (line[i] === '"' || line[i] === "'") {
      const quote = line[i];
      let j = i + 1;
      while (j < n && line[j] !== quote) {
        if (line[j] === '\\') j++;
        j++;
      }
      j = Math.min(n, j + 1);
      tokens.push({ type: 'string', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Number literal
    if (/[0-9]/.test(line[i]) && (i === 0 || !/[A-Za-z0-9_$]/.test(line[i - 1]))) {
      let j = i + 1;
      while (j < n && /[0-9._xXa-fA-FL]/.test(line[j])) j++;
      tokens.push({ type: 'number', text: line.slice(i, j) });
      i = j;
      continue;
    }

    // Identifier / keyword / type / method call
    if (/[A-Za-z_$]/.test(line[i])) {
      let j = i + 1;
      while (j < n && /[A-Za-z0-9_$]/.test(line[j])) j++;
      const word = line.slice(i, j);

      if (JAVA_KEYWORDS.has(word)) {
        tokens.push({ type: 'keyword', text: word });
      } else if (JAVA_TYPES.has(word) || /^[A-Z][A-Za-z0-9]*$/.test(word)) {
        tokens.push({ type: 'type', text: word });
      } else if (line[j] === '(') {
        tokens.push({ type: 'fn', text: word });
      } else {
        tokens.push({ type: 'plain', text: word });
      }
      i = j;
      continue;
    }

    // Punctuation / whitespace
    let j = i + 1;
    while (
      j < n &&
      !(line[j] === '/' && line[j + 1] === '/') &&
      line[j] !== '"' &&
      line[j] !== "'" &&
      !/[A-Za-z0-9_$]/.test(line[j])
    ) {
      j++;
    }
    tokens.push({ type: 'plain', text: line.slice(i, j) });
    i = j;
  }

  return tokens;
}

const TOKEN_COLOR: Record<Token['type'], string> = {
  plain: 'text-[var(--code-text)]',
  comment: 'text-[var(--code-comment)] italic',
  string: 'text-[var(--code-str)]',
  keyword: 'text-[var(--code-kw)] font-medium',
  type: 'text-[var(--code-type)] font-medium',
  number: 'text-[var(--code-num)]',
  fn: 'text-[var(--code-fn)]',
};

interface JavaCodeBlockProps {
  title: string;
  code: string;
}

export const JavaCodeBlock: React.FC<JavaCodeBlockProps> = ({ title, code }) => {
  const [copied, setCopied] = useState(false);

  const lines = useMemo(() => {
    const raw = code.replace(/^\n+|\n+$/g, '').split('\n');
    return raw.map((line) => tokenizeJavaLine(line));
  }, [code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback for restricted clipboard
      const ta = document.createElement('textarea');
      ta.value = code.trim();
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="rounded-xl border border-[var(--border-color)] overflow-hidden bg-[var(--code-bg)]">
      {/* Crisp Editor Header */}
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[var(--code-header-bg)] border-b border-[var(--border-color)]">
        <div className="flex items-center gap-2 min-w-0">
          <span className="font-mono-code text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[var(--accent-blue-soft)] text-[var(--accent-blue)] border border-[var(--accent-blue-border)] shrink-0">
            Java
          </span>
          <span className="text-xs font-medium text-[var(--text-secondary)] truncate">{title}</span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="no-print inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium text-[var(--text-secondary)] hover:text-[var(--accent-blue)] hover:bg-[var(--slide-bg)] transition-colors cursor-pointer shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[var(--accent-emerald)]" />
              <span className="text-[var(--accent-emerald)]">已复制</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>复制代码</span>
            </>
          )}
        </button>
      </div>

      {/* Highlighted Code Body */}
      <div className="overflow-x-auto py-3">
        <pre className="m-0 font-mono-code text-[12.5px] sm:text-[13px] leading-[1.68]">
          <code>
            {lines.map((tokens, idx) => (
              <div key={idx} className="flex px-3.5 hover:bg-[var(--slide-subtle)]/50">
                <span className="select-none w-7 pr-3 text-right text-[11px] text-[var(--code-line-no)] shrink-0 leading-[1.68]">
                  {idx + 1}
                </span>
                <span className="whitespace-pre">
                  {tokens.length === 0 ? (
                    ' '
                  ) : (
                    tokens.map((tok, tIdx) => (
                      <span key={tIdx} className={TOKEN_COLOR[tok.type]}>
                        {tok.text}
                      </span>
                    ))
                  )}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  );
};
