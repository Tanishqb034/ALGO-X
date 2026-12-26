import React, { useState } from 'react';
import { apiFetch, parseApiResponse } from '../utils/api';
import { 
  Sparkles, 
  Send, 
  Code2, 
  Copy, 
  Check, 
  Clock, 
  Play, 
  Flame, 
  Terminal,
  HelpCircle,
  FileCode,
  RotateCcw
} from 'lucide-react';

const PRESET_PROBLEMS = [
  {
    title: 'Median of Two Sorted Arrays',
    description: 'Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays in O(log(min(m, n))) runtime complexity.',
    constraints: 'nums1.length == m, nums2.length == n, 0 <= m <= 1000, 0 <= n <= 1000, 1 <= m + n <= 2000'
  },
  {
    title: 'Word Break II',
    description: 'Given a string s and a dictionary of strings wordDict, add spaces in s to construct a sentence where each word is a valid dictionary word. Return all such possible sentences in any order.',
    constraints: '1 <= s.length <= 20, 1 <= wordDict.length <= 1000'
  },
  {
    title: 'LFU Cache (Least Frequently Used)',
    description: 'Design and implement a data structure for a Least Frequently Used (LFU) cache. Implement LFUCache with get(key) and put(key, value) in O(1) average time complexity.',
    constraints: '1 <= capacity <= 10^4, 0 <= key <= 10^5, 0 <= value <= 10^9'
  },
  {
    title: 'Alien Dictionary',
    description: 'There is a new alien language that uses the English alphabet. You are given a list of words from the alien language dictionary sorted lexicographically. Return a string of unique characters sorted in alien order.',
    constraints: '1 <= words.length <= 100, 1 <= words[i].length <= 100'
  }
];

export const AiCustomSolver: React.FC = () => {
  const [problemTitle, setProblemTitle] = useState('');
  const [problemDescription, setProblemDescription] = useState('');
  const [userConstraints, setUserConstraints] = useState('');
  const [preferredLang, setPreferredLang] = useState<'Python' | 'C++' | 'Java' | 'JavaScript'>('Python');
  
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [copiedLang, setCopiedLang] = useState<string | null>(null);
  const [activeCodeTab, setActiveCodeTab] = useState<'python' | 'cpp' | 'java' | 'javascript'>('python');

  const handleSolve = async () => {
    if (!problemTitle && !problemDescription) {
      setError('Please provide at least a problem title or description');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const res = await apiFetch('/api/ai/solve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problemTitle,
          problemDescription,
          userConstraints,
          language: preferredLang
        })
      });

      const data = await parseApiResponse(res);
      if (res.ok) {
        setResult(data);
      } else {
        setError(data.error || 'Failed to generate solution');
      }
    } catch (e: any) {
      setError(e.message || 'Network error');
    } finally {
      setIsLoading(false);
    }
  };

  const loadPreset = (preset: typeof PRESET_PROBLEMS[0]) => {
    setProblemTitle(preset.title);
    setProblemDescription(preset.description);
    setUserConstraints(preset.constraints);
    setResult(null);
  };

  const handleCopyCode = (code: string, lang: string) => {
    navigator.clipboard.writeText(code);
    setCopiedLang(lang);
    setTimeout(() => setCopiedLang(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      
      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-200">
          <Sparkles className="w-3.5 h-3.5" />
          <span>algox AI Engine</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight sm:text-4xl">
          AI Problem Solver for Coding Interviews
        </h1>
        <p className="text-sm text-slate-600">
          Paste any coding interview question, LeetCode problem, or take-home prompt. algox crafts a complete TakeUForward-style breakdown from Brute Force to Optimal, complete with visual dry-runs and clean multi-language solutions.
        </p>
      </div>

      {/* Input Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 sm:p-6 shadow-xs space-y-4">
        
        {/* Preset quick buttons */}
        <div>
          <span className="text-xs font-bold text-slate-500 uppercase tracking-wider block mb-2">
            Try High-Frequency FAANG Examples:
          </span>
          <div className="flex flex-wrap gap-2">
            {PRESET_PROBLEMS.map((p) => (
              <button
                key={p.title}
                onClick={() => loadPreset(p)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-50 hover:bg-amber-50 text-slate-700 hover:text-amber-800 border border-slate-200 hover:border-amber-300 transition-all"
              >
                {p.title}
              </button>
            ))}
          </div>
        </div>

        {/* Inputs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Problem Title / Topic</label>
            <input
              type="text"
              value={problemTitle}
              onChange={(e) => setProblemTitle(e.target.value)}
              placeholder="e.g. Median of Two Sorted Arrays, Word Break..."
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all text-slate-900"
            />
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-700">Preferred Language</label>
            <div className="flex items-center gap-2">
              {(['Python', 'C++', 'Java', 'JavaScript'] as const).map((lang) => (
                <button
                  key={lang}
                  type="button"
                  onClick={() => setPreferredLang(lang)}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    preferredLang === lang
                      ? 'bg-slate-900 text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {lang}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Problem Description & Examples</label>
          <textarea
            value={problemDescription}
            onChange={(e) => setProblemDescription(e.target.value)}
            rows={5}
            placeholder="Paste problem statement, example inputs/outputs, or constraints here..."
            className="w-full p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all text-slate-900 leading-relaxed font-sans"
          />
        </div>

        <div className="space-y-1.5">
          <label className="text-xs font-bold text-slate-700">Constraints (Optional)</label>
          <input
            type="text"
            value={userConstraints}
            onChange={(e) => setUserConstraints(e.target.value)}
            placeholder="e.g. 1 <= nums.length <= 10^5, -10^4 <= nums[i] <= 10^4"
            className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition-all text-slate-900"
          />
        </div>

        {/* Action Button */}
        <div className="flex items-center justify-between pt-2">
          <button
            onClick={() => {
              setProblemTitle('');
              setProblemDescription('');
              setUserConstraints('');
              setResult(null);
            }}
            className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1 font-medium"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Clear Inputs</span>
          </button>

          <button
            onClick={handleSolve}
            disabled={isLoading}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl font-bold text-sm bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-md shadow-amber-500/20 transition-all disabled:opacity-50"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                <span>Analyzing Problem with AI...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Solve with algox AI</span>
              </>
            )}
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
            {error}
          </div>
        )}
      </div>

      {/* Generated Solution Section */}
      {result && (
        <div className="space-y-6">
          
          {/* Summary Box */}
          <div className="bg-amber-50/50 rounded-2xl border border-amber-200/80 p-5 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
              <h3 className="text-sm font-bold text-amber-950 uppercase tracking-wider">
                Interview Problem Summary
              </h3>
            </div>
            <p className="text-sm font-semibold text-slate-800 leading-relaxed">
              {result.summary}
            </p>

            {/* Key Observations */}
            {result.keyObservations && (
              <div className="pt-2">
                <span className="text-xs font-bold text-amber-800 block mb-1">
                  Key Intuitive Observations:
                </span>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-700">
                  {result.keyObservations.map((obs: string, i: number) => (
                    <li key={i}>{obs}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Approaches Evolution */}
          <div className="space-y-3">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Flame className="w-4 h-4 text-orange-500" />
              <span>Approach Progression (Whiteboard Discussion)</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {result.approaches?.map((app: any, idx: number) => (
                <div
                  key={idx}
                  className={`rounded-2xl p-5 border flex flex-col justify-between ${
                    app.name.toLowerCase().includes('optimal')
                      ? 'bg-emerald-50/30 border-emerald-300 ring-1 ring-emerald-300/40 shadow-xs'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <span className={`inline-block px-2.5 py-0.5 rounded text-xs font-bold mb-3 ${
                      app.name.toLowerCase().includes('optimal')
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-700'
                    }`}>
                      {app.name}
                    </span>

                    <h4 className="text-xs font-bold text-slate-900 mb-1">Intuition:</h4>
                    <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                      {app.intuition}
                    </p>

                    <h4 className="text-xs font-bold text-slate-900 mb-1">Algorithm:</h4>
                    <p className="text-xs text-slate-600 mb-3 whitespace-pre-line leading-relaxed">
                      {app.algorithm}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 text-xs font-mono space-y-1">
                    <div>
                      <span className="text-slate-400">Time:</span>{' '}
                      <span className="font-semibold text-slate-900">{app.timeComplexity}</span>
                    </div>
                    <div>
                      <span className="text-slate-400">Space:</span>{' '}
                      <span className="font-semibold text-slate-900">{app.spaceComplexity}</span>
                    </div>
                    {app.whySuboptimal && (
                      <div className="text-amber-700 text-[11px] font-sans mt-1">
                        {app.whySuboptimal}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual Step-by-Step Dry Run */}
          {result.visualDryRun && (
            <div className="bg-slate-900 text-slate-100 rounded-2xl p-6 shadow-md space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Play className="w-4 h-4 text-amber-400" />
                  <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400">
                    Step-by-Step Visual Dry Run
                  </h4>
                </div>
                <span className="text-xs font-mono text-slate-400">
                  Sample: {result.visualDryRun.sampleInput}
                </span>
              </div>

              <div className="space-y-2.5 font-mono text-xs">
                {result.visualDryRun.steps?.map((step: any, idx: number) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-start gap-3">
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold text-xs shrink-0">
                      Step {step.stepNumber || idx + 1}
                    </span>
                    <div className="space-y-1 text-slate-200">
                      <div className="text-amber-300 font-semibold">{step.action}</div>
                      <div className="text-slate-400 text-xs">{step.state}</div>
                      <div className="text-slate-300 text-xs font-sans">{step.explanation}</div>
                    </div>
                  </div>
                ))}
              </div>

              {result.visualDryRun.finalOutput && (
                <div className="pt-3 border-t border-slate-800 flex items-center gap-2 text-xs font-mono">
                  <span className="text-slate-400">Final Return Value:</span>
                  <span className="text-emerald-400 font-bold bg-emerald-950/80 px-2.5 py-1 rounded-md border border-emerald-800">
                    {result.visualDryRun.finalOutput}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Multi-Language Code Solutions */}
          {result.codeSolutions && (
            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {(['python', 'cpp', 'java', 'javascript'] as const).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setActiveCodeTab(lang)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition-all ${
                        activeCodeTab === lang
                          ? 'bg-slate-900 text-white'
                          : 'bg-white text-slate-600 hover:bg-slate-200 border border-slate-200'
                      }`}
                    >
                      {lang === 'cpp' ? 'C++' : lang === 'javascript' ? 'JavaScript' : lang}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => handleCopyCode(result.codeSolutions[activeCodeTab], activeCodeTab)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors"
                >
                  {copiedLang === activeCodeTab ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              <div className="bg-[#0d1117] p-5 overflow-x-auto">
                <pre className="text-xs font-mono text-slate-100 leading-relaxed">
                  <code>{result.codeSolutions[activeCodeTab]}</code>
                </pre>
              </div>
            </div>
          )}

          {/* Edge Cases and Tips */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.edgeCases && (
              <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                  Critical Edge Cases
                </h4>
                <ul className="list-disc list-inside space-y-1 text-xs text-slate-600">
                  {result.edgeCases.map((ec: string, i: number) => (
                    <li key={i}>{ec}</li>
                  ))}
                </ul>
              </div>
            )}

            {result.interviewTips && (
              <div className="bg-amber-50/40 rounded-2xl border border-amber-200 p-5 space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900">
                  Interviewer Communication Strategy
                </h4>
                <ul className="list-disc list-inside space-y-1 text-xs text-amber-950">
                  {result.interviewTips.map((tip: string, i: number) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

        </div>
      )}

    </div>
  );
};
