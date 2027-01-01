import { GoogleGenAI } from '@google/genai';

const RESPONSE_SCHEMA = {
    type: 'object',
    properties: {
        overallSummary: { type: 'string' },
        sectionSuggestions: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    section: { type: 'string' },
                    issue: { type: 'string' },
                    recommendation: { type: 'string' },
                },
                required: ['section', 'issue', 'recommendation'],
            },
        },
        bulletRewrites: {
            type: 'array',
            items: {
                type: 'object',
                properties: {
                    original: { type: 'string' },
                    improved: { type: 'string' },
                    reason: { type: 'string' },
                },
                required: ['original', 'improved', 'reason'],
            },
        },
        atsFormattingTips: {
            type: 'array',
            items: { type: 'string' },
        },
    },
    required: ['overallSummary', 'sectionSuggestions', 'bulletRewrites', 'atsFormattingTips'],
};

function buildFallbackSuggestions(atsResult) {
    return {
        overallSummary: `Your resume scored ${atsResult.atsScore}/100 with ${atsResult.matchedKeywords.length} matched keywords and ${atsResult.missingKeywords.length} missing keywords.`,
        sectionSuggestions: atsResult.missingKeywords.length
            ? [
                {
                    section: 'Skills & Experience',
                    issue: 'Several job description keywords are absent from your resume.',
                    recommendation: `Naturally incorporate relevant skills you actually possess from: ${atsResult.missingKeywords.slice(0, 8).join(', ')}.`,
                },
            ]
            : [],
        bulletRewrites: [],
        atsFormattingTips: [
            'Use standard headings (Experience, Skills, Education, Projects).',
            'Quantify achievements with %, latency reductions, or user counts.',
            'Avoid multi-column tables or embedded graphics that break ATS parsers.',
        ],
    };
}

export async function generateAiSuggestions({ resumeText, jobDescription, atsResult }) {
    if (!process.env.GEMINI_API_KEY) {
        return buildFallbackSuggestions(atsResult);
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

        const prompt = `
You are an expert Technical Recruiter and ATS Optimization Coach.
Analyze the candidate's resume against the job description and deterministic ATS report below.

Rules:
- NEVER invent fake degrees, companies, tools, or metrics the candidate did not mention.
- If suggesting metrics in a bullet rewrite, use clear placeholders like [X%] only when prompting the candidate to fill in real numbers.
- Keep recommendations concise, actionable, and tailored to the missing keywords.

ATS Score: ${atsResult.atsScore}/100
Breakdown: ${JSON.stringify(atsResult.breakdown)}
Matched Keywords: ${atsResult.matchedKeywords.join(', ')}
Missing Keywords: ${atsResult.missingKeywords.slice(0, 20).join(', ')}

--- JOB DESCRIPTION ---
${jobDescription.slice(0, 6000)}

--- RESUME TEXT ---
${resumeText.slice(0, 10000)}
`;

        const response = await ai.models.generateContent({
            model: process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: RESPONSE_SCHEMA,
            },
        });

        return JSON.parse(response.text);
    } catch (err) {
        console.error('AI Advisor failed, returning fallback:', err.message);
        return buildFallbackSuggestions(atsResult);
    }
}