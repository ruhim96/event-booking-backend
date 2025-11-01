const bookingModel = require("../models/bookingModel");
const eventModel = require("../models/eventModel");
const mongoose = require("mongoose");

exports.createBooking = async (req, res) => {
  try {
    const userId = req.user._id; // from token
    const { event, quantity } = req.body;

    // basic validation
    if (!event || !quantity) {
      return res.status(400).json({ msg: "Event and quantity are required!!" });
    }

    // find event
    const findEvent = await eventModel.findById(event);
    if (!findEvent) {
      return res.status(404).json({ msg: "Event not found!!" });
    }

    // check event status
    if (findEvent.status === "closed") {
      return res.status(400).json({ msg: "Event is closed for booking!!" });
    }

    // check available seats
    if (findEvent.availableSeats < quantity) {
      return res.status(400).json({ msg: "Not enough seats available!!" });
    }

    // reduce available seats
    findEvent.availableSeats -= quantity;
    await findEvent.save();

    // calculate total amount
    const totalAmount = findEvent.price * quantity;

    // create booking
    const booking = new bookingModel({
      user: userId,
      event: findEvent._id,
      quantity,
      totalAmount,
    });

    await booking.save();

    return res.status(201).json({
      msg: "Booking created successfully!!",
      booking,
    });
  } catch (error) {
    console.log("[createBooking] Error:", error);
    res.status(500).json({ msg: "Error while creating booking!!" });
  }
};

exports.getBookings = async (req, res) => {
  try {
    const bookings = await bookingModel
      .find({ user: req.user._id })
      .populate("event", "name date venue price");

    if (!bookings) {
      return res.status(404).json({ msg: "No bookings found for this user" });
    }

    res.status(200).json({
      msg: "User bookings fetched successfully!",
      bookings,
    });
  } catch (error) {
    console.error("[getBookings] Error:", error);
    res.status(500).json({ msg: "Error while fetching bookings!" });
  }
};

exports.getAllBookings = async (req, res) => {
  try {
    const bookings = await bookingModel
      .find()
      .populate("event", "name date venue price")
      .populate("user", "name email");

    if (!bookings) {
      return res.status(404).json({ msg: "No bookings found for this user" });
    }

    res.status(200).json({
      msg: "All bookings fetched!",
      bookings,
    });
  } catch (error) {
    res.status(500).json({ msg: "Error while fetching all bookings!" });
  }
};

exports.getBookingById = async (req, res) => {
  try {
    const booking = await bookingModel
      .findById(req.params.id)
      .populate("event", "name date venue price")
      .populate("user", "name email role");

    if (!booking) {
      return res.status(404).json({ msg: "Booking not found!" });
    }

    if (req.user.role !== "admin") {
      return res.status(403).json({ msg: "Access denied!" });
    }

    res.status(200).json({
      msg: "Booking fetched successfully!",
      booking,
    });
  } catch (error) {
    res.status(500).json({ msg: "Error while fetching booking!" });
  }
};

exports.cancelBooking = async (req, res) => {
  try {
    const booking = await bookingModel.findById(req.params.id)
      .populate("event")
      .populate("user", "name email role");
    if (!booking) {
      return res.status(404).json({ msg: "booking not found" });
    }

    if (req.user.role !== "admin") {
      return res
        .status(403)
        .json({ msg: "not authorized to cancel this booking" });
    }

    if (booking.status === "cancelled") {
      return res.status(400).json({ msg: "booking already cancelled" });
    }

    booking.status = "cancelled";
    await booking.save();

    const updated = await bookingModel.findById(id)
      .populate("user", "name email")
      .populate("event", "name date venue price availableSeats");

    return res.status(200).json({ msg: "booking cancelled", booking: updated });
  } catch (error) {
    return res
      .status(500)
      .json({
        msg: "error while cancelling booking",
        error: error.message || error,
      });
  }
};
