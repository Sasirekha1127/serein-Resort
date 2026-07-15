import bcrypt from 'bcryptjs';
import User from '../models/User.js';

/**
 * createDefaultAdmin
 * Runs once on server startup (after MongoDB connects).
 * Creates a default admin account if none exists in the database.
 * Safe to call on every restart — will never duplicate the admin.
 */
const createDefaultAdmin = async () => {
    try {
        // Check if any admin already exists
        const existingAdmin = await User.findOne({ role: 'admin' });

        if (existingAdmin) {
            console.log('Default admin already exists.');
            return;
        }

        // Hash the default password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash('admin@1234', salt);

        // Create the default admin using the existing User model
        await User.create({
            name: 'Admin',
            email: 'admin@gmail.com',
            password: hashedPassword,
            role: 'admin',
        });

        console.log('Default admin created successfully.');
    } catch (error) {
        console.error('Error creating default admin:', error.message);
    }
};

export default createDefaultAdmin;
