import api from './api';

/**
 * adminBookingService
 * Admin-side booking API calls.
 * Reads admin_token from localStorage and attaches it as a Bearer header.
 */

const authHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem('admin_token')}`,
});

const adminBookingService = {
    /** GET /api/admin/bookings — all bookings (userId + roomId populated) */
    getAll: () =>
        api.get('/admin/bookings', { headers: authHeader() }),
};

export default adminBookingService;
