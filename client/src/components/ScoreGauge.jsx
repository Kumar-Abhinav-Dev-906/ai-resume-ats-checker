import { Check, X } from 'lucide-react';

export default function ScoreGauge({ score, breakdown, checks, fileName }) {
  const radius = 58;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const status =
    score >= 75
      ? {
          label: 'Strong ATS Match',
          badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
          text: 'text-emerald-600',
          grad: ['#10b981', '#059669'],
        }
      : score >= 50
      ? {
          label: 'Moderate Match — Tailor Further',
          badge: 'bg-amber-50 text-amber-700 border-amber-200',
          text: 'text-amber-600',
          grad: ['#f59e0b', '#d97706'],
        }
      : {
          label: 'Low Match — Major Gaps',
          badge: 'bg-rose-50 text-rose-700 border-rose-200',
          text: 'text-rose-600',
          grad: ['#f43f5e', '#e11d48'],
        };

  const pillars = [
    { label: 'Keyword Match', weight: '50%', value: breakdown?.keywordScore ?? 0, bar: 'from-indigo-600 to-cyan-500' },
    { label: 'Semantic Alignment', weight: '20%', value: breakdown?.similarityScore ?? 0, bar: 'from-violet-600 to-indigo-500' },
    { label: 'Structure & Contact', weight: '15%', value: breakdown?.structureScore ?? 0, bar: 'from-emerald-500 to-teal-500' },
    { label: 'Quantifiable Impact', weight: '15%', value: breakdown?.impactScore ?? 0, bar: 'from-amber-500 to-orange-500' },
  ];

  return (
    <div className="rounded-3xl border border-slate-200/80 bg-white/95 backdrop-blur-xl p-5 sm:p-6 md:p-8 shadow-sm shadow-slate-200/70 transition-all duration-300 hover:shadow-md animate-fade-in-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div className="min-w-0 flex-1">
          <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">ATS Report</p>
          {fileName && (
            <h2
              className="text-base sm:text-lg font-semibold text-slate-900 mt-0.5 break-all sm:break-words"
              title={fileName}
            >
              {fileName}
            </h2>
          )}
        </div>
        <span className={`self-start sm:self-center shrink-0 px-3.5 py-1 rounded-full text-xs font-semibold border ${status.badge}`}>
          {status.label}
        </span>
      </div>

      <div className="grid md:grid-cols-12 gap-6 md:gap-8 items-center">
        {/* SVG Ring */}
        <div className="md:col-span-4 flex flex-col items-center justify-center">
          <div className="relative w-36 h-36 sm:w-40 sm:h-40 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90" viewBox="0 0 144 144">
              <defs>
                <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor={status.grad[0]} />
                  <stop offset="100%" stopColor={status.grad[1]} />
                </linearGradient>
              </defs>
              <circle cx="72" cy="72" r={radius} stroke="#E2E8F0" strokeWidth="11" fill="transparent" />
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
              <span className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${status.text}`}>
                {score}
              </span>
              <span className="block text-xs font-medium text-slate-400 mt-0.5">out of 100</span>
            </div>
          </div>
        </div>

        {/* Breakdown Bars */}
        <div className="md:col-span-8 min-w-0 space-y-4">
          {pillars.map((p) => (
            <div key={p.label}>
              <div className="flex justify-between items-center text-xs mb-1.5 gap-2">
                <span className="text-slate-700 font-medium truncate">
                  {p.label} <span className="text-slate-400">({p.weight})</span>
                </span>
                <span className="font-bold text-slate-900 shrink-0">{p.value}%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${p.bar} transition-all duration-700 ease-out`}
                  style={{ width: `${p.value}%` }}
                />
              </div>
            </div>
          ))}

          {/* Hygiene Pills (shown on live scans) */}
          {checks && (
            <div className="pt-2 flex flex-wrap gap-2">
              <CheckPill label="Email" ok={checks.hasEmail} />
              <CheckPill label="Phone" ok={checks.hasPhone} />
              <CheckPill label="Portfolio / Links" ok={checks.hasLinks} />
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/80 text-xs font-medium text-slate-600">
                {checks.wordCount} words
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-100 border border-slate-200/80 text-xs font-medium text-slate-600">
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
      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border ${
        ok
          ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
          : 'bg-rose-50 border-rose-200 text-rose-700'
      }`}
    >
      {ok ? <Check className="w-3 h-3" /> : <X className="w-3 h-3" />}
      {label}
    </span>
  );
}
