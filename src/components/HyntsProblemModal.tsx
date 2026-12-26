import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  Copy, 
  Check, 
  Clock, 
  Database as MemoryIcon, 
  BookOpen, 
  Code2, 
  CheckCircle2, 
  Circle 
} from 'lucide-react';
import { ProblemItem } from '../types/hynts';

interface HyntsProblemModalProps {
  problem: ProblemItem;
  isSolved: boolean;
  onToggleSolved: () => void;
  onRecordAttempt?: () => void;
  onClose: () => void;
}

export const HyntsProblemModal: React.FC<HyntsProblemModalProps> = ({
  problem,
  isSolved,
  onToggleSolved,
  onRecordAttempt,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'statement' | 'approach' | 'code'>('statement');
  const [activeLang, setActiveLang] = useState<'cpp' | 'java' | 'python' | 'javascript'>('python');
  const [copied, setCopied] = useState(false);

  const handleCopyCode = () => {
    const codeToCopy = problem.code[activeLang];
    navigator.clipboard.writeText(codeToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const diffColor = 
    problem.difficulty === 'Easy' 
      ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20' 
      : problem.difficulty === 'Medium' 
      ? 'text-amber-500 bg-amber-500/10 border-amber-500/20' 
      : 'text-rose-500 bg-rose-500/10 border-rose-500/20';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div 
        className="w-full max-w-4xl max-h-[92vh] flex flex-col rounded-2xl bg-surface border border-border shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-border/80 flex items-center justify-between bg-surface/90 shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleSolved}
              className="cursor-pointer focus:outline-none"
              title={isSolved ? 'Mark as Unsolved' : 'Mark as Solved'}
            >
              {isSolved ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-500/20" />
              ) : (
                <Circle className="w-5 h-5 text-muted hover:text-foreground" />
              )}
            </button>
            <div>
              <div className="flex items-center gap-2.5">
                <h2 className="text-xl font-bold text-foreground">{problem.title}</h2>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold border ${diffColor}`}>
                  {problem.difficulty}
                </span>
              </div>
              <div className="flex items-center gap-2 mt-1 text-xs text-muted">
                <span>{problem.topic}</span>
                <span>•</span>
                <span>Acceptance: {problem.acceptance}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onRecordAttempt && !isSolved && (
              <button
                type="button"
                onClick={onRecordAttempt}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-background hover:bg-surface-hover text-muted hover:text-foreground border border-border transition-colors cursor-pointer"
                title="Record an unsuccessful attempt before solving"
              >
                <span>Log Attempt</span>
              </button>
            )}
            {problem.leetcodeUrl && (
              <a
                href={problem.leetcodeUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-background hover:bg-surface-hover text-foreground border border-border transition-colors"
              >
                <span>LeetCode</span>
                <ExternalLink className="w-3.5 h-3.5 text-muted" />
              </a>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-foreground hover:bg-surface-hover transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Navigation Tabs */}
        <div className="px-6 border-b border-border bg-background/50 flex gap-4 shrink-0 text-sm font-semibold">
          <button
            onClick={() => setActiveTab('statement')}
            className={`py-3 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'statement'
                ? 'border-orange-500 text-foreground font-bold'
                : 'border-transparent text-muted hover:text-foreground'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>Problem Statement</span>
          </button>
          <button
            onClick={() => setActiveTab('approach')}
            className={`py-3 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'approach'
                ? 'border-orange-500 text-foreground font-bold'
                : 'border-transparent text-muted hover:text-foreground'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Optimal Approach</span>
          </button>
          <button
            onClick={() => setActiveTab('code')}
            className={`py-3 border-b-2 transition-all flex items-center gap-2 ${
              activeTab === 'code'
                ? 'border-orange-500 text-foreground font-bold'
                : 'border-transparent text-muted hover:text-foreground'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>Multi-Language Solutions</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 text-sm text-foreground/90">
          
          {/* TAB 1: STATEMENT */}
          {activeTab === 'statement' && (
            <div className="space-y-6">
              {/* Description */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Description</h3>
                <p className="leading-relaxed text-foreground whitespace-pre-line text-sm sm:text-base">
                  {problem.description}
                </p>
              </div>

              {/* Examples */}
              <div className="space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted">Examples</h3>
                {problem.examples.map((ex, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-background border border-border font-mono text-xs space-y-1.5">
                    <div>
                      <span className="text-muted font-bold">Input: </span>
                      <span className="text-foreground">{ex.input}</span>
                    </div>
                    <div>
                      <span className="text-muted font-bold">Output: </span>
                      <span className="text-emerald-500 font-bold">{ex.output}</span>
                    </div>
                    {ex.explanation && (
                      <div className="pt-1 text-muted text-[11px] font-sans">
                        <strong className="text-foreground font-semibold">Explanation: </strong>
                        {ex.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Constraints */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Constraints</h3>
                <ul className="list-disc list-inside space-y-1 font-mono text-xs text-muted">
                  {problem.constraints.map((c, idx) => (
                    <li key={idx} className="text-foreground/80">{c}</li>
                  ))}
                </ul>
              </div>

              {/* Companies asked */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-muted mb-2">Frequently Asked By</h3>
                <div className="flex flex-wrap gap-1.5">
                  {problem.companies.map((c) => (
                    <span key={c} className="px-2.5 py-1 rounded-lg bg-surface border border-border text-xs text-muted">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: APPROACH & COMPLEXITY */}
          {activeTab === 'approach' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-background border border-border space-y-3">
                <h3 className="text-sm font-bold text-foreground">Algorithmic Breakdown</h3>
                <p className="text-muted leading-relaxed text-sm whitespace-pre-line">
                  {problem.approach}
                </p>
              </div>

              {/* Complexity Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-background border border-border space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-muted uppercase">
                    <Clock className="w-4 h-4 text-orange-500" />
                    <span>Time Complexity</span>
                  </div>
                  <div className="text-base font-bold font-mono text-foreground">
                    {problem.timeComplexity}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-background border border-border space-y-1">
                  <div className="flex items-center gap-2 text-xs font-bold text-muted uppercase">
                    <MemoryIcon className="w-4 h-4 text-blue-500" />
                    <span>Space Complexity</span>
                  </div>
                  <div className="text-base font-bold font-mono text-foreground">
                    {problem.spaceComplexity}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CODE IMPLEMENTATIONS */}
          {activeTab === 'code' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                {/* Language Selectors */}
                <div className="flex items-center gap-1.5 p-1 rounded-xl bg-background border border-border">
                  {(['cpp', 'java', 'python', 'javascript'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setActiveLang(lang)}
                      className={`px-3 py-1 text-xs font-bold uppercase rounded-lg transition-all ${
                        activeLang === lang
                          ? 'bg-surface text-foreground shadow-xs'
                          : 'text-muted hover:text-foreground'
                      }`}
                    >
                      {lang === 'cpp' ? 'C++' : lang === 'javascript' ? 'JS' : lang}
                    </button>
                  ))}
                </div>

                {/* Copy Button */}
                <button
                  onClick={handleCopyCode}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-background hover:bg-surface-hover text-foreground border border-border transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-emerald-500">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-muted" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              {/* Code Box */}
              <div className="relative rounded-xl bg-background border border-border p-4 font-mono text-xs leading-relaxed overflow-x-auto max-h-[380px]">
                <pre className="text-foreground/90 whitespace-pre">
                  <code>{problem.code[activeLang]}</code>
                </pre>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-border/80 bg-surface/90 flex items-center justify-between shrink-0 text-xs">
          <span className="text-muted">
            Topic: <strong className="text-foreground">{problem.topic}</strong>
          </span>
          <button
            onClick={onToggleSolved}
            className={`px-4 py-2 rounded-xl font-bold transition-all ${
              isSolved 
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                : 'bg-orange-600 hover:bg-orange-500 text-white'
            }`}
          >
            {isSolved ? 'Mark as Unsolved' : 'Mark as Solved'}
          </button>
        </div>
      </div>
    </div>
  );
};
