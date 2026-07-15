import api from './api';

/**
 * adminRoomService
 * All admin CRUD operations for rooms.
 * Reads admin_token from localStorage and attaches it as a Bearer header.
 */

const authHeader = () => ({
    Authorization: `Bearer ${localStorage.getItem('admin_token')}`,
});

const adminRoomService = {
    /** GET /api/admin/rooms — all rooms (including inactive) */
    getAll: () =>
        api.get('/admin/rooms', { headers: authHeader() }),

    /** GET /api/admin/rooms/:id — not needed yet; we filter client-side */
    getById: (id) =>
        api.get(`/admin/rooms/${id}`, { headers: authHeader() }),

    /** POST /api/admin/rooms — create new room */
    create: (data) =>
        api.post('/admin/rooms', data, { headers: authHeader() }),

    /** PUT /api/admin/rooms/:id — update existing room */
    update: (id, data) =>
        api.put(`/admin/rooms/${id}`, data, { headers: authHeader() }),

    /** DELETE /api/admin/rooms/:id — delete room */
    remove: (id) =>
        api.delete(`/admin/rooms/${id}`, { headers: authHeader() }),
};

export default adminRoomService;
