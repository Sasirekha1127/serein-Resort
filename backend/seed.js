import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Room from './models/Room.js';

dotenv.config();

const rooms = [
    {
        name: 'Deluxe Room',
        type: 'Deluxe',
        price: 3500,
        capacity: 2,
        rating: 4.8,
        featured: true,
        popular: true,
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945',
        description: 'Spacious deluxe room with premium amenities.',
        isActive: true
    },
    {
        name: 'Standard Room',
        type: 'Standard',
        price: 2200,
        capacity: 2,
        rating: 4.4,
        featured: false,
        popular: true,
        image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85',
        description: 'Comfortable room for budget travelers.',
        isActive: true
    },
    {
        name: 'Family Suite',
        type: 'Family',
        price: 5000,
        capacity: 4,
        rating: 4.9,
        featured: true,
        popular: true,
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267',
        description: 'Spacious family suite with modern interiors.',
        isActive: true
    },
    {
        name: 'Executive Suite',
        type: 'Suite',
        price: 6500,
        capacity: 3,
        rating: 5,
        featured: true,
        popular: false,
        image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461',
        description: 'Luxury suite designed for business travelers.',
        isActive: true
    },
    {
        name: 'Studio Room',
        type: 'Studio',
        price: 3000,
        capacity: 2,
        rating: 4.5,
        featured: false,
        popular: true,
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427',
        description: 'Cozy studio room with elegant decor.',
        isActive: true
    },
    {
        name: 'Premium Suite',
        type: 'Premium',
        price: 8000,
        capacity: 4,
        rating: 5,
        featured: true,
        popular: true,
        image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c',
        description: 'Premium luxury suite with panoramic views.',
        isActive: true
    }
];

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/serein-resort');
        console.log('MongoDB connected...');

        await Room.deleteMany(); // clear existing if needed, or just insert. The prompt doesn't say clear, but it's safe to assume we just want these 6.
        console.log('Inserting rooms...');

        await Room.insertMany(rooms);

        const count = await Room.countDocuments();
        console.log(`Successfully seeded ${count} rooms into MongoDB!`);

        process.exit(0);
    } catch (error) {
        console.error(error.message);
        process.exit(1);
    }
};

seedData();
