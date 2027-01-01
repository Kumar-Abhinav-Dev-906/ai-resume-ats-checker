import { useState } from 'react';
import { CheckCircle2, AlertTriangle, Search, Copy, Check } from 'lucide-react';

export default function KeywordChips({ matched = [], missing = [] }) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const q = query.trim().toLowerCase();
  const filteredMatched = q ? matched.filter((k) => k.toLowerCase().includes(q)) : matched;
  const filteredMissing = q ? missing.filter((k) => k.toLowerCase().includes(q)) : missing;

  const copyMissing = async () => {
    if (!missing.length) return;
    await navigator.clipboard.writeText(missing.join(', '));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4 animate-fade-in-up">
      {/* Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 sm:max-w-sm">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter keywords..."
            className="w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 py-2 text-sm text-slate-900 placeholder:text-slate-400 shadow-xs focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none transition"
          />
        </div>

        {missing.length > 0 && (
          <button
            type="button"
            onClick={copyMissing}
            className="inline-flex items-center justify-center gap-1.5 self-start sm:self-auto rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 shadow-xs transition cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
            {copied ? 'Copied missing keywords!' : 'Copy Missing Keywords'}
          </button>
        )}
      </div>

      {/* Bento Keyword Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="min-w-0 rounded-3xl border border-emerald-200/80 bg-white/95 backdrop-blur-xl p-5 sm:p-6 shadow-sm shadow-slate-200/60 transition-all duration-300 hover:shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <h3>Matched Keywords</h3>
            </div>
            <span className="rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
              {filteredMatched.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {filteredMatched.length ? (
              filteredMatched.map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80 break-all"
                >
                  {kw}
                </span>
              ))
            ) : (
              <p className="text-sm text-slate-400">No matching keywords found for this filter.</p>
            )}
          </div>
        </div>

        <div className="min-w-0 rounded-3xl border border-rose-200/80 bg-white/95 backdrop-blur-xl p-5 sm:p-6 shadow-sm shadow-slate-200/60 transition-all duration-300 hover:shadow-md">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-rose-700 font-semibold text-sm">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
              <h3>Missing Keywords</h3>
            </div>
            <span className="rounded-full bg-rose-50 border border-rose-200 px-2.5 py-0.5 text-xs font-bold text-rose-700">
              {filteredMissing.length}
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {filteredMissing.length ? (
              filteredMissing.map((kw) => (
                <span
                  key={kw}
                  className="px-3 py-1.5 rounded-xl text-xs font-medium bg-rose-50 text-rose-700 border border-rose-200/80 break-all"
                >
                  {kw}
                </span>
              ))
            ) : (
              <p className="text-sm text-slate-400">
                {missing.length === 0 ? 'All major JD keywords are covered!' : 'No missing keywords match this filter.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
