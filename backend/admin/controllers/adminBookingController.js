import Booking from '../../models/Booking.js';

// Get All Bookings (with user and room details populated)
// GET /api/admin/bookings
export const adminGetAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find()
            .populate('userId', '-password') // Exclude password field
            .populate('roomId')
            .sort({ createdAt: -1 });

        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
