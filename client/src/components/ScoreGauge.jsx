import { Check, X } from 'lucide-react';

export default function ScoreGauge({ score, breakdown, checks, fileName }) {
    const radius = 58;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (score / 100) * circumference;

    const status =
        score >= 75
            ? { label: 'Strong ATS Match', badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30', text: 'text-emerald-400', grad: ['#34d399', '#10b981'] }
            : score >= 50
                ? { label: 'Moderate Match — Tailor Further', badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30', text: 'text-amber-400', grad: ['#fbbf24', '#f59e0b'] }
                : { label: 'Low Match — Major Gaps', badge: 'bg-rose-500/15 text-rose-300 border-rose-500/30', text: 'text-rose-400', grad: ['#fb7185', '#e11d48'] };

    const pillars = [
        { label: 'Keyword Match', weight: '50%', value: breakdown?.keywordScore ?? 0, bar: 'from-indigo-500 to-cyan-400' },
        { label: 'Semantic Alignment', weight: '20%', value: breakdown?.similarityScore ?? 0, bar: 'from-violet-500 to-indigo-400' },
        { label: 'Structure & Contact', weight: '15%', value: breakdown?.structureScore ?? 0, bar: 'from-emerald-500 to-teal-400' },
        { label: 'Quantifiable Impact', weight: '15%', value: breakdown?.impactScore ?? 0, bar: 'from-amber-500 to-orange-400' },
    ];

    return (
        <div className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-6 md:p-8 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                    <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">ATS Report</p>
                    {fileName && <h2 className="text-lg font-semibold text-white mt-0.5">{fileName}</h2>}
                </div>
                <span className={`px-3.5 py-1 rounded-full text-xs font-semibold border ${status.badge}`}>
                    {status.label}
                </span>
            </div>

            <div className="grid md:grid-cols-12 gap-8 items-center">
                {/* SVG Ring */}
                <div className="md:col-span-4 flex flex-col items-center justify-center">
                    <div className="relative w-40 h-40 flex items-center justify-center">
                        <svg className="w-40 h-40 -rotate-90" viewBox="0 0 144 144">
                            <defs>
                                <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor={status.grad[0]} />
                                    <stop offset="100%" stopColor={status.grad[1]} />
                                </linearGradient>
                            </defs>
                            <circle cx="72" cy="72" r={radius} stroke="rgba(255,255,255,0.08)" strokeWidth="11" fill="transparent" />
                            <circle
                                cx="72"
                                cy="72"
                                r={radius}
                                stroke="url(#scoreGrad)"
                                strokeWidth="11"
                                fill="transparent"
                                strokeLinecap="round"
                                strokeDasharray={circumference}
                                strokeDashoffset={offset}
                                className="transition-all duration-700 ease-out"
                            />
                        </svg>
                        <div className="absolute text-center">
                            <span className={`text-4xl font-extrabold tracking-tight ${status.text}`}>{score}</span>
                            <span className="block text-xs font-medium text-slate-400 mt-0.5">out of 100</span>
                        </div>
                    </div>
                </div>

                {/* Breakdown Bars */}
                <div className="md:col-span-8 space-y-4">
                    {pillars.map((p) => (
                        <div key={p.label}>
                            <div className="flex justify-between items-center text-xs mb-1.5">
                                <span className="text-slate-200 font-medium">
                                    {p.label} <span className="text-slate-500">({p.weight})</span>
                                </span>
                                <span className="font-bold text-white">{p.value}%</span>
                            </div>
                            <div className="h-2.5 w-full rounded-full bg-white/5 overflow-hidden">
                                <div
                                    className={`h-full rounded-full bg-gradient-to-r ${p.bar} transition-all duration-700`}
                                    style={{ width: `${p.value}%` }}
                                />
                            </div>
                        </div>
                    ))}

                    {/* Hygiene Pills (shown on live scans) */}
                    {checks && (
                        <div className="pt-3 flex flex-wrap gap-2">
                            <CheckPill label="Email" ok={checks.hasEmail} />
                            <CheckPill label="Phone" ok={checks.hasPhone} />
                            <CheckPill label="Portfolio / Links" ok={checks.hasLinks} />
                            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300">
                                {checks.wordCount} words
                            </span>
                            <span className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-slate-300">
                                {checks.metricsCount} metrics detected
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

function CheckPill({ label, ok }) {
    return (
        <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border ${ok
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/20 text-rose-300'
                }`}
        >
            {ok ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
            {label}
        </span>
    );
}