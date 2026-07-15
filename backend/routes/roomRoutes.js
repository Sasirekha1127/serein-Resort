import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import {
    getAllRooms,
    addRoom,
    updateRoom,
    deleteRoom
} from '../controllers/roomController.js';

const router = express.Router();

// GET /rooms - Public route to get all active rooms
router.get('/', getAllRooms);

// POST /rooms - Protected route to add a new room
router.post('/', protect, addRoom);

// PUT /rooms/:id - Protected route to update a room by ID
router.put('/:id', protect, updateRoom);

// DELETE /rooms/:id - Protected route to delete a room by ID
router.delete('/:id', protect, deleteRoom);

export default router;