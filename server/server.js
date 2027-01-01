import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import atsRoutes from './routes/atsRoutes.js';

const app = express();

// Allow Vite dev ports + optional CLIENT_URL from .env
app.use(
    cors({
        origin: [
            'http://localhost:5173',
            'http://localhost:5174',
            process.env.CLIENT_URL,
        ].filter(Boolean),
    })
);

app.use(express.json());

app.get('/api/health', (req, res) => res.json({ ok: true }));
app.use('/api/auth', authRoutes);
app.use('/api/ats', atsRoutes);

// Catch upload & route errors cleanly as JSON
app.use((err, req, res, next) => {
    res.status(400).json({ message: err.message || 'Something went wrong.' });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});