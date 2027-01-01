
const express = require("express");
const router = express.Router();
const {
  getStats,
  getAllUsers,
  deleteUser,
  getAllEventsAdmin,
  deleteEventAdmin,
  getAllBookingsAdmin,
} = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");

router.use(protect, requireRole("admin"));

router.get("/stats", getStats);
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);
router.get("/events", getAllEventsAdmin);
router.delete("/events/:id", deleteEventAdmin);
router.get("/bookings", getAllBookingsAdmin);

module.exports = router;
