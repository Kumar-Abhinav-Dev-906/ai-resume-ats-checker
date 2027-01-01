import Scan from '../models/Scan.js';
import { extractResumeText } from '../utils/extractText.js';
import { calculateAtsScore } from '../utils/atsScorer.js';
import { generateAiSuggestions } from '../utils/aiAdvisor.js';

export async function analyzeResume(req, res) {
    try {
        const { jobDescription } = req.body;

        if (!req.file) {
            return res.status(400).json({ message: 'Please upload a resume (.pdf or .docx).' });
        }
        if (!jobDescription || jobDescription.trim().length < 50) {
            return res.status(400).json({
                message: 'Please paste a job description (at least 50 characters).',
            });
        }

        const resumeText = await extractResumeText(req.file);
        const atsResult = calculateAtsScore(resumeText, jobDescription);
        const aiSuggestions = await generateAiSuggestions({
            resumeText,
            jobDescription,
            atsResult,
        });

        const scan = await Scan.create({
            user: req.user._id,
            fileName: req.file.originalname,
            jobSnippet: jobDescription.trim().slice(0, 120),
            atsScore: atsResult.atsScore,
            breakdown: atsResult.breakdown,
            matchedKeywords: atsResult.matchedKeywords,
            missingKeywords: atsResult.missingKeywords,
            aiSuggestions,
        });

        res.json({
            scanId: scan._id,
            fileName: scan.fileName,
            ...atsResult,
            aiSuggestions,
        });
    } catch (err) {
        res.status(422).json({ message: err.message || 'Could not analyze resume.' });
    }
}

export async function getScanHistory(req, res) {
    try {
        const scans = await Scan.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .limit(10);
        res.json({ scans });
    } catch {
        res.status(500).json({ message: 'Failed to load scan history.' });
    }
}