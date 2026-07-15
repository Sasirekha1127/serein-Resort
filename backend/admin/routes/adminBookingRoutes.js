import express from 'express';
import { adminGetAllBookings } from '../controllers/adminBookingController.js';
import { adminProtect } from '../middleware/adminAuthMiddleware.js';

const router = express.Router();

// GET /api/admin/bookings
router.get('/bookings', adminProtect, adminGetAllBookings);

export default router;
