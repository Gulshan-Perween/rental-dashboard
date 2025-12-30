import { useEffect, useState } from "react";
import OwnerLayout from "../../layouts/OwnerLayout";
import api from "../../api/axios";

export default function OwnerDashboard() {
  const [stats, setStats] = useState({
    vehicles: 0,
    bookings: 0,
  });

  const [loading, setLoading] = useState(true);

  const fetchDashboardStats = async () => {
    try {
      // 🔹 Owner vehicles
      const vehiclesRes = await api.get("/vehicles/owner");

      // 🔹 Owner bookings
      const bookingsRes = await api.get("/bookings/owner");

      setStats({
        vehicles: vehiclesRes.data.length || 0,
        bookings: bookingsRes.data.length || 0,
      });
    } catch (err) {
      console.error(
        "OWNER DASHBOARD ERROR 👉",
        err.response?.data || err.message
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  return (
    <OwnerLayout>
      <h1 className="text-3xl font-bold mb-6">Owner Dashboard</h1>

      {loading ? (
        <p className="text-gray-500">Loading dashboard...</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card title="My Vehicles" value={stats.vehicles} />
          <Card title="Active Bookings" value={stats.bookings} />
        </div>
      )}
    </OwnerLayout>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded-lg shadow-sm border">
      <p className="text-gray-500 text-sm">{title}</p>
      <h2 className="text-2xl font-bold text-gray-800">{value}</h2>
    </div>
  );
}
