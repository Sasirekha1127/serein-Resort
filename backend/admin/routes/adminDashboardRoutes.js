import express from 'express';
import { getDashboardStats } from '../controllers/adminDashboardController.js';
import { adminProtect } from '../middleware/adminAuthMiddleware.js';

const router = express.Router();

// GET /api/admin/dashboard
router.get('/dashboard', adminProtect, getDashboardStats);

export default router;
