import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import roomRoutes from './routes/roomRoutes.js';
import bookingRoutes from './routes/bookingRoutes.js';

// Single consolidated admin router  (all admin endpoints in one file)
import adminRoutes from './admin/routes/adminRoutes.js';

// Default admin seeder
import createDefaultAdmin from './utils/createDefaultAdmin.js';

// Load environment variables
dotenv.config();

// Initialize Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '5mb' }));

// ── Existing User Routes ─────────────────────────────────────────────────────
app.use("/api/auth", authRoutes);
app.use("/api/rooms", roomRoutes);
app.use("/api/bookings", bookingRoutes);

// ── Admin Routes ─────────────────────────────────────────────────────────────
// All admin endpoints live under /api/admin  (see admin/routes/adminRoutes.js)
app.use("/api/admin", adminRoutes);

// ── Startup ──────────────────────────────────────────────────────────────────
// Async IIFE: connect to DB first, then seed the default admin, then start HTTP
(async () => {
    // 1. Connect to MongoDB
    await connectDB();

    // 2. Seed default admin only if none exists (safe on every restart)
    await createDefaultAdmin();

    // 3. Start Express server
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
})();

