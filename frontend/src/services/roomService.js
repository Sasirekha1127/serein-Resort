import api from './api';

export const roomService = {
  // Get all rooms
  getAll: async () => {
    const response = await api.get('/rooms');
    return response.data;
  },

  // Get room by ID
  getById: async (id) => {
    // Currently, backend only has GET /rooms, so we filter it here for now
    // until GET /rooms/:id is implemented on the backend.
    const response = await api.get('/rooms');
    return response.data.find((room) => room._id === id || room.id === id);
  },

  // Get featured rooms
  getFeatured: async () => {
    const response = await api.get('/rooms');
    return response.data.filter((room) => room.featured);
  },

  // Get popular rooms
  getPopular: async () => {
    const response = await api.get('/rooms');
    return response.data.filter((room) => room.popular);
  },

  // Get similar rooms
  getSimilar: async (id, type) => {
    const response = await api.get('/rooms');
    return response.data
      .filter((room) => (room._id !== id && room.id !== id) && room.type === type)
      .slice(0, 3);
  },
};
