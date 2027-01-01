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
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-6 md:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-indigo-300 font-semibold">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-500/15 border border-indigo-500/30">
                        <Sparkles className="w-4 h-4 text-indigo-400" />
                    </div>
                    <div>
                        <h3 className="text-base text-white">AI Improvement Studio</h3>
                        <p className="text-xs font-normal text-slate-400">Tailored fixes based on your exact JD gaps</p>
                    </div>
                </div>

                {/* Segmented Tabs */}
                <div className="flex flex-wrap gap-1.5 rounded-xl bg-slate-950/70 p-1 border border-white/10">
                    {tabs.map((t) => (
                        <button
                            key={t.id}
                            type="button"
                            onClick={() => setTab(t.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer ${tab === t.id
                                    ? 'bg-indigo-600 text-white shadow'
                                    : 'text-slate-400 hover:text-slate-200'
                                }`}
                        >
                            {t.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Executive Summary */}
            <div className="rounded-2xl border border-indigo-500/20 bg-indigo-500/5 p-4 text-sm text-slate-200 leading-relaxed">
                {aiSuggestions.overallSummary}
            </div>

            {/* Section Fixes */}
            {showSections && aiSuggestions.sectionSuggestions?.length > 0 && (
                <div className="space-y-3">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                        <Wrench className="w-4 h-4 text-amber-400" /> Section-by-Section Fixes
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                        {aiSuggestions.sectionSuggestions.map((item, idx) => (
                            <div key={idx} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 space-y-2">
                                <span className="inline-block rounded-md bg-indigo-500/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                                    {item.section}
                                </span>
                                <p className="text-xs text-rose-300 leading-relaxed">{item.issue}</p>
                                <p className="text-sm text-slate-200 leading-relaxed">{item.recommendation}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Bullet Rewrites */}
            {showBullets && aiSuggestions.bulletRewrites?.length > 0 && (
                <div className="space-y-3">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                        <PenLine className="w-4 h-4 text-emerald-400" /> Suggested Bullet Rewrites
                    </h4>
                    <div className="space-y-3">
                        {aiSuggestions.bulletRewrites.map((b, idx) => (
                            <div key={idx} className="rounded-2xl border border-white/10 bg-slate-950/60 p-4 space-y-2.5">
                                <div className="flex items-start justify-between gap-3">
                                    <p className="text-xs text-slate-400 line-through">{b.original}</p>
                                    <button
                                        type="button"
                                        onClick={() => copyBullet(b.improved, idx)}
                                        className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-white/5 hover:bg-white/10 px-2.5 py-1 text-[11px] text-slate-300 transition cursor-pointer"
                                    >
                                        {copiedIdx === idx ? (
                                            <>
                                                <Check className="w-3 h-3 text-emerald-400" /> Copied
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="w-3 h-3" /> Copy
                                            </>
                                        )}
                                    </button>
                                </div>
                                <div className="flex items-start gap-2 text-sm text-emerald-300 font-medium">
                                    <ArrowRight className="w-4 h-4 mt-0.5 shrink-0 text-emerald-400" />
                                    <span>{b.improved}</span>
                                </div>
                                <p className="text-xs text-slate-400 pl-6">{b.reason}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Formatting Checklist */}
            {showTips && aiSuggestions.atsFormattingTips?.length > 0 && (
                <div className="space-y-2.5">
                    <h4 className="flex items-center gap-2 text-sm font-semibold text-white">
                        <FileCheck2 className="w-4 h-4 text-cyan-400" /> ATS Formatting Checklist
                    </h4>
                    <ul className="grid sm:grid-cols-2 gap-2.5">
                        {aiSuggestions.atsFormattingTips.map((tip, i) => (
                            <li
                                key={i}
                                className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-slate-950/50 p-3 text-xs text-slate-300"
                            >
                                <span className="mt-0.5 h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                                <span>{tip}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );
}