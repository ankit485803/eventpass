
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../../api/axios";

const Attendees = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [events, setEvents] = useState([]);
  const [selectedId, setSelectedId] = useState(searchParams.get("eventId") || "");
  const [attendees, setAttendees] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/events/my").then(({ data }) => {
      setEvents(data.events);
      if (!selectedId && data.events.length > 0) {
        setSelectedId(data.events[0]._id);
      }
    });
  }, []);

  useEffect(() => {
    if (!selectedId) return;
    setSearchParams({ eventId: selectedId }, { replace: true });
    setLoading(true);
    api
      .get(`/events/${selectedId}/attendees`)
      .then(({ data }) => setAttendees(data.attendees))
      .catch(() => setAttendees([]))
      .finally(() => setLoading(false));
  }, [selectedId]);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Event Attendees</h2>
          <p className="text-sm text-slate-500">Track registered students and ticket codes</p>
        </div>

        <select
          value={selectedId}
          onChange={(e) => setSelectedId(e.target.value)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {events.length === 0 && <option value="">No events found</option>}
          {events.map((ev) => (
            <option key={ev._id} value={ev._id}>
              {ev.title}
            </option>
          ))}
        </select>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        {loading ? (
          <p className="p-6 text-sm text-slate-500">Loading attendees...</p>
        ) : attendees.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No bookings for this event yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                <tr>
                  <th className="px-4 py-3">Ticket Code</th>
                  <th className="px-4 py-3">Student Name</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Amount (INR)</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3">Booked At</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {attendees.map((a) => (
                  <tr key={a.bookingId} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs text-indigo-700 font-medium">
                      {a.ticketCode}
                    </td>
                    <td className="px-4 py-3 text-slate-900 font-medium">{a.name}</td>
                    <td className="px-4 py-3 text-slate-600">{a.email}</td>
                    <td className="px-4 py-3 text-slate-700">
                      {a.amountINR === 0 ? "Free" : `₹${a.amountINR.toLocaleString("en-IN")}`}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-medium">
                        {a.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-slate-500 text-xs">
                      {new Date(a.bookedAt).toLocaleString("en-IN")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Attendees;
