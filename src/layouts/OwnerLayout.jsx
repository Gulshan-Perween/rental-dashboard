import OwnerSidebar from "../components/OwnerSidebar";
import Navbar from "../components/Navbar";

export default function OwnerLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <OwnerSidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />

        {/* 🔑 ONLY place where padding exists */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
