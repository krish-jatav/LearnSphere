
import { Outlet } from "react-router-dom";
import SuperAdminSidebar from "../components/superadmin/SuperAdminSidebar";
import SuperAdminTopbar from "../components/superadmin/SuperAdminTopbar";

export default function SuperAdminLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <aside className="hidden h-screen shrink-0 md:block">
        <SuperAdminSidebar />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <SuperAdminTopbar />

        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1600px] p-5 md:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
