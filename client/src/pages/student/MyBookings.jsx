
import { useEffect, useState } from "react";
import api from "../../api/axios";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/bookings/my")
      .then(({ data }) => setBookings(data.bookings))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-sm text-slate-500">Loading your bookings...</p>;

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">My Bookings</h2>
        <p className="text-sm text-slate-500">Your reserved tickets and ticket codes</p>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-sm text-slate-600">
          You haven&apos;t booked any events yet.
        </div>
      ) : (
        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                <tr>
                  <th className="px-4 py-3">Ticket Code</th>
                  <th className="px-4 py-3">Event</th>
                  <th className="px-4 py-3">Date & Venue</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Amount (INR)</th>
                  <th className="px-4 py-3">Payment</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs text-indigo-700 font-medium">
                      {b.ticketCode}
                    </td>
                    <td className="px-4 py-3 font-medium text-slate-900">
                      {b.eventId?.title || "Deleted Event"}
                    </td>
                    <td className="px-4 py-3 text-slate-600 text-xs">
                      {b.eventId
                        ? `${new Date(b.eventId.date).toLocaleDateString("en-IN")} · ${b.eventId.venue}`
                        : "N/A"}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{b.quantity || 1}</td>
                    <td className="px-4 py-3 text-slate-700">
                      {b.amountINR === 0 ? "Free" : `₹${b.amountINR.toLocaleString("en-IN")}`}
                    </td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-medium">
                        {b.paymentStatus}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
