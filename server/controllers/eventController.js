const Event = require("../models/Event");
const Booking = require("../models/Booking");
const { recommendEvents } = require("../utils/recommender");


// POST /api/events (Organizer / Admin)
const createEvent = async (req, res) => {
  try {
    const {
      title,
      description,
      category,
      tags,
      venue,
      date,
      time,
      priceINR,
      totalSeats,
    } = req.body;

    if (!title || !description || !category || !venue || !date || !time || !totalSeats) {
      return res.status(400).json({ message: "Please fill all required event fields" });
    }

    const parsedTags = Array.isArray(tags)
      ? tags.map((t) => t.trim().toLowerCase()).filter(Boolean)
      : typeof tags === "string"
        ? tags
            .split(",")
            .map((t) => t.trim().toLowerCase())
            .filter(Boolean)
        : [];

    const event = await Event.create({
      title: title.trim(),
      description: description.trim(),
      category: category.trim(),
      tags: parsedTags,
      organizerId: req.user._id,
      venue: venue.trim(),
      date: new Date(date),
      time: time.trim(),
      priceINR: Math.max(0, Number(priceINR) || 0),
      totalSeats: Math.max(1, Number(totalSeats)),
      bookedSeats: 0,
      status: "published",
    });

    res.status(201).json({ event });
  } catch (err) {
    res.status(500).json({ message: "Failed to create event", error: err.message });
  }
};

// GET /api/events/my (Organizer's own events)
const getMyEvents = async (req, res) => {
  try {
    const query = req.user.role === "admin" ? {} : { organizerId: req.user._id };
    const events = await Event.find(query).sort({ date: 1, createdAt: -1 });
    res.json({ events });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch events", error: err.message });
  }
};

// PATCH /api/events/:id/cancel (Organizer cancels their own event)
const cancelEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (
      req.user.role !== "admin" &&
      event.organizerId.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not authorized to modify this event" });
    }

    event.status = "cancelled";
    await event.save();
    res.json({ event });
  } catch (err) {
    res.status(500).json({ message: "Failed to cancel event", error: err.message });
  }
};

// GET /api/events/:id/attendees (Organizer views attendees for their event)
const getEventAttendees = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    if (
      req.user.role !== "admin" &&
      event.organizerId.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: "Not authorized to view attendees for this event" });
    }

    const bookings = await Booking.find({ eventId: event._id })
      .populate("studentId", "name email")
      .sort({ bookedAt: -1 });

    const attendees = bookings.map((b) => ({
      bookingId: b._id,
      ticketCode: b.ticketCode,
      name: b.studentId?.name || "Unknown",
      email: b.studentId?.email || "N/A",
      quantity: b.quantity || 1,
      amountINR: b.amountINR,
      paymentStatus: b.paymentStatus,
      bookedAt: b.bookedAt,
    }));

    res.json({ event: { _id: event._id, title: event.title }, attendees });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch attendees", error: err.message });
  }
};

// GET /api/events (Public published events)
const getAllEvents = async (req, res) => {
  try {
    const events = await Event.find({ status: "published" })
      .populate("organizerId", "name email")
      .sort({ date: 1 });
    res.json({ events });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch events", error: err.message });
  }
};


// GET /api/events/recommended (Student AI recommendations)
const getRecommendedEvents = async (req, res) => {
  try {
    const myBookings = await Booking.find({ studentId: req.user._id }).populate("eventId");
    const bookedEventIds = new Set(
      myBookings.filter((b) => b.eventId).map((b) => b.eventId._id.toString())
    );
    const pastBookedEvents = myBookings.map((b) => b.eventId).filter(Boolean);

    const publishedEvents = await Event.find({ status: "published" })
      .populate("organizerId", "name email")
      .sort({ date: 1 });

    const candidateEvents = publishedEvents.filter(
      (ev) => !bookedEventIds.has(ev._id.toString())
    );

    const recommended = recommendEvents({
      candidateEvents,
      userInterests: req.user.interests || [],
      pastBookedEvents,
      limit: 6,
    });

    res.json({
      events: recommended,
      mode: recommended.some((e) => e.recommendationType === "personalized")
        ? "personalized"
        : "popular",
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to generate recommendations", error: err.message });
  }
};


module.exports = {
  createEvent,
  getMyEvents,
  cancelEvent,
  getEventAttendees,
  getAllEvents,
  getRecommendedEvents,
};
