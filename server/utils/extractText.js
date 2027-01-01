import path from 'node:path';
import { PDFParse } from 'pdf-parse';
import mammoth from 'mammoth';

export async function extractResumeText(file) {
    const ext = path.extname(file.originalname).toLowerCase();
    let rawText = '';

    if (ext === '.pdf' || file.mimetype === 'application/pdf') {
        const parser = new PDFParse({ data: file.buffer });
        try {
            const result = await parser.getText();
            rawText = result.text || '';
        } finally {
            await parser.destroy();
        }
    } else if (ext === '.docx') {
        const result = await mammoth.extractRawText({ buffer: file.buffer });
        rawText = result.value || '';
    } else {
        throw new Error('Unsupported file format. Please upload a PDF or DOCX.');
    }

    const cleaned = rawText.replace(/\s+/g, ' ').trim();
    if (cleaned.length < 80) {
        throw new Error(
            'Could not extract enough text from this file. If it is a scanned image PDF, please upload a text-based PDF or DOCX.'
        );
    }

    return rawText.trim();
}