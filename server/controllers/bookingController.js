const crypto = require("crypto");
const Event = require("../models/Event");
const Booking = require("../models/Booking");

// POST /api/bookings (Student books 1 or more seats)
const createBooking = async (req, res) => {
  let eventUpdated = false;
  let eventIdForRollback = null;
  let qtyForRollback = 0;

  try {
    const { eventId, quantity = 1 } = req.body;
    const qty = Math.max(1, Math.floor(Number(quantity) || 1));

    if (!eventId) {
      return res.status(400).json({ message: "eventId is required" });
    }

    // Check if student already booked this event
    const existing = await Booking.findOne({ eventId, studentId: req.user._id });
    if (existing) {
      return res.status(409).json({
        message: "You have already booked this event. Check My Bookings!",
      });
    }

    // Atomically increment bookedSeats only if enough seats remain
    const event = await Event.findOneAndUpdate(
      {
        _id: eventId,
        status: "published",
        $expr: { $lte: [{ $add: ["$bookedSeats", qty] }, "$totalSeats"] },
      },
      { $inc: { bookedSeats: qty } },
      { new: true }
    );

    if (!event) {
      return res.status(400).json({
        message: "Not enough seats available or event is not published",
      });
    }

    eventUpdated = true;
    eventIdForRollback = event._id;
    qtyForRollback = qty;

    const totalAmountINR = event.priceINR * qty;
    const ticketCode = `EP-${crypto.randomBytes(4).toString("hex").toUpperCase()}`;

    const booking = await Booking.create({
      eventId: event._id,
      studentId: req.user._id,
      quantity: qty,
      ticketCode,
      amountINR: totalAmountINR,
      paymentStatus: totalAmountINR === 0 ? "free" : "upcoming",
      bookedAt: new Date(),
    });

    res.status(201).json({
      message: "Booking confirmed!",
      booking,
      remainingSeats: event.totalSeats - event.bookedSeats,
    });
  } catch (err) {
    // Roll back bookedSeats if booking save fails
    if (eventUpdated && eventIdForRollback) {
      await Event.findByIdAndUpdate(eventIdForRollback, {
        $inc: { bookedSeats: -qtyForRollback },
      });
    }
    res.status(500).json({ message: err.message || "Failed to create booking" });
  }
};

// GET /api/bookings/my (Student's own bookings)
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ studentId: req.user._id })
      .populate("eventId", "title category venue date time priceINR status")
      .sort({ bookedAt: -1 });

    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings", error: err.message });
  }
};

module.exports = { createBooking, getMyBookings };
