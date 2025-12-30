import { useEffect, useState } from "react";
import api from "../../api/axios";
import DashboardLayout from "../../layouts/DashboardLayout";
import AddVehicleForm from "./AddVehicleForm";


export default function AdminDashboard() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const fetchVehicles = async () => {
    try {
      const res = await api.get("/vehicles");
      setVehicles(res.data);
    } catch (err) {
      console.error("Fetch vehicles error", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const totalVehicles = vehicles.length;
  const pendingVehicles = vehicles.filter(v => v.status === "PENDING").length;
  const activeOwners = new Set(vehicles.map(v => v.owner)).size;

  return (
    <DashboardLayout>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>

        <button
          onClick={() => setShowForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          + Add Vehicle
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <Card title="Total Vehicles" value={totalVehicles} />
        <Card title="Pending Approvals" value={pendingVehicles} />
        <Card title="Active Owners" value={activeOwners} />
      </div>

      {/* Vehicle Table */}
      <div className="bg-white rounded shadow p-4">
        <h2 className="text-xl font-semibold mb-4">All Vehicles</h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <table className="w-full text-left border">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2">Name</th>
                <th className="p-2">Type</th>
                <th className="p-2">Price/Day</th>
                <th className="p-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map(v => (
                <tr key={v._id} className="border-t">
                  <td className="p-2">{v.name}</td>
                  <td className="p-2">{v.type}</td>
                  <td className="p-2">₹{v.pricePerDay}</td>
                  <td className="p-2">{v.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Add Vehicle Modal */}
      {showForm && (
        <AddVehicleForm
          onClose={() => setShowForm(false)}
          onSuccess={fetchVehicles}
        />
      )}
    </DashboardLayout>
  );
}

function Card({ title, value }) {
  return (
    <div className="bg-white p-6 rounded shadow">
      <p className="text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}
