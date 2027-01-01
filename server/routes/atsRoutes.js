import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { uploadResume } from '../middleware/uploadMiddleware.js';
import { analyzeResume, getScanHistory } from '../controllers/atsController.js';

const router = express.Router();

router.post('/analyze', protect, uploadResume.single('resume'), analyzeResume);
router.get('/history', protect, getScanHistory);

export default router;