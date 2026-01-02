

import { useEffect, useState } from "react";
import { FaUser, FaCalendarAlt, FaCheck, FaTimes } from "react-icons/fa";
import api from "../../api/axios";

const statusStyles = {
  PENDING: "bg-yellow-100 text-yellow-700",
  CONFIRMED: "bg-green-100 text-green-700",
  CANCELLED: "bg-red-100 text-red-700",
};

const AdminBookingsScreen = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(null);

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await api.get("/bookings/all");
      setBookings(res.data);
    } catch {
      setError("Unable to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const updateStatus = async (id, action) => {
    try {
      setActionLoading(id);
      await api.put(`/bookings/${id}/${action}`);
      fetchBookings();
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return <p className="text-gray-500">Loading bookings...</p>;
  }

  return (
    <div className="space-y-6 p-10">
      {/* HEADER */}
      <div className="flex justify-between items-center">
        <div className="">
          <h1 className="text-2xl font-semibold text-gray-800">
            Bookings
          </h1>
          <p className="text-sm text-gray-500">
            Manage all customer bookings
          </p>
        </div>

        <span className="bg-white border px-4 py-2 rounded-lg text-sm">
          Total: <strong>{bookings.length}</strong>
        </span>
      </div>

      {error && (
        <p className="text-red-500 bg-red-50 p-3 rounded">
          {error}
        </p>
      )}

      {!error && bookings.length === 0 && (
        <p className="text-gray-500">No bookings found</p>
      )}

      {/* BOOKINGS GRID */}
      <div className="flex flex-wrap gap-6 justify-center">
        {bookings.map((b) => (
          <div
            key={b._id}
            className="bg-white w-64 rounded-xl border shadow-sm p-5 hover:shadow-md transition"
          >
            {/* TOP */}
            <div className="flex justify-between items-start mb-3">
              <div>
                <h3 className="font-semibold text-lg">
                  {b.vehicle?.name}
                </h3>
                <p className="text-sm text-gray-500">
                  {b.vehicle?.type} • {b.vehicle?.city}
                </p>
              </div>

              <span
                className={`px-3 py-1 rounded-full text-xs font-semibold ${statusStyles[b.status]}`}
              >
                {b.status}
              </span>
            </div>

            {/* DETAILS */}
            <div className="space-y-2 text-sm text-gray-600">
              <p className="flex items-center gap-2">
                <FaUser className="text-gray-400" />
                {b.customer?.name}
              </p>

              <p className="flex items-center gap-2">
                <FaCalendarAlt className="text-gray-400" />
                {new Date(b.startDate).toDateString()} →{" "}
                {new Date(b.endDate).toDateString()}
              </p>

              <p>
                <strong>Total:</strong>{" "}
                <span className="text-gray-800 font-semibold">
                  ₹{b.totalPrice}
                </span>
              </p>
            </div>

            {/* ACTIONS */}
            {b.status === "PENDING" && (
              <div className="flex gap-3 mt-4">
                <button
                  disabled={actionLoading === b._id}
                  onClick={() => updateStatus(b._id, "confirm")}
                  className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 disabled:opacity-60"
                >
                  <FaCheck /> Confirm
                </button>

                <button
                  disabled={actionLoading === b._id}
                  onClick={() => updateStatus(b._id, "cancel")}
                  className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 disabled:opacity-60"
                >
                  <FaTimes /> Cancel
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminBookingsScreen;
