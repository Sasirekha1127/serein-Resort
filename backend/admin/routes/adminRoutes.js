import express from 'express';

// Admin controller imports
import { adminLogin } from '../controllers/adminAuthController.js';
import { getDashboardStats } from '../controllers/adminDashboardController.js';
import {
    adminGetAllRooms,
    adminCreateRoom,
    adminUpdateRoom,
    adminDeleteRoom,
} from '../controllers/adminRoomController.js';
import { adminGetAllBookings } from '../controllers/adminBookingController.js';
import { adminGetAllUsers } from '../controllers/adminUserController.js';
import { adminProtect } from '../middleware/adminAuthMiddleware.js';

const router = express.Router();

// ── Health-check ───────────────────────────────────────────────────────────────
// GET /api/admin/test
router.get('/test', (req, res) => {
    res.status(200).json({ message: 'Admin routes working' });
});

// ── Auth ─────────────────────────────────────────────────────────────────────
// POST /api/admin/login
router.post('/login', adminLogin);

// ── Dashboard ─────────────────────────────────────────────────────────────────
// GET /api/admin/dashboard
router.get('/dashboard', adminProtect, getDashboardStats);

// ── Rooms ─────────────────────────────────────────────────────────────────────
// GET    /api/admin/rooms
router.get('/rooms', adminProtect, adminGetAllRooms);
// POST   /api/admin/rooms
router.post('/rooms', adminProtect, adminCreateRoom);
// PUT    /api/admin/rooms/:id
router.put('/rooms/:id', adminProtect, adminUpdateRoom);
// DELETE /api/admin/rooms/:id
router.delete('/rooms/:id', adminProtect, adminDeleteRoom);

// ── Bookings ─────────────────────────────────────────────────────────────────
// GET /api/admin/bookings
router.get('/bookings', adminProtect, adminGetAllBookings);

// ── Users ─────────────────────────────────────────────────────────────────────
// GET /api/admin/users
router.get('/users', adminProtect, adminGetAllUsers);

export default router;
