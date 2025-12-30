

// import { useState } from "react";
// import api from "../../api/axios";

// export default function AdminVehicleForm({ onClose, onSuccess }) {
//   const [form, setForm] = useState({
//     name: "",
//     type: "CAR",
//     brand: "",
//     pricePerDay: "",
//     imageUrl: "",
//   });

//   const submit = async () => {
//     try {
//       await api.post("/vehicles", {
//         ...form,
//         pricePerDay: Number(form.pricePerDay),
//       });

//       onSuccess();
//       onClose();
//     } catch (err) {
//       alert("Failed to add vehicle");
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
//       <div className="bg-white p-6 rounded w-96">
//         <h2 className="text-xl font-bold mb-4">Add Vehicle</h2>

//         <input
//           className="w-full mb-3 border p-2"
//           placeholder="Vehicle Name"
//           onChange={(e) => setForm({ ...form, name: e.target.value })}
//         />

//         <input
//           className="w-full mb-3 border p-2"
//           placeholder="Brand"
//           onChange={(e) => setForm({ ...form, brand: e.target.value })}
//         />

//         <select
//           className="w-full mb-3 border p-2"
//           onChange={(e) => setForm({ ...form, type: e.target.value })}
//         >
//           <option value="CAR">Car</option>
//           <option value="BIKE">Bike</option>
//         </select>

//         <input
//           type="number"
//           className="w-full mb-3 border p-2"
//           placeholder="Price per day"
//           onChange={(e) => setForm({ ...form, pricePerDay: e.target.value })}
//         />

//         {/* ✅ Image URL */}
//         <input
//           className="w-full mb-3 border p-2"
//           placeholder="Image URL (https://...)"
//           onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
//         />

//         {/* ✅ Preview */}
//         {form.imageUrl && (
//           <img
//             src={form.imageUrl}
//             alt="Vehicle"
//             className="w-full h-40 object-cover rounded mb-3"
//           />
//         )}

//         <div className="flex justify-end gap-3">
//           <button onClick={onClose} className="px-4 py-1 border rounded">
//             Cancel
//           </button>
//           <button
//             onClick={submit}
//             className="px-4 py-1 bg-blue-600 text-white rounded"
//           >
//             Add
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";
import api from "../../api/axios";

export default function AdminVehicleForm({ onClose, onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    brand: "",
    type: "car",
    city: "",
    pricePerDay: "",
    imageUrl: "",
    description: "",
    fuelType: "Petrol",
    transmission: "Manual",
    seats: "",
    mileage: "",
    year: "",
    features: "",
    pickupLocation: "",
  });

  const submit = async () => {
    try {
      await api.post("/vehicles", {
        name: form.name,
        brand: form.brand,
        type: form.type,
        city: form.city,
        pricePerDay: Number(form.pricePerDay),
        images: form.imageUrl ? [form.imageUrl] : [],
        description: form.description,
        fuelType: form.fuelType,
        transmission: form.transmission,
        seats: form.seats ? Number(form.seats) : undefined,
        mileage: form.mileage,
        year: form.year ? Number(form.year) : undefined,
        features: form.features
          ? form.features.split(",").map((f) => f.trim())
          : [],
        pickupLocation: form.pickupLocation,
      });

      onSuccess?.();
      onClose?.();
    } catch (err) {
      console.error(
        "ADMIN ADD VEHICLE ERROR 👉",
        err.response?.data || err.message
      );
      alert(err.response?.data?.message || "Failed to add vehicle");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-[420px] max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">Add Vehicle (Admin)</h2>

        <input
          className="w-full mb-3 border p-2 rounded"
          placeholder="Vehicle Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          className="w-full mb-3 border p-2 rounded"
          placeholder="Brand"
          onChange={(e) => setForm({ ...form, brand: e.target.value })}
        />

        <select
          className="w-full mb-3 border p-2 rounded"
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="car">Car</option>
          <option value="bike">Bike</option>
        </select>

        <input
          className="w-full mb-3 border p-2 rounded"
          placeholder="City"
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />

        <input
          type="number"
          className="w-full mb-3 border p-2 rounded"
          placeholder="Price per day"
          onChange={(e) =>
            setForm({ ...form, pricePerDay: e.target.value })
          }
        />

        <input
          className="w-full mb-3 border p-2 rounded"
          placeholder="Image URL (https://...)"
          onChange={(e) =>
            setForm({ ...form, imageUrl: e.target.value })
          }
        />

        {form.imageUrl && (
          <img
            src={form.imageUrl}
            alt="Vehicle"
            className="w-full h-40 object-cover rounded mb-3"
          />
        )}

        <textarea
          className="w-full mb-3 border p-2 rounded"
          placeholder="Description"
          onChange={(e) =>
            setForm({ ...form, description: e.target.value })
          }
        />

        <select
          className="w-full mb-3 border p-2 rounded"
          onChange={(e) =>
            setForm({ ...form, fuelType: e.target.value })
          }
        >
          <option>Petrol</option>
          <option>Diesel</option>
          <option>Electric</option>
        </select>

        <select
          className="w-full mb-3 border p-2 rounded"
          onChange={(e) =>
            setForm({ ...form, transmission: e.target.value })
          }
        >
          <option>Manual</option>
          <option>Automatic</option>
        </select>

        <input
          type="number"
          className="w-full mb-3 border p-2 rounded"
          placeholder="Seats"
          onChange={(e) =>
            setForm({ ...form, seats: e.target.value })
          }
        />

        <input
          className="w-full mb-3 border p-2 rounded"
          placeholder="Mileage (e.g. 18 km/l)"
          onChange={(e) =>
            setForm({ ...form, mileage: e.target.value })
          }
        />

        <input
          type="number"
          className="w-full mb-3 border p-2 rounded"
          placeholder="Model Year"
          onChange={(e) =>
            setForm({ ...form, year: e.target.value })
          }
        />

        <input
          className="w-full mb-3 border p-2 rounded"
          placeholder="Features (comma separated)"
          onChange={(e) =>
            setForm({ ...form, features: e.target.value })
          }
        />

        <input
          className="w-full mb-4 border p-2 rounded"
          placeholder="Pickup Location"
          onChange={(e) =>
            setForm({ ...form, pickupLocation: e.target.value })
          }
        />

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>
          <button
            onClick={submit}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Add Vehicle
          </button>
        </div>
      </div>
    </div>
  );
}
