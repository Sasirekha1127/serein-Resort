import User from '../../models/User.js';
import Room from '../../models/Room.js';
import Booking from '../../models/Booking.js';

/**
 * Fetch high-level dashboard statistics.
 * Returns totalUsers, totalRooms, and totalBookings.
 */
export const fetchDashboardStats = async () => {
    const [totalUsers, totalRooms, totalBookings] = await Promise.all([
        User.countDocuments(),
        Room.countDocuments(),
        Booking.countDocuments(),
    ]);

    return { totalUsers, totalRooms, totalBookings };
};
