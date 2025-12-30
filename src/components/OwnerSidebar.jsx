import { useNavigate } from "react-router-dom";

const ownerMenu = [
  { label: "Dashboard", path: "/owner" },
  { label: "My Vehicles", path: "/owner/vehicles" },
  { label: "Add Vehicle", path: "/owner/add-vehicle" },
  { label: "Bookings", path: "/owner/bookings" },
];

export default function OwnerSidebar() {
  const navigate = useNavigate();

  return (
    <div className="w-64 bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-8">Rapido Owner</h1>

      <ul className="space-y-4">
        {ownerMenu.map((item) => (
          <li
            key={item.label}
            onClick={() => navigate(item.path)}
            className="cursor-pointer text-gray-300 hover:text-blue-400 transition"
          >
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
