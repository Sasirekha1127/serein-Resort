import express from 'express';
import { protect } from '../middleware/authMiddleware.js';
import {
    createBooking,
    getUserBookings,
    getAllBookings,
    cancelBooking
} from '../controllers/bookingController.js';

const router = express.Router();

// All routes are protected via the middleware
router.post('/', protect, createBooking);
router.get('/user', protect, getUserBookings);
router.get('/all', protect, getAllBookings);
router.delete('/:id', protect, cancelBooking);

export default router;
