import api from './api';

/**
 * adminDashboardService
 * Fetches admin dashboard statistics from the backend.
 * Reads admin_token from localStorage and attaches it as a Bearer token.
 */
const adminDashboardService = {
    /**
     * GET /api/admin/dashboard
     * @returns {Promise<{ totalUsers, totalRooms, totalBookings, totalRevenue }>}
     */
    getStats: () => {
        const token = localStorage.getItem('admin_token');
        return api.get('/admin/dashboard', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });
    },
};

export default adminDashboardService;
