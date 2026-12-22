const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    uid: { type: String, required: true },
    userEmail: { type: String, required: true },
    name: { type: String },
    phone: { type: String },
    email: { type: String },
    date: { type: String, required: true },
    adults: { type: Number, default: 0 },
    children: { type: Number, default: 0 },
    expressPass: { type: Boolean, default: false },
    food: { type: Boolean, default: false },
    totalCost: { type: Number, required: true },
    status: { type: String, default: 'confirmed' }, // confirmed, cancelled
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Booking', bookingSchema);
