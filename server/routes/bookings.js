const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');
const { auth } = require('./auth');

// Create a new booking
router.post('/', auth, async (req, res) => {
    try {
        const newBooking = new Booking({
            ...req.body,
            uid: req.user.uid,
            userEmail: req.user.email
        });
        const savedBooking = await newBooking.save();
        res.json(savedBooking);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get bookings (all if admin, only user's if common user)
router.get('/', auth, async (req, res) => {
    try {
        let bookings;
        if (req.user.role === 'admin' || req.user.email === 'admin@themepark.com') { // simple fallback admin check
            bookings = await Booking.find().sort({ timestamp: -1 });
        } else {
            bookings = await Booking.find({ uid: req.user.uid }).sort({ timestamp: -1 });
        }
        res.json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Cancel a booking
router.put('/:id/cancel', auth, async (req, res) => {
    try {
        const bookingId = req.params.id;
        const booking = await Booking.findById(bookingId);
        
        if (!booking) return res.status(404).json({ error: 'Booking not found' });
        
        // Ensure user owns booking or is admin
        if (booking.uid !== req.user.uid && req.user.role !== 'admin' && req.user.email !== 'admin@themepark.com') {
             return res.status(403).json({ error: 'Not authorized' });
        }

        booking.status = 'cancelled';
        await booking.save();
        res.json(booking);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
