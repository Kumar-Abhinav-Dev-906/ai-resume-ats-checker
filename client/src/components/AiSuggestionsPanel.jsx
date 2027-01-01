import { useState } from 'react';
import { Sparkles, ArrowRight, Copy, Check, Wrench, FileCheck2, PenLine } from 'lucide-react';

export default function AiSuggestionsPanel({ aiSuggestions }) {
  const [tab, setTab] = useState('all');
  const [copiedIdx, setCopiedIdx] = useState(null);

  if (!aiSuggestions) return null;

  const copyBullet = async (text, idx) => {
    await navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1800);
  };

  const tabs = [
    { id: 'all', label: 'All Insights' },
    { id: 'sections', label: `Section Fixes (${aiSuggestions.sectionSuggestions?.length || 0})` },
    { id: 'bullets', label: `Bullet Rewrites (${aiSuggestions.bulletRewrites?.length || 0})` },
    { id: 'formatting', label: `ATS Tips (${aiSuggestions.atsFormattingTips?.length || 0})` },
  ];

  const showSections = tab === 'all' || tab === 'sections';
  const showBullets = tab === 'all' || tab === 'bullets';
  const showTips = tab === 'all' || tab === 'formatting';

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/95 backdrop-blur-xl p-5 sm:p-6 md:p-8 shadow-sm shadow-slate-200/70 space-y-6 animate-fade-in-up">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-200/80">
            <Sparkles className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900">AI Improvement Studio</h3>
            <p className="text-xs text-slate-500">Tailored fixes based on your exact JD gaps</p>
          </div>
        </div>

        {/* Segmented Light Tabs */}
        <div className="flex flex-wrap gap-1 rounded-xl bg-slate-100 p-1 border border-slate-200/70">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] sm:text-xs font-semibold transition cursor-pointer ${
                tab === t.id
                  ? 'bg-white text-indigo-700 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Executive Summary */}
      <div className="rounded-2xl border border-indigo-200/80 bg-indigo-50/70 p-4 text-sm text-slate-700 leading-relaxed break-words">
        {aiSuggestions.overallSummary}
      </div>

      {/* Section Fixes */}
      {showSections && aiSuggestions.sectionSuggestions?.length > 0 && (
        <div className="space-y-3">
          <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Wrench className="w-4 h-4 text-amber-500" /> Section-by-Section Fixes
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {aiSuggestions.sectionSuggestions.map((item, idx) => (
              <div
                key={idx}
                className="min-w-0 rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 space-y-2 transition hover:bg-white hover:shadow-xs"
              >
                <span className="inline-block rounded-md bg-indigo-50 border border-indigo-200/70 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                  {item.section}
                </span>
                <p className="text-xs font-medium text-rose-600 leading-relaxed break-words">{item.issue}</p>
                <p className="text-sm text-slate-700 leading-relaxed break-words">{item.recommendation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bullet Rewrites */}
      {showBullets && aiSuggestions.bulletRewrites?.length > 0 && (
        <div className="space-y-3">
          <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <PenLine className="w-4 h-4 text-emerald-600" /> Suggested Bullet Rewrites
          </h4>
          <div className="space-y-3">
            {aiSuggestions.bulletRewrites.map((b, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 space-y-2.5 transition hover:bg-white hover:shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="min-w-0 flex-1 text-xs text-slate-500 line-through break-words">{b.original}</p>
                  <button
                    type="button"
                    onClick={() => copyBullet(b.improved, idx)}
                    className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-slate-700 shadow-2xs transition cursor-pointer"
                  >
                    {copiedIdx === idx ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-600" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3 text-slate-500" /> Copy
                      </>
                    )}
                  </button>
                </div>
                <div className="flex items-start gap-2 text-sm text-emerald-700 font-medium">
                  <ArrowRight className="w-4 h-4 mt-0.5 shrink-0 text-emerald-600" />
                  <span className="min-w-0 break-words">{b.improved}</span>
                </div>
                <p className="text-xs text-slate-500 pl-6 break-words">{b.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Formatting Checklist */}
      {showTips && aiSuggestions.atsFormattingTips?.length > 0 && (
        <div className="space-y-2.5">
          <h4 className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <FileCheck2 className="w-4 h-4 text-cyan-600" /> ATS Formatting Checklist
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {aiSuggestions.atsFormattingTips.map((tip, i) => (
              <li
                key={i}
                className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 text-xs text-slate-700 break-words"
              >
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-cyan-600 shrink-0" />
                <span className="min-w-0">{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
