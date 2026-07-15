import User from '../../models/User.js';
import Room from '../../models/Room.js';
import Booking from '../../models/Booking.js';

// Get Dashboard Stats
// GET /api/admin/dashboard
export const getDashboardStats = async (req, res) => {
    try {
        // ── 1. Summary counts ────────────────────────────────────────────────
        const [totalUsers, totalRooms, totalBookings] = await Promise.all([
            User.countDocuments(),
            Room.countDocuments(),
            Booking.countDocuments(),
        ]);

        // ── 2. Weekly Revenue (last 7 days) ──────────────────────────────────
        // Revenue = nights × room price for every 'booked' booking
        // whose checkInDate falls within the last 7 calendar days.
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 6);
        sevenDaysAgo.setHours(0, 0, 0, 0);

        // Build a label for each of the last 7 days (Mon, Tue … Today)
        const dayLabels = [];
        for (let i = 6; i >= 0; i--) {
            const d = new Date();
            d.setDate(d.getDate() - i);
            dayLabels.push(d.toLocaleDateString('en-US', { weekday: 'short' }));
        }

        // Aggregate revenue per day
        const revenueAgg = await Booking.aggregate([
            {
                $match: {
                    status: 'booked',
                    checkInDate: { $gte: sevenDaysAgo },
                },
            },
            {
                $lookup: {
                    from: 'rooms',
                    localField: 'roomId',
                    foreignField: '_id',
                    as: 'room',
                },
            },
            { $unwind: { path: '$room', preserveNullAndEmptyArrays: true } },
            {
                $project: {
                    checkInDate: 1,
                    checkOutDate: 1,
                    price: { $ifNull: ['$room.price', 0] },
                    nights: {
                        $max: [
                            0,
                            {
                                $divide: [
                                    { $subtract: ['$checkOutDate', '$checkInDate'] },
                                    1000 * 60 * 60 * 24,
                                ],
                            },
                        ],
                    },
                },
            },
            {
                $group: {
                    _id: { $dateToString: { format: '%Y-%m-%d', date: '$checkInDate' } },
                    revenue: {
                        $sum: { $multiply: ['$nights', '$price'] },
                    },
                },
            },
            { $sort: { _id: 1 } },
        ]);

        // Map aggregation result into an ordered 7-element array
        const revenueMap = {};
        revenueAgg.forEach((r) => { revenueMap[r._id] = Math.round(r.revenue); });

        const weeklyRevenue = dayLabels.map((label, i) => {
            const d = new Date();
            d.setDate(d.getDate() - (6 - i));
            const key = d.toISOString().slice(0, 10); // YYYY-MM-DD
            return { day: label, revenue: revenueMap[key] ?? 0 };
        });

        // Total revenue across all booked bookings
        const totalRevenueAgg = await Booking.aggregate([
            { $match: { status: 'booked' } },
            {
                $lookup: {
                    from: 'rooms',
                    localField: 'roomId',
                    foreignField: '_id',
                    as: 'room',
                },
            },
            { $unwind: { path: '$room', preserveNullAndEmptyArrays: true } },
            {
                $project: {
                    nights: {
                        $max: [
                            0,
                            {
                                $divide: [
                                    { $subtract: ['$checkOutDate', '$checkInDate'] },
                                    1000 * 60 * 60 * 24,
                                ],
                            },
                        ],
                    },
                    price: { $ifNull: ['$room.price', 0] },
                },
            },
            {
                $group: {
                    _id: null,
                    total: { $sum: { $multiply: ['$nights', '$price'] } },
                },
            },
        ]);
        const totalRevenue = totalRevenueAgg.length
            ? Math.round(totalRevenueAgg[0].total)
            : 0;

        // ── 3. Room Type Stats (booking count by room type) ──────────────────
        const roomTypeAgg = await Booking.aggregate([
            { $match: { status: 'booked' } },
            {
                $lookup: {
                    from: 'rooms',
                    localField: 'roomId',
                    foreignField: '_id',
                    as: 'room',
                },
            },
            { $unwind: { path: '$room', preserveNullAndEmptyArrays: true } },
            {
                $group: {
                    _id: { $ifNull: ['$room.type', 'Unknown'] },
                    count: { $sum: 1 },
                },
            },
            { $sort: { count: -1 } },
        ]);
        const roomTypeStats = roomTypeAgg.map((r) => ({
            type: r._id,
            count: r.count,
        }));

        // ── 4. Recent Bookings (latest 5, populated) ─────────────────────────
        const recentBookings = await Booking.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .populate('userId', '-password')
            .populate('roomId');

        // ── 5. Latest Users (latest 5 registered) ────────────────────────────
        const latestUsers = await User.find()
            .sort({ createdAt: -1 })
            .limit(5)
            .select('-password');

        res.status(200).json({
            totalUsers,
            totalRooms,
            totalBookings,
            totalRevenue,
            weeklyRevenue,
            roomTypeStats,
            recentBookings,
            latestUsers,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
