
import { useEffect, useState } from "react";
import api from "../../api/axios";

const BrowseEvents = () => {
  const [events, setEvents] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [loading, setLoading] = useState(true);
  const [bookingId, setBookingId] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fetchEvents = async () => {
    try {
      const { data } = await api.get("/events");
      setEvents(data.events);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleQtyChange = (eventId, value, maxSeats) => {
    const qty = Math.max(1, Math.min(maxSeats, Number(value) || 1));
    setQuantities((prev) => ({ ...prev, [eventId]: qty }));
  };

  const handleBook = async (ev) => {
    const qty = quantities[ev._id] || 1;
    setError("");
    setMessage("");
    setBookingId(ev._id);
    try {
      const { data } = await api.post("/bookings", { eventId: ev._id, quantity: qty });
      setMessage(
        `Booked ${qty} seat(s) for "${ev.title}"! Ticket Code: ${data.booking.ticketCode} (Payment: ${data.booking.paymentStatus})`
      );
      setEvents((prev) =>
        prev.map((item) =>
          item._id === ev._id
            ? { ...item, bookedSeats: item.bookedSeats + qty }
            : item
        )
      );
      setQuantities((prev) => ({ ...prev, [ev._id]: 1 }));
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed");
    } finally {
      setBookingId(null);
    }
  };

  if (loading) return <p className="text-sm text-slate-500">Loading available events...</p>;

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">Browse Events</h2>
        <p className="text-sm text-slate-500">
          Discover campus events and reserve seats (payment gateway on hold)
        </p>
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
          No published events available right now.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.map((ev) => {
            const seatsLeft = Math.max(0, ev.totalSeats - ev.bookedSeats);
            const qty = quantities[ev._id] || 1;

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
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded ${
                        seatsLeft > 0
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {seatsLeft > 0 ? `${seatsLeft} seats left` : "Sold Out"}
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
                      <strong>Organizer:</strong> {ev.organizerId?.name || "Event Organizer"}
                    </p>
                    <p>
                      <strong>Price:</strong>{" "}
                      {ev.priceINR === 0 ? "Free" : `₹${ev.priceINR.toLocaleString("en-IN")} / ticket`}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center gap-3">
                  <input
                    type="number"
                    min="1"
                    max={Math.max(1, seatsLeft)}
                    disabled={seatsLeft === 0}
                    value={qty}
                    onChange={(e) => handleQtyChange(ev._id, e.target.value, seatsLeft)}
                    className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                  <button
                    disabled={seatsLeft === 0 || bookingId === ev._id}
                    onClick={() => handleBook(ev)}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition disabled:opacity-50"
                  >
                    {seatsLeft === 0
                      ? "Sold Out"
                      : bookingId === ev._id
                        ? "Booking..."
                        : `Book ${qty} Ticket${qty > 1 ? "s" : ""}`}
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

export default BrowseEvents;
