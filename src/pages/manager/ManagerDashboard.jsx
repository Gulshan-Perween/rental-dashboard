import DashboardLayout from "../../layouts/DashboardLayout";

export default function ManagerDashboard() {
  return (
    <DashboardLayout>
      <h1 className="text-3xl font-bold mb-6">Manager Dashboard</h1>

      <div className="grid grid-cols-2 gap-6">
        <Card title="Pending Vehicles" value="10" />
        <Card title="Approved Today" value="6" />
      </div>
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
