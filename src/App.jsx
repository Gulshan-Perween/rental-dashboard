import { BrowserRouter, Routes, Route } from "react-router-dom";
import RoleSelect from "./pages/RoleSelect";
import Login from "./auth/Login";
import AdminDashboard from "./pages/admin/AdminDashboard";
import OwnerDashboard from "./pages/owner/OwnerDashboard";
import ManagerDashboard from "./pages/manager/ManagerDashboard";
import ProtectedRoute from "./auth/ProtectedRoute";
import AdminVehicleForm from "./pages/admin/AddVehicleForm";
import AllVehicles from "./pages/admin/AllVehicles";
import OwnerVehicleForm from "./pages/owner/AddVehicle";
import OwnerVehicles from "./pages/owner/OwnerVehicles";
import AdminBookingsScreen from "./pages/admin/AdminBookingsScreen";
import OwnerBookings from "./pages/owner/OwnerBookings";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<RoleSelect />} />

        <Route path="/login/:role" element={<Login />} />

        <Route
          path="/admin"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }

        />

        <Route
          path="/admin/add-vehicle"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminVehicleForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/vehicles"
          element={
            <ProtectedRoute role="ADMIN">
              <AllVehicles />
            </ProtectedRoute>
          }
        />

        <Route
          path="/admin/bookings"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminBookingsScreen />
            </ProtectedRoute>
          }
        />
        

        <Route
          path="/owner"
          element={
            <ProtectedRoute role="OWNER">
              <OwnerDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/owner/add-vehicle"
          element={
            <ProtectedRoute role="OWNER">
              <OwnerVehicleForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/owner/vehicles"
          element={
            <ProtectedRoute role="OWNER">
              <OwnerVehicles />
            </ProtectedRoute>
          }
        />

        <Route
          path="/owner/bookings"
          element={
            <ProtectedRoute role="OWNER">
              <OwnerBookings />
            </ProtectedRoute>
          }
        />



        <Route
          path="/manager"
          element={
            <ProtectedRoute role="MANAGER">
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
