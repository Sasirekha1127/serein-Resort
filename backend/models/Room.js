import mongoose from 'mongoose';

const roomSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    image: {
        type: String,
        required: true,
    },
    description: {
        type: String,
    },
    rating: {
        type: Number,
        default: 5,
    },
    featured: {
        type: Boolean,
        default: false,
    },
    popular: {
        type: Boolean,
        default: false,
    },
    capacity: {
        type: Number,
        required: true,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    
}, {
    timestamps: true,
});

const Room = mongoose.model('Room', roomSchema);

export default Room;
