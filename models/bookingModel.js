const mongoose = require('mongoose');

const bookingSchema = mongoose.Schema({
    user : { type : mongoose.Schema.Types.ObjectId, ref : 'User' },
    event : { type : mongoose.Schema.Types.ObjectId, ref : 'Event' },
    quantity : { type : Number, required : true },
    totalAmount : { type : Number, required : true }, //quantity * eventPrice
    status : { type : String, enum : ['booked', 'cancelled'], default : 'booked' },
    createdAt : { type : Date, default : Date.now }
})

module.exports = mongoose.model('Booking', bookingSchema);