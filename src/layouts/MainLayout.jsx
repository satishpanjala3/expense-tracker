import { Outlet } from "react-router-dom";
import TopNavbar from "../components/layout/TopNavbar";

const MainLayout = () => {
  return (
    <div className="min-h-screen bg-slate-100">

      {/* Header */}
      <TopNavbar />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-6">
        <Outlet />
      </main>

    </div>
  );
};

export default MainLayout;