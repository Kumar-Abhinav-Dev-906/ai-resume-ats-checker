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
        <div className="space-y-4">
            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="relative flex-1 max-w-sm">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Filter keywords..."
                        className="w-full rounded-xl border border-white/10 bg-slate-900/70 pl-10 pr-4 py-2 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
                    />
                </div>

                {missing.length > 0 && (
                    <button
                        type="button"
                        onClick={copyMissing}
                        className="inline-flex items-center gap-1.5 self-start rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3.5 py-2 text-xs font-medium text-slate-200 transition cursor-pointer"
                    >
                        {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copied missing keywords!' : 'Copy Missing Keywords'}
                    </button>
                )}
            </div>

            {/* Bento Keyword Cards */}
            <div className="grid md:grid-cols-2 gap-6">
                <div className="rounded-3xl border border-emerald-500/20 bg-slate-900/60 backdrop-blur-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2 text-emerald-400 font-semibold text-sm">
                            <CheckCircle2 className="w-5 h-5" />
                            <h3>Matched Keywords</h3>
                        </div>
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-xs font-bold text-emerald-300">
                            {filteredMatched.length}
                        </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {filteredMatched.length ? (
                            filteredMatched.map((kw) => (
                                <span
                                    key={kw}
                                    className="px-3 py-1.5 rounded-xl text-xs font-medium bg-emerald-500/10 text-emerald-300 border border-emerald-500/20"
                                >
                                    {kw}
                                </span>
                            ))
                        ) : (
                            <p className="text-sm text-slate-500">No matching keywords found for this filter.</p>
                        )}
                    </div>
                </div>

                <div className="rounded-3xl border border-rose-500/20 bg-slate-900/60 backdrop-blur-xl p-6">
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2 text-rose-400 font-semibold text-sm">
                            <AlertTriangle className="w-5 h-5" />
                            <h3>Missing Keywords</h3>
                        </div>
                        <span className="rounded-full bg-rose-500/15 px-2.5 py-0.5 text-xs font-bold text-rose-300">
                            {filteredMissing.length}
                        </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        {filteredMissing.length ? (
                            filteredMissing.map((kw) => (
                                <span
                                    key={kw}
                                    className="px-3 py-1.5 rounded-xl text-xs font-medium bg-rose-500/10 text-rose-300 border border-rose-500/20"
                                >
                                    {kw}
                                </span>
                            ))
                        ) : (
                            <p className="text-sm text-slate-500">
                                {missing.length === 0 ? 'All major JD keywords are covered!' : 'No missing keywords match this filter.'}
                            </p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}