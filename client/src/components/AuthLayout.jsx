import { Sparkles, CheckCircle2, FileSearch, ShieldCheck } from 'lucide-react';
import BrandLogo from './BrandLogo';

const HIGHLIGHTS = [
  { icon: FileSearch, text: 'Instant PDF & DOCX text extraction' },
  { icon: CheckCircle2, text: 'Weighted keyword & semantic ATS scoring' },
  { icon: Sparkles, text: 'AI-powered bullet rewrites tailored to each JD' },
  { icon: ShieldCheck, text: 'Private scan history saved to your account' },
];

export default function AuthLayout({ title, subtitle, children }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-br from-slate-50 via-indigo-50/40 to-cyan-50/50 flex items-center justify-center px-4 py-8 sm:py-12">
      {/* Ambient Soft Light Mesh */}
      <div className="pointer-events-none fixed -top-36 left-1/2 -translate-x-1/2 h-96 w-[44rem] rounded-full bg-indigo-200/45 blur-3xl animate-float-slow" />
      <div className="pointer-events-none fixed bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-200/40 blur-3xl" />
      <div className="pointer-events-none fixed top-1/3 -left-24 h-72 w-72 rounded-full bg-violet-200/35 blur-3xl" />

      <div className="relative z-10 w-full max-w-5xl grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Mobile & Tablet Visible Logo Header */}
        <div className="lg:hidden flex flex-col items-center text-center space-y-2 animate-fade-in-up">
          <BrandLogo size="lg" showSubtitle />
        </div>

        {/* Desktop Left Branding Panel */}
        <div className="hidden lg:block lg:col-span-6 space-y-6 pr-6 animate-fade-in-up">
          <BrandLogo size="lg" showSubtitle />

          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/80 backdrop-blur px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
            AI-Powered ATS Intelligence
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 leading-[1.15]">
            Beat Applicant Tracking Systems before a recruiter ever sees your CV.
          </h1>
          <p className="text-slate-600 text-base leading-relaxed">
            Upload your resume, paste any job description, and get an explainable ATS score,
            missing skill gaps, and tailored bullet-point upgrades in seconds.
          </p>

          <div className="space-y-3 pt-2">
            {HIGHLIGHTS.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-3 text-sm text-slate-700">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white border border-slate-200/90 text-indigo-600 shadow-xs">
                  <Icon className="w-4 h-4" />
                </div>
                <span className="font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Crisp Light Glass Card */}
        <div className="lg:col-span-6 w-full min-w-0 animate-fade-in-up">
          <div className="rounded-3xl border border-slate-200/80 bg-white/90 backdrop-blur-xl p-6 sm:p-8 shadow-xl shadow-slate-200/70">
            <div className="mb-6">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h2>
              <p className="text-sm text-slate-500 mt-1">{subtitle}</p>
            </div>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
