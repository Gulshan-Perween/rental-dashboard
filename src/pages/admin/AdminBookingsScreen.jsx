import { useEffect, useState } from "react";
import { FaUser, FaCalendarAlt, FaCheck, FaTimes } from "react-icons/fa";

const AdminBookingsScreen = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionLoading, setActionLoading] = useState(null); // bookingId

  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch("http://localhost:3000/api/bookings/all", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });

      if (!res.ok) {
        throw new Error("Failed to fetch bookings");
      }

      const data = await res.json();
      console.log("ADMIN BOOKINGS 👉", data);
      setBookings(data);
    } catch (err) {
      console.error("Fetch bookings error:", err.message);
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

      const res = await fetch(
        `http://localhost:3000/api/bookings/${id}/${action}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );

      if (!res.ok) {
        throw new Error("Action failed");
      }

      fetchBookings();
    } catch (err) {
      console.error("Update status error:", err.message);
      alert("Failed to update booking");
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 20 }}>
        <h2>All Bookings</h2>
        <p>Loading bookings...</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 20 }}>
      <h2>All Bookings</h2>

      {/* ERROR STATE */}
      {error && (
        <p style={{ color: "red", marginTop: 10 }}>{error}</p>
      )}

      {/* EMPTY STATE */}
      {!error && bookings.length === 0 && (
        <p style={{ marginTop: 20, color: "gray" }}>
          No bookings found
        </p>
      )}

      {/* BOOKINGS LIST */}
      {bookings.map((b) => (
        <div
          key={b._id}
          style={{
            background: "#fff",
            padding: 16,
            marginBottom: 16,
            borderRadius: 8,
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
          }}
        >
          <h3>{b.vehicle?.name || "Vehicle"}</h3>
          <p>
            {b.vehicle?.type} • {b.vehicle?.city}
          </p>

          <p>
            <FaUser /> {b.customer?.name || "User"}
          </p>

          <p>
            <FaCalendarAlt />{" "}
            {b.startDate
              ? new Date(b.startDate).toDateString()
              : "N/A"}{" "}
            →{" "}
            {b.endDate
              ? new Date(b.endDate).toDateString()
              : "N/A"}
          </p>

          <p>
            <strong>Total:</strong> ₹{b.totalPrice}
          </p>

          <p>
            <strong>Status:</strong>{" "}
            <span
              style={{
                color:
                  b.status === "CONFIRMED"
                    ? "green"
                    : b.status === "CANCELLED"
                    ? "red"
                    : "orange",
                fontWeight: "bold",
              }}
            >
              {b.status}
            </span>
          </p>

          {b.status === "PENDING" && (
            <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
              <button
                disabled={actionLoading === b._id}
                onClick={() => updateStatus(b._id, "confirm")}
                style={{
                  background: "green",
                  color: "#fff",
                  padding: "6px 12px",
                  border: "none",
                  cursor: "pointer",
                  opacity: actionLoading === b._id ? 0.6 : 1,
                }}
              >
                <FaCheck />{" "}
                {actionLoading === b._id ? "Processing..." : "Confirm"}
              </button>

              <button
                disabled={actionLoading === b._id}
                onClick={() => updateStatus(b._id, "cancel")}
                style={{
                  background: "red",
                  color: "#fff",
                  padding: "6px 12px",
                  border: "none",
                  cursor: "pointer",
                  opacity: actionLoading === b._id ? 0.6 : 1,
                }}
              >
                <FaTimes />{" "}
                {actionLoading === b._id ? "Processing..." : "Cancel"}
              </button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdminBookingsScreen;
