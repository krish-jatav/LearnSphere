import { Outlet } from "react-router-dom";
import InstituteSidebar from "../components/institute/InstituteSidebar";
import InstituteTopbar from "../components/institute/InstituteTopbar";

export default function InstituteLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <aside className="hidden h-screen shrink-0 md:block">
        <InstituteSidebar />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <InstituteTopbar />

        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1600px] p-5 md:p-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}