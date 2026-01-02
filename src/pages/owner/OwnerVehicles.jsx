import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function OwnerVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOwnerVehicles = async () => {
    try {
      // 🔑 Owner specific API (adjust if needed)
      const res = await api.get("/vehicles/owner");
      console.log("owner",res.data);
      setVehicles(res.data.vehicles || res.data);
    } catch (err) {
      console.error("FETCH OWNER VEHICLES ERROR 👉", err.response?.data || err.message);
      alert("Failed to fetch vehicles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOwnerVehicles();
  }, []);

  const deleteVehicle = async (id) => {
    if (!window.confirm("Delete this vehicle?")) return;

    try {
      await api.delete(`/vehicles/${id}`);
      fetchOwnerVehicles();
    } catch (err) {
      alert("Delete failed");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-600">Loading vehicles...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            My Vehicles
          </h1>
          <p className="text-sm text-gray-500">
            Vehicles added by you
          </p>
        </div>

        <div className="bg-white border px-4 py-2 rounded-lg text-sm">
          Total: <span className="font-semibold">{vehicles.length}</span>
        </div>
      </div>

      {/* Grid → 3 per row on desktop */}
      <div className="grid  grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {vehicles.map((v) => (
          <div
            key={v._id}
            className="bg-white border  rounded-lg shadow-sm hover:shadow-md transition"
          >
            {/* Image */}
            <img
              src={v.images[0] || "https://via.placeholder.com/400"}
              onError={(e) => (e.target.src = "https://via.placeholder.com/400")}
              alt={v.name}
              className="h-44 w-full object-cover rounded-t-lg"
            />

            {/* Content */}
            <div className="p-4">
              <h2 className="font-semibold text-gray-800">{v.name}</h2>
              <p className="text-sm text-gray-500">{v.brand}</p>

              <div className="flex justify-between items-center mt-3">
                <span className="text-xs bg-gray-100 px-3 py-1 rounded-full">
                  {v.type}
                </span>
                <span className="font-semibold">
                  ₹{v.pricePerDay}
                  <span className="text-sm text-gray-500"> /day</span>
                </span>
              </div>

              {/* Actions */}
              <div className="flex gap-2 mt-4">
                <button
                  className="flex-1 border rounded py-2 text-sm hover:bg-gray-100"
                  onClick={() => alert("Edit feature coming soon")}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteVehicle(v._id)}
                  className="flex-1 bg-red-500 text-white rounded py-2 text-sm hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {vehicles.length === 0 && (
        <div className="text-center text-gray-500 py-20">
          You have not added any vehicles yet
        </div>
      )}
    </div>
  );
}
