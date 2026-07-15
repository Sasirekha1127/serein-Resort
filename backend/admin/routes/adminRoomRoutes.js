import express from 'express';
import {
    adminGetAllRooms,
    adminCreateRoom,
    adminUpdateRoom,
    adminDeleteRoom,
} from '../controllers/adminRoomController.js';
import { adminProtect } from '../middleware/adminAuthMiddleware.js';

const router = express.Router();

// All room management routes are admin-protected
// GET    /api/admin/rooms
router.get('/rooms', adminProtect, adminGetAllRooms);

// POST   /api/admin/rooms
router.post('/rooms', adminProtect, adminCreateRoom);

// PUT    /api/admin/rooms/:id
router.put('/rooms/:id', adminProtect, adminUpdateRoom);

// DELETE /api/admin/rooms/:id
router.delete('/rooms/:id', adminProtect, adminDeleteRoom);

export default router;
