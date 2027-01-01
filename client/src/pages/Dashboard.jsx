import { useEffect, useRef, useState } from 'react';
import {
  UploadCloud, FileText, LogOut, Loader2, Sparkles, X, History, Trash2, Clock,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import BrandLogo from '../components/BrandLogo';
import ScoreGauge from '../components/ScoreGauge';
import KeywordChips from '../components/KeywordChips';
import AiSuggestionsPanel from '../components/AiSuggestionsPanel';

const SAMPLE_JD = `Senior Full Stack MERN Engineer
Requirements:
- 3+ years of experience with React, Node.js, Express, and MongoDB
- Strong TypeScript, JavaScript, REST API design, and JWT authentication
- Experience with Tailwind CSS, Redux Toolkit, and unit testing (Jest)
- Familiarity with Docker, CI/CD pipelines, and AWS`;

export default function Dashboard() {
  const { user, logout } = useAuth();
  const fileInputRef = useRef(null);

  const [file, setFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    api
      .get('/ats/history', { signal: controller.signal })
      .then((data) => setHistory(data.scans || []))
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const validateAndSetFile = (selected) => {
    if (!selected) return;
    const name = selected.name.toLowerCase();
    if (!name.endsWith('.pdf') && !name.endsWith('.docx')) {
      setError('Invalid file format. Please upload a .pdf or .docx resume.');
      return;
    }
    if (selected.size > 5 * 1024 * 1024) {
      setError('File is too large. Maximum allowed size is 5 MB.');
      return;
    }
    setError('');
    setFile(selected);
  };

  const clearFile = (e) => {
    e.stopPropagation();
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    validateAndSetFile(droppedFile);
  };

  const handleAnalyze = async (e) => {
    e.preventDefault();
    if (!file) return setError('Please upload your resume (.pdf or .docx).');
    if (jobDescription.trim().length < 50) {
      return setError('Please paste a job description (at least 50 characters).');
    }

    setError('');
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append('resume', file);
      formData.append('jobDescription', jobDescription);

      const data = await api.post('/ats/analyze', formData);
      setResult(data);

      const histData = await api.get('/ats/history');
      setHistory(histData.scans || []);
    } catch (err) {
      setError(err.message || 'Analysis failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U';

  const fileExt = file?.name?.split('.').pop()?.toUpperCase() || '';

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#F8FAFC] text-slate-900">
      {/* Subtle Light Ambient Gradient */}
      <div className="pointer-events-none fixed inset-x-0 top-0 h-80 bg-gradient-to-b from-indigo-100/60 via-cyan-50/30 to-transparent" />

      {/* Sticky Light Glass Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <BrandLogo size="sm" />

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <div className="hidden sm:flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-[11px] font-bold text-indigo-700">
                {initials}
              </span>
              <span className="text-xs font-semibold text-slate-700 max-w-[140px] truncate">
                {user?.name}
              </span>
            </div>
            <button
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 shadow-2xs transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-8">
        {/* Analyzer Input Card */}
        <form
          onSubmit={handleAnalyze}
          className="rounded-3xl border border-slate-200/80 bg-white/95 backdrop-blur-xl p-5 sm:p-6 md:p-8 shadow-sm shadow-slate-200/70 space-y-6 animate-fade-in-up"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Drag & Drop Upload (min-w-0 prevents long filenames from overflowing grid) */}
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-semibold text-slate-900">1. Upload Resume</label>
                <span className="text-xs font-medium text-slate-400">PDF or DOCX • Max 5 MB</span>
              </div>

              <div
                onClick={() => fileInputRef.current?.click()}
                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                className={`relative w-full overflow-hidden flex flex-col items-center justify-center min-h-[13.5rem] sm:h-60 rounded-2xl border-2 border-dashed p-5 sm:p-6 text-center transition-all duration-200 cursor-pointer ${
                  isDragging
                    ? 'border-indigo-500 bg-indigo-50/70 scale-[1.01]'
                    : file
                    ? 'border-emerald-300 bg-emerald-50/50'
                    : 'border-slate-200 bg-slate-50/80 hover:border-indigo-300 hover:bg-indigo-50/30'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx"
                  className="hidden"
                  onChange={(e) => validateAndSetFile(e.target.files?.[0])}
                />

                {file ? (
                  <div className="w-full min-w-0 flex flex-col items-center space-y-2.5 animate-fade-in-up">
                    <div className="flex items-center gap-2">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 shadow-2xs">
                        <FileText className="w-5 h-5" />
                      </div>
                      {fileExt && (
                        <span className="rounded-lg bg-emerald-100/80 border border-emerald-200 px-2 py-0.5 text-[11px] font-bold text-emerald-800">
                          {fileExt}
                        </span>
                      )}
                    </div>
                    <p
                      className="w-full max-w-full px-2 text-sm font-semibold text-slate-900 break-all sm:break-words line-clamp-2 text-center"
                      title={file.name}
                    >
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-500">{(file.size / 1024).toFixed(1)} KB</p>
                    <button
                      type="button"
                      onClick={clearFile}
                      className="mt-1 inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white hover:bg-rose-50 hover:border-rose-200 px-3 py-1 text-xs font-medium text-slate-600 hover:text-rose-600 shadow-2xs transition cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" /> Remove file
                    </button>
                  </div>
                ) : (
                  <div className="space-y-2 max-w-xs">
                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 border border-indigo-100 text-indigo-600">
                      <UploadCloud className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-medium text-slate-700">
                      Drag & drop your resume here, or{' '}
                      <span className="font-semibold text-indigo-600">browse</span>
                    </p>
                    <p className="text-xs text-slate-400">Text-based PDF or Word (.docx) recommended</p>
                  </div>
                )}
              </div>
            </div>

            {/* Job Description Textarea */}
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="text-sm font-semibold text-slate-900">2. Job Description</label>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setJobDescription(SAMPLE_JD)}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-500 transition cursor-pointer"
                  >
                    Use sample JD
                  </button>
                  {jobDescription && (
                    <button
                      type="button"
                      onClick={() => setJobDescription('')}
                      className="text-xs font-medium text-slate-400 hover:text-rose-600 inline-flex items-center gap-1 transition cursor-pointer"
                    >
                      <Trash2 className="w-3 h-3" /> Clear
                    </button>
                  )}
                </div>
              </div>

              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the full job description (responsibilities, required skills, qualifications)..."
                className="w-full h-52 sm:h-60 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 focus:outline-none resize-none transition"
              />
              <div className="flex justify-end text-[11px] font-medium text-slate-400">
                {jobDescription.trim().length} characters
              </div>
            </div>
          </div>

          {error && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 animate-fade-in-up">
              {error}
            </div>
          )}

          {/* Subtle Animated Progress Bar While Scanning */}
          {loading && (
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-indigo-100">
              <div className="h-full w-1/2 rounded-full bg-gradient-to-r from-indigo-600 via-violet-500 to-cyan-500 animate-scan-shimmer" />
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <p className="text-xs text-slate-500">
              Combines deterministic keyword matching with Gemini AI resume coaching.
            </p>
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 active:scale-[0.99] disabled:opacity-60 text-sm font-semibold text-white shadow-md shadow-indigo-500/25 flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Parsing & Scoring with AI...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Get ATS Score
                </>
              )}
            </button>
          </div>
        </form>

        {/* Results Bento View */}
        {result && (
          <div className="space-y-6">
            <ScoreGauge
              score={result.atsScore}
              breakdown={result.breakdown}
              checks={result.checks}
              fileName={result.fileName}
            />
            <KeywordChips matched={result.matchedKeywords} missing={result.missingKeywords} />
            <AiSuggestionsPanel aiSuggestions={result.aiSuggestions} />
          </div>
        )}

        {/* Recent Scans (fully responsive grid + overflow-safe cards) */}
        {history.length > 0 && (
          <section className="rounded-3xl border border-slate-200/80 bg-white/90 backdrop-blur-xl p-5 sm:p-6 shadow-sm shadow-slate-200/60 animate-fade-in-up">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <History className="w-4 h-4 text-indigo-600 shrink-0" />
                <h3>Recent Scans</h3>
              </div>
              <span className="rounded-full bg-slate-100 border border-slate-200/80 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                {history.length} saved
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {history.map((scan) => {
                const isSelected = result?.scanId === scan._id || result?._id === scan._id;
                const scoreStyle =
                  scan.atsScore >= 75
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    : scan.atsScore >= 50
                    ? 'bg-amber-50 text-amber-700 border-amber-200'
                    : 'bg-rose-50 text-rose-700 border-rose-200';

                return (
                  <button
                    key={scan._id}
                    type="button"
                    onClick={() => setResult(scan)}
                    className={`w-full min-w-0 overflow-hidden text-left rounded-2xl border p-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md cursor-pointer ${
                      isSelected
                        ? 'border-indigo-400 bg-indigo-50/70 shadow-sm shadow-indigo-100'
                        : 'border-slate-200/80 bg-slate-50/70 hover:bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2.5 w-full min-w-0">
                      <p
                        className="min-w-0 flex-1 text-sm font-semibold text-slate-900 truncate"
                        title={scan.fileName}
                      >
                        {scan.fileName}
                      </p>
                      <span
                        className={`shrink-0 rounded-full border px-2.5 py-0.5 text-xs font-bold ${scoreStyle}`}
                      >
                        {scan.atsScore}/100
                      </span>
                    </div>

                    <p className="w-full text-xs text-slate-500 line-clamp-2 break-words mt-2 leading-relaxed">
                      {scan.jobSnippet}...
                    </p>

                    <div className="mt-3 pt-2.5 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {scan.createdAt
                          ? new Date(scan.createdAt).toLocaleDateString(undefined, {
                              month: 'short',
                              day: 'numeric',
                            })
                          : 'Saved'}
                      </span>
                      <span className="font-medium text-slate-500">
                        {scan.matchedKeywords?.length || 0} matched • {scan.missingKeywords?.length || 0} missing
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
