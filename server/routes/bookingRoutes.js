
const express = require("express");
const router = express.Router();
const { createBooking, getMyBookings } = require("../controllers/bookingController");
const { protect } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");

router.post("/", protect, requireRole("student", "admin"), createBooking);
router.get("/my", protect, requireRole("student", "admin"), getMyBookings);

module.exports = router;
