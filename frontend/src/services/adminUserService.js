import api from './api';

/**
 * adminUserService
 * Admin-side user API calls.
 * Reads admin_token from localStorage and attaches it as a Bearer header.
 */

const authHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem('admin_token')}`,
});

const adminUserService = {
    /** GET /api/admin/users — all users (passwords excluded by backend) */
    getAll: () =>
        api.get('/admin/users', { headers: authHeader() }),
};

export default adminUserService;
