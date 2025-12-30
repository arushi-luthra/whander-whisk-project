const mongoose = require('mongoose'); // imports the mongoose library to define scchemas and interact with MongoDB


const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  destination: String,
  hotel: String,
  roomType: String,
  checkIn: Date,
  checkOut: Date,
  createdAt: { type: Date, default: Date.now }
});// this defines a schema for your mongoDB documents.
// this defines the structure and type of data for each document in the booking collection
module.exports = mongoose.model('Booking', bookingSchema);
// creates a model called booking based on bookingSchema 
// exports it so we can use it in other files
// model - interface to perform crud operations 