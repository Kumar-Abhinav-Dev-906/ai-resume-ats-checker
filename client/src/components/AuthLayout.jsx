import { Sparkles, CheckCircle2, FileSearch, ShieldCheck } from 'lucide-react';

const HIGHLIGHTS = [
    { icon: FileSearch, text: 'Instant PDF & DOCX text extraction' },
    { icon: CheckCircle2, text: 'Weighted keyword & semantic ATS scoring' },
    { icon: Sparkles, text: 'AI-powered bullet rewrites tailored to each JD' },
    { icon: ShieldCheck, text: 'Private scan history saved to your account' },
];

export default function AuthLayout({ title, subtitle, children }) {
    return (
        <div className="relative min-h-screen overflow-hidden bg-[#070B14] flex items-center justify-center px-4 py-10">
            {/* Ambient radial glow */}
            <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-96 w-[46rem] rounded-full bg-indigo-600/20 blur-3xl" />
            <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl" />

            <div className="relative z-10 w-full max-w-5xl grid lg:grid-cols-12 gap-8 items-center">
                {/* Left Branding Panel */}
                <div className="hidden lg:block lg:col-span-6 space-y-6 pr-6">
                    <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3.5 py-1.5 text-xs font-medium text-indigo-300">
                        <Sparkles className="w-3.5 h-3.5" />
                        AI-Powered ATS Intelligence
                    </div>

                    <h1 className="text-4xl font-bold tracking-tight text-white leading-tight">
                        Beat Applicant Tracking Systems before a recruiter ever sees your CV.
                    </h1>
                    <p className="text-slate-400 text-base leading-relaxed">
                        Upload your resume, paste any job description, and get an explainable ATS score,
                        missing skill gaps, and tailored bullet-point upgrades in seconds.
                    </p>

                    <div className="space-y-3 pt-2">
                        {HIGHLIGHTS.map(({ icon: Icon, text }) => (
                            <div key={text} className="flex items-center gap-3 text-sm text-slate-300">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/5 border border-white/10 text-indigo-400">
                                    <Icon className="w-4 h-4" />
                                </div>
                                <span>{text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Glass Form Card */}
                <div className="lg:col-span-6">
                    <div className="rounded-3xl border border-white/10 bg-slate-900/70 backdrop-blur-xl p-8 shadow-2xl shadow-black/40">
                        <div className="mb-6">
                            <h2 className="text-2xl font-bold text-white">{title}</h2>
                            <p className="text-sm text-slate-400 mt-1">{subtitle}</p>
                        </div>
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}