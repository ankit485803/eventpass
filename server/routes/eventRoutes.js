
const express = require("express");
const router = express.Router();

const {
  createEvent,
  getMyEvents,
  cancelEvent,
  getEventAttendees,
  getAllEvents,
  getRecommendedEvents,
} = require("../controllers/eventController");



const { protect } = require("../middleware/authMiddleware");
const { requireRole } = require("../middleware/roleMiddleware");

router.get("/", getAllEvents);
router.get("/my", protect, requireRole("organizer", "admin"), getMyEvents);
router.post("/", protect, requireRole("organizer", "admin"), createEvent);
router.patch("/:id/cancel", protect, requireRole("organizer", "admin"), cancelEvent);
router.get("/recommended", protect, requireRole("student", "admin"), getRecommendedEvents);
router.get("/:id/attendees", protect, requireRole("organizer", "admin"), getEventAttendees);

module.exports = router;
