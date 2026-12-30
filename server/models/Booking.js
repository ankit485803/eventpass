const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    eventId: { type: mongoose.Schema.Types.ObjectId, ref: "Event", required: true },
    studentId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    quantity: { type: Number, required: true, default: 1, min: 1 },
    ticketCode: { type: String, required: true, unique: true },
    amountINR: { type: Number, required: true, min: 0 },
    paymentStatus: {
      type: String,
      enum: ["upcoming", "pending", "free", "paid", "confirmed"],
      default: "upcoming",
    },
    bookedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

// Prevent duplicate booking of the same event by the same student
bookingSchema.index({ eventId: 1, studentId: 1 }, { unique: true });

module.exports = mongoose.model("Booking", bookingSchema);
