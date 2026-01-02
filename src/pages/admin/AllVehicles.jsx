import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AllVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  console.log("vehicles", vehicles);

  const fetchVehicles = async () => {
    try {
      const res = await api.get("/vehicles");
      console.log(res.data);
      setVehicles(res.data.vehicles || res.data);
      // setVehicles(res);
    } catch (err) {
      alert("Failed to fetch vehicles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const deleteVehicle = async (id) => {
    if (!window.confirm("Delete this vehicle?")) return;
    try {
      await api.delete(`/vehicles/${id}`);
      fetchVehicles();
    } catch {
      alert("Delete failed");
    }
  };

  const updateVehicle = async () => {
    try {
      await api.put(`/vehicles/${editing._id}`, {
        ...editing,
        pricePerDay: Number(editing.pricePerDay),
      });
      setEditing(null);
      fetchVehicles();
    } catch {
      alert("Update failed");
    }
  };

  if (loading) {
    return (
  <div className="space-y-6">
    {/* Header */}
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-2xl font-semibold text-gray-800">
          All Vehicles
        </h1>
        <p className="text-sm text-gray-500">
          Manage your vehicle inventory
        </p>
      </div>

      <div className="bg-white border px-4 py-2 rounded-lg text-sm">
        Total: <span className="font-semibold">{vehicles.length}</span>
      </div>
    </div>

    {/* Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {/* cards */}
    </div>
  </div>
);

  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-gray-800">
            All Vehicles
          </h1>
          <p className="text-sm text-gray-500">
            Manage your vehicle inventory
          </p>
        </div>

        <div className="bg-white border px-4 py-2 rounded-lg text-sm">
          Total: <span className="font-semibold">{vehicles.length}</span>
        </div>
      </div>

      {/* GRID → DESKTOP = 3 */}
      {/* grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 */}
      <div className="flex flex-wrap gap-6 justify-center">
        {vehicles.map((v) => (
          <div
            key={v._id}
            className="bg-white border w-64 rounded-lg shadow-sm hover:shadow-md transition"
          >
            {/* Image */}
            <img
              src={v.images || "https://via.placeholder.com/400"}
              onError={(e) =>
                (e.target.src = "https://via.placeholder.com/400")
              }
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
                  onClick={() => setEditing(v)}
                  className="flex-1 border rounded py-2 text-sm hover:bg-gray-100"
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
          No vehicles added yet
        </div>
      )}

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white w-full max-w-md rounded-lg p-6 shadow-lg">
            <h2 className="text-lg font-semibold mb-4">
              Update Vehicle
            </h2>

            <div className="space-y-3">
              <input
                className="w-full border rounded px-3 py-2 text-sm"
                value={editing.name}
                onChange={(e) =>
                  setEditing({ ...editing, name: e.target.value })
                }
                placeholder="Vehicle name"
              />

              <input
                className="w-full border rounded px-3 py-2 text-sm"
                value={editing.brand}
                onChange={(e) =>
                  setEditing({ ...editing, brand: e.target.value })
                }
                placeholder="Brand"
              />

              <select
                className="w-full border rounded px-3 py-2 text-sm"
                value={editing.type}
                onChange={(e) =>
                  setEditing({ ...editing, type: e.target.value })
                }
              >
                <option value="CAR">Car</option>
                <option value="BIKE">Bike</option>
              </select>

              <input
                type="number"
                className="w-full border rounded px-3 py-2 text-sm"
                value={editing.pricePerDay}
                onChange={(e) =>
                  setEditing({ ...editing, pricePerDay: e.target.value })
                }
                placeholder="Price per day"
              />

              <input
                className="w-full border rounded px-3 py-2 text-sm"
                value={editing.imageUrl || ""}
                onChange={(e) =>
                  setEditing({ ...editing, imageUrl: e.target.value })
                }
                placeholder="Image URL"
              />
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setEditing(null)}
                className="px-4 py-2 border rounded text-sm"
              >
                Cancel
              </button>
              <button
                onClick={updateVehicle}
                className="px-4 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
