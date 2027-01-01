
import { useEffect, useState } from "react";
import api from "../../api/axios";

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .get("/admin/events")
      .then(({ data }) => setEvents(data.events))
      .catch((err) => setError(err.response?.data?.message || "Failed to load events"))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (ev) => {
    if (!window.confirm(`Delete event "${ev.title}" and all its bookings?`)) return;
    setError("");
    setMessage("");
    try {
      const { data } = await api.delete(`/admin/events/${ev._id}`);
      setEvents((prev) => prev.filter((item) => item._id !== ev._id));
      setMessage(data.message);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete event");
    }
  };

  if (loading) return <p className="text-sm text-slate-500">Loading events...</p>;

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">Manage All Events</h2>
        <p className="text-sm text-slate-500">Monitor or remove any event across EventPass</p>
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

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Organizer</th>
                <th className="px-4 py-3">Date</th>
                <th className="px-4 py-3">Seats</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {events.map((ev) => (
                <tr key={ev._id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-medium text-slate-900">{ev.title}</td>
                  <td className="px-4 py-3 text-slate-600 text-xs">
                    {ev.organizerId?.name || "Unknown"}
                  </td>
                  <td className="px-4 py-3 text-slate-600 text-xs">
                    {new Date(ev.date).toLocaleDateString("en-IN")}
                  </td>
                  <td className="px-4 py-3 text-slate-700 text-xs">
                    {ev.bookedSeats} / {ev.totalSeats}
                  </td>
                  <td className="px-4 py-3 text-slate-700 text-xs">
                    {ev.priceINR === 0 ? "Free" : `₹${ev.priceINR.toLocaleString("en-IN")}`}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-xs px-2 py-0.5 rounded font-medium ${
                        ev.status === "published"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-red-50 text-red-700"
                      }`}
                    >
                      {ev.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => handleDelete(ev)}
                      className="text-xs font-medium text-red-600 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminEvents;
