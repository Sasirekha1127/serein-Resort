import express from 'express';
import {
    registerUser,
    loginUser,
    getUserProfile,
    updateUserProfile,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// POST /api/auth/register  — public
router.post('/register', registerUser);

// POST /api/auth/login  — public
router.post('/login', loginUser);

// GET  /api/auth/profile  — protected (fetch latest user data from DB)
router.get('/profile', protect, getUserProfile);

// PUT  /api/auth/profile  — protected (update user data in DB)
router.put('/profile', protect, updateUserProfile);

export default router;
