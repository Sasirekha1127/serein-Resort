import jwt from 'jsonwebtoken';
import User from '../../models/User.js';

// Protect admin routes - verifies JWT and checks for admin role
export const adminProtect = async (req, res, next) => {
    let token;

    if (
        req.headers.authorization &&
        req.headers.authorization.startsWith('Bearer')
    ) {
        try {
            // Get token from header
            token = req.headers.authorization.split(' ')[1];

            // Verify token
            const decoded = jwt.verify(
                token,
                process.env.JWT_SECRET || 'fallback_secret'
            );

            // Fetch full user from DB to check role
            const user = await User.findById(decoded.id).select('-password');

            if (!user) {
                return res.status(401).json({ message: 'Not authorized, user not found' });
            }

            // Check if user has admin role
            if (user.role !== 'admin') {
                return res.status(403).json({ message: 'Access denied: Admins only' });
            }

            // Attach full user to request
            req.user = user;

            next();
        } catch (error) {
            return res.status(401).json({ message: 'Not authorized, token failed' });
        }
    }

    if (!token) {
        return res.status(401).json({ message: 'Not authorized, no token' });
    }
};
