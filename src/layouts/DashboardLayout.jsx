
import { Outlet } from "react-router-dom";
import Sidebar from "../components/dashboard/Sidebar";
import Topbar from "../components/dashboard/Topbar";

export default function DashboardLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Fixed Sidebar */}
      <aside className="hidden h-screen shrink-0 md:block">
        <Sidebar />
      </aside>

      {/* Dashboard Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Fixed Topbar */}
        <div className="shrink-0">
          <Topbar />
        </div>

        {/* Scrollable Content */}
        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1600px] py-4 ">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
