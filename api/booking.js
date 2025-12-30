const express = require('express');
const router = express.Router();
const Booking = require('../models/Booking');

// Render the booking form
router.get('/', (req, res) => {
  res.render('booking');
});

// Handle form submission
router.post('/', async (req, res) => {
  try {
    const { name, email, mobile, destination, hotel, roomType } = req.body;
    const newBooking = new Booking({ name, email, mobile, destination, hotel, roomType });
    await newBooking.save();
    res.redirect('/booking'); // Reload form after submission
  } catch (err) {
    console.error(err);
    res.status(500).send("Error saving inquiry.");
  }
});

module.exports = router;
