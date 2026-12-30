
const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: { type: String, required: true, trim: true },
    tags: { type: [String], default: [] },
    organizerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    venue: { type: String, required: true, trim: true },
    date: { type: Date, required: true },
    time: { type: String, required: true, trim: true },
    priceINR: { type: Number, required: true, min: 0, default: 0 },
    totalSeats: { type: Number, required: true, min: 1 },
    bookedSeats: { type: Number, default: 0, min: 0 },
    status: { type: String, enum: ["published", "cancelled"], default: "published" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Event", eventSchema);
