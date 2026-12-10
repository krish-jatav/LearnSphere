
import { Outlet } from "react-router-dom";
import InstructorSidebar from "../components/instructor/InstructorSidebar";
import InstructorTopbar from "../components/instructor/InstructorTopbar";

export default function InstructorLayout() {
  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      <aside className="hidden h-screen shrink-0 md:block">
        <InstructorSidebar />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <InstructorTopbar />

        <main className="min-h-0 flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-[1600px] py-6">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
