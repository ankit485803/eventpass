
const User = require("../models/User");
const Event = require("../models/Event");
const Booking = require("../models/Booking");

// GET /api/admin/stats
const getStats = async (req, res) => {
  try {
    const [totalUsers, totalStudents, totalOrganizers, totalEvents, totalBookings, bookings] =
      await Promise.all([
        User.countDocuments(),
        User.countDocuments({ role: "student" }),
        User.countDocuments({ role: "organizer" }),
        Event.countDocuments(),
        Booking.countDocuments(),
        Booking.find({}, "amountINR"),
      ]);

    const totalRevenueINR = bookings.reduce((sum, b) => sum + (b.amountINR || 0), 0);

    res.json({
      stats: {
        totalUsers,
        totalStudents,
        totalOrganizers,
        totalEvents,
        totalBookings,
        totalRevenueINR,
      },
    });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch admin stats", error: err.message });
  }
};

// GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json({ users });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users", error: err.message });
  }
};

// DELETE /api/admin/users/:id
const deleteUser = async (req, res) => {
  try {
    if (req.params.id === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot delete your own admin account" });
    }

    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: `Deleted user ${user.email}` });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete user", error: err.message });
  }
};

// GET /api/admin/events
const getAllEventsAdmin = async (req, res) => {
  try {
    const events = await Event.find()
      .populate("organizerId", "name email")
      .sort({ createdAt: -1 });
    res.json({ events });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch events", error: err.message });
  }
};

// DELETE /api/admin/events/:id
const deleteEventAdmin = async (req, res) => {
  try {
    const event = await Event.findByIdAndDelete(req.params.id);
    if (!event) return res.status(404).json({ message: "Event not found" });

    // Clean up associated bookings
    await Booking.deleteMany({ eventId: event._id });

    res.json({ message: `Deleted event "${event.title}" and its bookings` });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete event", error: err.message });
  }
};

// GET /api/admin/bookings
const getAllBookingsAdmin = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("studentId", "name email")
      .populate("eventId", "title category venue date")
      .sort({ bookedAt: -1 });
    res.json({ bookings });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings", error: err.message });
  }
};

module.exports = {
  getStats,
  getAllUsers,
  deleteUser,
  getAllEventsAdmin,
  deleteEventAdmin,
  getAllBookingsAdmin,
};
