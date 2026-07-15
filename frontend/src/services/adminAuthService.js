import api from './api';

/**
 * adminAuthService
 * Provides API calls related to admin authentication.
 */
const adminAuthService = {
    /**
     * Log in an admin user.
     * @param {{ email: string, password: string }} credentials
     * @returns {Promise<{ token: string, admin: object }>}
     */
    adminLogin: (credentials) => api.post('/admin/login', credentials),
};

export default adminAuthService;
