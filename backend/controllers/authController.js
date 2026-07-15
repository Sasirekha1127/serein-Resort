import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

// ── Shared user shape sent to the client ─────────────────────────────────────
const userPayload = (u) => ({
    _id: u._id,
    name: u.name,
    email: u.email,
    role: u.role,
    avatar: u.avatar || '',      // always the raw DB value — never a generated URL
    phone: u.phone || '',
    address: u.address || '',
});

// ── Register User ─────────────────────────────────────────────────────────────
// Accepts: name, email, password, avatar (optional base64 string)
export const registerUser = async (req, res) => {
    try {
        const { name, email, password, avatar } = req.body;

        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            avatar: avatar || '',   // save uploaded photo immediately
        });

        if (user) {
            res.status(201).json({
                message: 'User registered successfully',
                user: userPayload(user),
            });
        } else {
            res.status(400).json({ message: 'Invalid user data' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ── Login User ────────────────────────────────────────────────────────────────
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'Invalid email or password' });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET || 'fallback_secret',
            { expiresIn: '30d' }
        );

        res.json({
            token,
            user: userPayload(user),
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ── GET Profile  (GET /api/auth/profile — protected) ─────────────────────────
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });
        res.json({ user: userPayload(user) });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ── Update Profile  (PUT /api/auth/profile — protected) ──────────────────────
export const updateUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) return res.status(404).json({ message: 'User not found' });

        user.name = req.body.name ?? user.name;
        user.email = req.body.email ?? user.email;
        user.phone = req.body.phone ?? user.phone;
        user.address = req.body.address ?? user.address;
        // Only overwrite avatar if a non-empty value was supplied
        if (req.body.avatar !== undefined && req.body.avatar !== null) {
            user.avatar = req.body.avatar;
        }

        const updated = await user.save();
        res.json({ user: userPayload(updated) });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
