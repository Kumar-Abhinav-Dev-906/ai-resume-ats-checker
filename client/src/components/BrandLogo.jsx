export default function BrandLogo({ size = 'md', showSubtitle = false }) {
  const iconBox = size === 'lg' ? 'h-11 w-11 rounded-2xl' : 'h-9 w-9 rounded-xl';
  const iconSize = size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';
  const titleSize = size === 'lg' ? 'text-xl' : 'text-lg';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className="relative flex items-center justify-center shrink-0">
        {/* Soft AI Pulse halo */}
        <span
          aria-hidden="true"
          className={`absolute inset-0 ${iconBox} bg-indigo-500/30 animate-pulse-ring`}
        />
        <div
          className={`relative ${iconBox} bg-gradient-to-br from-indigo-600 via-violet-600 to-cyan-500 flex items-center justify-center shadow-md shadow-indigo-500/25`}
        >
          {/* Custom Resume + AI Pulse waveform SVG */}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className={`${iconSize} text-white`}
            aria-hidden="true"
          >
            <path
              d="M7 3.75h6.75L18.5 8.5v11.25A1.5 1.5 0 0 1 17 21.25H7a1.5 1.5 0 0 1-1.5-1.5V5.25A1.5 1.5 0 0 1 7 3.75Z"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
            <path
              d="M13.5 3.75V8.5h5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M7.75 14h2.1l1.25-2.75 1.85 5 1.3-2.25h2"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        {/* Live status dot */}
        <span
          aria-hidden="true"
          className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-white"
        />
      </div>

      <div className="leading-tight">
        <div className="flex items-center gap-1.5">
          <span className={`${titleSize} font-bold tracking-tight text-slate-900`}>
            ATS{' '}
            <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              Pulse
            </span>
          </span>
          <span className="rounded-full bg-indigo-50 border border-indigo-200/80 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-indigo-600">
            AI
          </span>
        </div>
        {showSubtitle && (
          <p className="text-[11px] font-medium text-slate-500">Smart Resume Optimizer</p>
        )}
      </div>
    </div>
  );
}
