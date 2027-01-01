
import { useEffect, useState } from "react";
import api from "../../api/axios";

const AdminBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/admin/bookings")
      .then(({ data }) => setBookings(data.bookings))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-sm text-slate-500">Loading bookings...</p>;

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-slate-900">All Bookings</h2>
        <p className="text-sm text-slate-500">Platform-wide ticket reservations</p>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        {bookings.length === 0 ? (
          <p className="p-6 text-sm text-slate-500">No bookings recorded yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-600 text-xs uppercase">
                <tr>
                  <th className="px-4 py-3">Ticket Code</th>
                  <th className="px-4 py-3">Student</th>
                  <th className="px-4 py-3">Event</th>
                  <th className="px-4 py-3">Qty</th>
                  <th className="px-4 py-3">Amount (INR)</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {bookings.map((b) => (
                  <tr key={b._id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono text-xs text-indigo-700 font-medium">
                      {b.ticketCode}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-900">{b.studentId?.name || "Deleted"}</p>
                      <p className="text-xs text-slate-500">{b.studentId?.email}</p>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{b.eventId?.title || "Deleted"}</td>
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
        )}
      </div>
    </div>
  );
};

export default AdminBookings;
