import mongoose from 'mongoose';

const scanSchema = new mongoose.Schema(
    {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
        fileName: { type: String, required: true },
        jobSnippet: { type: String, required: true },
        atsScore: { type: Number, required: true },
        breakdown: {
            keywordScore: Number,
            similarityScore: Number,
            structureScore: Number,
            impactScore: Number,
        },
        matchedKeywords: [String],
        missingKeywords: [String],
        aiSuggestions: {
            overallSummary: String,
            sectionSuggestions: [
                { section: String, issue: String, recommendation: String },
            ],
            bulletRewrites: [
                { original: String, improved: String, reason: String },
            ],
            atsFormattingTips: [String],
        },
    },
    { timestamps: true }
);

export default mongoose.model('Scan', scanSchema);