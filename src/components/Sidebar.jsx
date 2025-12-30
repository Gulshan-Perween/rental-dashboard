import { useNavigate } from "react-router-dom";

const menu = {
  ADMIN: [
    { label: "Dashboard", path: "/admin" },
    { label: "All Vehicles", path: "/admin/vehicles" },
    { label: "Bookings", path: "/admin/bookings" },
  ],
  OWNER: [
    { label: "Dashboard", path: "/owner" },
    { label: "My Vehicles", path: "/owner" },
    { label: "Add Vehicle", path: "/owner" },
  ],
  MANAGER: [
    { label: "Dashboard", path: "/manager" },
    { label: "Approve Vehicles", path: "/manager" },
  ],
};

export default function Sidebar() {
  const role = localStorage.getItem("role");
  const navigate = useNavigate();

  return (
    <div className="w-64 bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-8">Rapido Admin</h1>

      <ul className="space-y-4">
        {menu[role]?.map((item) => (
          <li
            key={item.label}
            onClick={() => navigate(item.path)}
            className="cursor-pointer hover:text-blue-400"
          >
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
