import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function OwnerBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await api.get("/bookings/owner");
      setBookings(res.data || []);
    } catch (err) {
      console.error(
        "FETCH OWNER BOOKINGS ERROR 👉",
        err.response?.data || err.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading bookings...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">
          My Vehicle Bookings
        </h1>
        <p className="text-sm text-gray-500">
          Bookings made on your vehicles
        </p>
      </div>

      {/* Empty State */}
      {bookings.length === 0 && (
        <div className="text-center text-gray-500 py-20">
          No bookings yet
        </div>
      )}

      {/* Bookings List */}
      <div className="space-y-4">
        {bookings.map((b) => (
          <div
            key={b._id}
            className="bg-white border rounded-lg p-4 shadow-sm"
          >
            <div className="flex justify-between items-start">
              <div>
                <h2 className="font-semibold text-gray-800">
                  {b.vehicle?.brand} {b.vehicle?.name}
                </h2>
                <p className="text-sm text-gray-500">
                  {b.vehicle?.city}
                </p>
              </div>

              <span
                className={`px-3 py-1 text-xs rounded-full font-medium ${
                  b.status === "CONFIRMED"
                    ? "bg-green-100 text-green-700"
                    : b.status === "CANCELLED"
                    ? "bg-red-100 text-red-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {b.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-4 text-sm">
              <div>
                <p className="text-gray-500">Customer</p>
                <p className="font-medium">{b.customer?.name}</p>
              </div>

              <div>
                <p className="text-gray-500">Total Amount</p>
                <p className="font-medium">₹{b.totalPrice}</p>
              </div>

              <div>
                <p className="text-gray-500">From</p>
                <p className="font-medium">
                  {new Date(b.startDate).toDateString()}
                </p>
              </div>

              <div>
                <p className="text-gray-500">To</p>
                <p className="font-medium">
                  {new Date(b.endDate).toDateString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
