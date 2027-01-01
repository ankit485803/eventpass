
import { useEffect, useState } from "react";
import api from "../../api/axios";

const RecommendedEvents = () => {
  const [events, setEvents] = useState([]);
  const [mode, setMode] = useState("popular");
  const [loading, setLoading] = useState(true);
  const [bookingId, setBookingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchRecommended = async () => {
    try {
      const { data } = await api.get("/events/recommended");
      setEvents(data.events);
      setMode(data.mode);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load recommendations");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecommended();
  }, []);

  const handleBookOne = async (ev) => {
    setError("");
    setMessage("");
    setBookingId(ev._id);
    try {
      const { data } = await api.post("/bookings", { eventId: ev._id, quantity: 1 });
      setMessage(`Booked "${ev.title}"! Ticket Code: ${data.booking.ticketCode}`);
      setEvents((prev) => prev.filter((item) => item._id !== ev._id));
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed");
    } finally {
      setBookingId(null);
    }
  };

  if (loading) return <p className="text-sm text-slate-500">Computing AI recommendations...</p>;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">AI Recommended For You</h2>
          <p className="text-sm text-slate-500">
            {mode === "personalized"
              ? "Ranked using TF-IDF & cosine similarity from your interests and booking history."
              : "Showing popular events (cold-start fallback — book an event or add interests to personalize)."}
          </p>
        </div>
        <span
          className={`text-xs font-medium px-3 py-1 rounded-full ${
            mode === "personalized"
              ? "bg-indigo-50 text-indigo-700"
              : "bg-amber-50 text-amber-700"
          }`}
        >
          {mode === "personalized" ? "Personalized (TF-IDF)" : "Popular Fallback"}
        </span>
      </div>

      {message && (
        <div className="mb-4 p-3 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg">
          {message}
        </div>
      )}
      {error && (
        <div className="mb-4 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
          {error}
        </div>
      )}

      {events.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-600">
          You&apos;re all caught up — no unbooked published events left!
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.map((ev) => {
            const seatsLeft = Math.max(0, ev.totalSeats - ev.bookedSeats);
            return (
              <div
                key={ev._id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                      {ev.category}
                    </span>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-violet-50 text-violet-700">
                      {ev.recommendationType === "personalized" && ev.matchScore !== null
                        ? `${ev.matchScore}% match`
                        : "Trending"}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-slate-900 mt-2">{ev.title}</h3>
                  <p className="text-sm text-slate-500 mt-1 line-clamp-2">{ev.description}</p>

                  <div className="mt-4 space-y-1 text-xs text-slate-600">
                    <p>
                      <strong>Date:</strong> {new Date(ev.date).toLocaleDateString("en-IN")} · {ev.time}
                    </p>
                    <p>
                      <strong>Venue:</strong> {ev.venue}
                    </p>
                    <p>
                      <strong>Price:</strong>{" "}
                      {ev.priceINR === 0 ? "Free" : `₹${ev.priceINR.toLocaleString("en-IN")}`}
                    </p>
                    <p>
                      <strong>Seats Left:</strong> {seatsLeft}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100">
                  <button
                    disabled={seatsLeft === 0 || bookingId === ev._id}
                    onClick={() => handleBookOne(ev)}
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition disabled:opacity-50"
                  >
                    {seatsLeft === 0
                      ? "Sold Out"
                      : bookingId === ev._id
                        ? "Booking..."
                        : "Quick Book 1 Ticket"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default RecommendedEvents;
