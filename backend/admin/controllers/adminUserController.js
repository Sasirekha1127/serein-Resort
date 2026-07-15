import User from '../../models/User.js';

// Get All Users (excluding passwords)
// GET /api/admin/users
export const adminGetAllUsers = async (req, res) => {
    try {
        const users = await User.find().select('-password').sort({ createdAt: -1 });
        res.status(200).json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
