import axios from 'axios';

/**
 * Pre-configured Axios instance.
 * This project is frontend-only — no backend is implemented — so this
 * instance is not wired to any live endpoint. It exists so the service
 * layer below has a single, swappable place to plug in a real API
 * later (just set VITE_API_BASE_URL and point these services at it).
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 8000,
  headers: { 'Content-Type': 'application/json' },
});

export default api;
