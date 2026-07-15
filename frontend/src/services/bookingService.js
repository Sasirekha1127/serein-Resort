import api from './api';

/**
 * Booking service — wraps all /api/bookings endpoints.
 * Authorization header is injected automatically by the api interceptor
 * when a token exists in localStorage.
 */
export const bookingService = {
    // GET /api/bookings/user  — current user's bookings
    getUserBookings: async (token) => {
        const response = await api.get('/bookings/user', {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data;
    },

    // GET /api/bookings/all  — admin: all bookings
    getAllBookings: async (token) => {
        const response = await api.get('/bookings/all', {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data;
    },

    // POST /api/bookings
    createBooking: async (data, token) => {
        const response = await api.post('/bookings', data, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data;
    },

    // DELETE /api/bookings/:id
    cancelBooking: async (id, token) => {
        const response = await api.delete(`/bookings/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return response.data;
    },
};
