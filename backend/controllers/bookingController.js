import Booking from '../models/Booking.js';
import Room from '../models/Room.js';

// 1. Create a Booking
export const createBooking = async (req, res) => {
    try {
        const { roomId, checkInDate, checkOutDate } = req.body;
        const userId = req.user.id;

        // Verify room exists
        const room = await Room.findById(roomId);
        if (!room) {
            return res.status(404).json({ message: 'Room not found' });
        }

        // Date overlapping logic for existing booked rooms
        // An overlap occurs if the requested checkIn is before an existing checkOut 
        // AND the requested checkOut is after an existing checkIn.
        const conflictingBooking = await Booking.findOne({
            roomId,
            status: 'booked',
            $and: [
                { checkInDate: { $lt: new Date(checkOutDate) } },
                { checkOutDate: { $gt: new Date(checkInDate) } }
            ]
        });

        if (conflictingBooking) {
            return res.status(400).json({ message: 'Room is already booked for these dates' });
        }

        // Create the booking
        const booking = await Booking.create({
            userId,
            roomId,
            checkInDate,
            checkOutDate,
            status: 'booked'
        });

        res.status(201).json(booking);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 2. Get User Bookings
export const getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.user.id }).populate('roomId');
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 3. Get All Bookings
export const getAllBookings = async (req, res) => {
    try {
        // Populate both user and room details
        const bookings = await Booking.find()
            .populate('userId', '-password') // Omit password for security
            .populate('roomId');
        res.status(200).json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// 4. Cancel Booking
export const cancelBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

        if (!booking) {
            return res.status(404).json({ message: 'Booking not found' });
        }

        // Allow user to cancel only their own booking
        if (booking.userId.toString() !== req.user.id) {
            return res.status(401).json({ message: 'User not authorized to cancel this booking' });
        }

        booking.status = 'cancelled';
        await booking.save();

        res.status(200).json({ message: 'Booking cancelled successfully', booking });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
