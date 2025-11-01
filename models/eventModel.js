const mongoose = require('mongoose');

const eventSchema = mongoose.Schema({
   name: { type: String, required: true },
   description: { type: String, required: true },
   date: { type: Date, required: true },
   venue: { type: String, required: true },
   category: { type: String },
   price: { type: Number }, //total price
   totalSeats: { type: Number }, //total capacity
   availableSeats: { type: Number }, //current available seats
   image: { type: String }, //path to uploaded poster
   createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, //ObjectId ref Admin 
   createdAt: { type: Date, default : Date.now },
});

module.exports = mongoose.model('Event', eventSchema);