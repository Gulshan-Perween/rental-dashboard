import { useNavigate } from "react-router-dom";

export default function RoleSelect() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-xl w-96 text-center">
        <h1 className="text-white text-2xl mb-6">Select Your Role</h1>

        <button
          onClick={() => navigate("/login/admin")}
          className="w-full mb-3 py-2 bg-blue-600 text-white rounded"
        >
          Admin
        </button>

        <button
          onClick={() => navigate("/login/manager")}
          className="w-full mb-3 py-2 bg-green-600 text-white rounded"
        >
          Manager
        </button>

        <button
          onClick={() => navigate("/login/owner")}
          className="w-full py-2 bg-purple-600 text-white rounded"
        >
          Owner
        </button>
      </div>
    </div>
  );
}
