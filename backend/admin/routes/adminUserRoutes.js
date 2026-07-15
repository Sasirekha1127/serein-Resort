import express from 'express';
import { adminGetAllUsers } from '../controllers/adminUserController.js';
import { adminProtect } from '../middleware/adminAuthMiddleware.js';

const router = express.Router();

// GET /api/admin/users
router.get('/users', adminProtect, adminGetAllUsers);

export default router;
