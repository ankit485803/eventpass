
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../api/axios";

const MyEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchEvents = async () => {
    try {
      const { data } = await api.get("/events/my");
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

  const handleCancel = async (id) => {
    try {
      await api.patch(`/events/${id}/cancel`);
      setEvents((prev) =>
        prev.map((ev) => (ev._id === id ? { ...ev, status: "cancelled" } : ev))
      );
    } catch (err) {
      alert(err.response?.data?.message || "Failed to cancel event");
    }
  };

  if (loading) return <p className="text-sm text-slate-500">Loading your events...</p>;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">My Events</h2>
          <p className="text-sm text-slate-500">Manage events you have created</p>
        </div>
        <Link
          to="/organizer/dashboard/create-event"
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-4 py-2 rounded-lg transition"
        >
          + Create Event
        </Link>
      </div>

      {error && (
        <div className="mb-4 p-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg">
          {error}
        </div>
      )}

      {events.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center">
          <p className="text-slate-600 text-sm">You haven&apos;t created any events yet.</p>
          <Link
            to="/organizer/dashboard/create-event"
            className="inline-block mt-3 text-sm font-medium text-indigo-600 hover:underline"
          >
            Create your first event →
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {events.map((ev) => (
            <div
              key={ev._id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-xs font-medium px-2 py-0.5 rounded bg-indigo-50 text-indigo-700">
                    {ev.category}
                  </span>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded ${
                      ev.status === "published"
                        ? "bg-emerald-50 text-emerald-700"
                        : "bg-red-50 text-red-700"
                    }`}
                  >
                    {ev.status}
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
                    <strong>Seats Booked:</strong> {ev.bookedSeats} / {ev.totalSeats}
                  </p>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                <Link
                  to={`/organizer/dashboard/attendees?eventId=${ev._id}`}
                  className="text-sm font-medium text-indigo-600 hover:underline"
                >
                  View Attendees
                </Link>
                {ev.status === "published" && (
                  <button
                    onClick={() => handleCancel(ev._id)}
                    className="text-sm text-red-600 hover:text-red-700 font-medium"
                  >
                    Cancel Event
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyEvents;
