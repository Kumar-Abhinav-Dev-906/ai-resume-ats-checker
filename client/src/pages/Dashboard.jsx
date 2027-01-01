import { useEffect, useRef, useState } from 'react';
import {
    UploadCloud, FileText, LogOut, Loader2, Sparkles, X, History, Trash2,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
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
            .catch(() => { });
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

    return (
        <div className="relative min-h-screen bg-[#070B14] text-slate-100">
            {/* Subtle Background Glow */}
            <div className="pointer-events-none fixed inset-x-0 top-0 h-80 bg-gradient-to-b from-indigo-600/10 via-violet-600/5 to-transparent" />

            {/* Sticky Glass Header */}
            <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070B14]/80 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/25">
                            <Sparkles className="w-4 h-4 text-white" />
                        </div>
                        <span className="font-bold tracking-tight text-white">ATS Pulse</span>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="hidden sm:flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500/20 text-[11px] font-bold text-indigo-300">
                                {initials}
                            </span>
                            <span className="text-xs font-medium text-slate-200">{user?.name}</span>
                        </div>
                        <button
                            onClick={logout}
                            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 px-3 py-2 text-xs font-medium text-slate-300 hover:text-white transition cursor-pointer"
                        >
                            <LogOut className="w-3.5 h-3.5" /> Logout
                        </button>
                    </div>
                </div>
            </header>

            <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
                {/* Analyzer Input Card */}
                <form
                    onSubmit={handleAnalyze}
                    className="rounded-3xl border border-white/10 bg-slate-900/60 backdrop-blur-xl p-6 md:p-8 shadow-2xl space-y-6"
                >
                    <div className="grid lg:grid-cols-2 gap-6">
                        {/* Drag & Drop Upload */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-semibold text-white">1. Upload Resume</label>
                                <span className="text-xs text-slate-400">PDF or DOCX • Max 5 MB</span>
                            </div>

                            <div
                                onClick={() => fileInputRef.current?.click()}
                                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={handleDrop}
                                className={`relative flex flex-col items-center justify-center h-60 rounded-2xl border-2 border-dashed p-6 text-center transition cursor-pointer ${isDragging
                                        ? 'border-indigo-400 bg-indigo-500/10'
                                        : file
                                            ? 'border-emerald-500/40 bg-emerald-500/5'
                                            : 'border-white/15 bg-slate-950/60 hover:border-indigo-500/50 hover:bg-slate-950/90'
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
                                    <div className="flex flex-col items-center space-y-2">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                                            <FileText className="w-6 h-6" />
                                        </div>
                                        <p className="text-sm font-semibold text-white max-w-xs truncate">{file.name}</p>
                                        <p className="text-xs text-slate-400">{(file.size / 1024).toFixed(1)} KB</p>
                                        <button
                                            type="button"
                                            onClick={clearFile}
                                            className="mt-1 inline-flex items-center gap-1 rounded-lg bg-white/10 hover:bg-rose-500/20 px-3 py-1 text-xs text-slate-200 hover:text-rose-300 transition"
                                        >
                                            <X className="w-3.5 h-3.5" /> Remove file
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-2">
                                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white/5 text-indigo-400">
                                            <UploadCloud className="w-6 h-6" />
                                        </div>
                                        <p className="text-sm font-medium text-slate-200">
                                            Drag & drop your resume here, or <span className="text-indigo-400">browse</span>
                                        </p>
                                        <p className="text-xs text-slate-500">Text-based PDF or Word (.docx) recommended</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Job Description Textarea */}
                        <div className="space-y-2">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-semibold text-white">2. Job Description</label>
                                <div className="flex items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={() => setJobDescription(SAMPLE_JD)}
                                        className="text-xs text-indigo-400 hover:text-indigo-300 cursor-pointer"
                                    >
                                        Use sample JD
                                    </button>
                                    {jobDescription && (
                                        <button
                                            type="button"
                                            onClick={() => setJobDescription('')}
                                            className="text-xs text-slate-400 hover:text-rose-300 inline-flex items-center gap-1 cursor-pointer"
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
                                className="w-full h-60 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 focus:outline-none resize-none transition"
                            />
                            <div className="flex justify-end text-[11px] text-slate-500">
                                {jobDescription.trim().length} characters
                            </div>
                        </div>
                    </div>

                    {error && (
                        <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                            {error}
                        </div>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                        <p className="text-xs text-slate-400">
                            Combines deterministic keyword matching with Gemini AI resume coaching.
                        </p>
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-60 text-sm font-semibold text-white shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition cursor-pointer"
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
                    <div className="space-y-6 animate-fadeIn">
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

                {/* Recent Scans */}
                {history.length > 0 && (
                    <section className="rounded-3xl border border-white/10 bg-slate-900/50 p-6">
                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-4">
                            <History className="w-4 h-4 text-indigo-400" />
                            <h3>Recent Scans</h3>
                        </div>
                        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                            {history.map((scan) => {
                                const isSelected = result?.scanId === scan._id || result?._id === scan._id;
                                return (
                                    <button
                                        key={scan._id}
                                        type="button"
                                        onClick={() => setResult(scan)}
                                        className={`text-left rounded-2xl border p-4 transition cursor-pointer ${isSelected
                                                ? 'border-indigo-500/50 bg-indigo-500/10'
                                                : 'border-white/10 bg-slate-950/60 hover:border-white/20 hover:bg-slate-900'
                                            }`}
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="text-sm font-semibold text-white truncate">{scan.fileName}</p>
                                            <span
                                                className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${scan.atsScore >= 75
                                                        ? 'bg-emerald-500/15 text-emerald-300'
                                                        : scan.atsScore >= 50
                                                            ? 'bg-amber-500/15 text-amber-300'
                                                            : 'bg-rose-500/15 text-rose-300'
                                                    }`}
                                            >
                                                {scan.atsScore}/100
                                            </span>
                                        </div>
                                        <p className="text-xs text-slate-400 truncate mt-1.5">{scan.jobSnippet}...</p>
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