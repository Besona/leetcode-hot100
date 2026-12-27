import React, { useEffect, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

interface SelfTestCurtainProps {
  active: boolean;
  resetKey: string | number;
  prompt: string;
  children: React.ReactNode;
}

export const SelfTestCurtain: React.FC<SelfTestCurtainProps> = ({
  active,
  resetKey,
  prompt,
  children,
}) => {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    setRevealed(false);
  }, [resetKey, active]);

  if (!active) {
    return <>{children}</>;
  }

  if (!revealed) {
    return (
      <div>
        <button
          type="button"
          onClick={() => setRevealed(true)}
          className="no-print w-full rounded-xl border border-dashed border-[var(--accent-blue-border)] bg-[var(--accent-blue-soft)]/55 hover:bg-[var(--accent-blue-soft)] px-4 py-5 flex items-center justify-center gap-2.5 text-xs sm:text-sm font-medium text-[var(--accent-blue)] transition-colors cursor-pointer"
        >
          <Eye className="w-4 h-4 shrink-0" />
          <span>{prompt}</span>
        </button>
        {/* Print always reveals full content */}
        <div className="hidden print:block print-reveal">{children}</div>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <div className="no-print flex justify-end">
        <button
          type="button"
          onClick={() => setRevealed(false)}
          className="inline-flex items-center gap-1 text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-blue)] cursor-pointer transition-colors"
        >
          <EyeOff className="w-3 h-3" />
          <span>重新遮挡</span>
        </button>
      </div>
      {children}
    </div>
  );
};
