
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Users,
  Layers,
  ClipboardCheck,
  ChartNoAxesCombined,
  Settings,
  HelpCircle,
  GraduationCap,
  LogOut,
} from "lucide-react";

const links = [
  {
    label: "Overview",
    path: "/instructor/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "My Courses",
    path: "/instructor/courses",
    icon: BookOpen,
  },
  {
    label: "My Batches",
    path: "/instructor/batches",
    icon: Layers,
  },
  {
    label: "Students",
    path: "/instructor/students",
    icon: Users,
  },
  {
    label: "Assessments",
    path: "/instructor/assessments",
    icon: ClipboardCheck,
  },
  {
    label: "Reports",
    path: "/instructor/reports",
    icon: ChartNoAxesCombined,
  },
];

export default function InstructorSidebar() {
  return (
    <aside className="flex h-full w-[260px] flex-col border-r border-slate-200 bg-white">
      <div className="flex h-[76px] items-center gap-3 border-b border-slate-100 px-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
          <GraduationCap size={21} />
        </div>
        <div>
          <h2 className="font-semibold tracking-tight text-slate-900">
            LearnSphere
          </h2>
          <p className="text-xs text-slate-400">Instructor Workspace</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Workspace
        </p>

        <nav className="space-y-1">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                <Icon size={18} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <p className="mb-3 mt-9 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
          Support
        </p>

        <nav className="space-y-1">
          <NavLink
            to="/instructor/settings"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                isActive
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`
            }
          >
            <Settings size={18} />
            Settings
          </NavLink>

          <NavLink
            to="/instructor/support"
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
                isActive
                  ? "bg-slate-900 text-white"
                  : "text-slate-600 hover:bg-slate-100"
              }`
            }
          >
            <HelpCircle size={18} />
            Help & Support
          </NavLink>
        </nav>
      </div>

      <div className="border-t border-slate-100 p-4">
        <div className="flex items-center gap-3 rounded-lg p-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700">
            KJ
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-slate-800">
              Instructor Account
            </p>
            <p className="text-xs text-slate-400">Instructor</p>
          </div>
          <LogOut size={17} className="text-slate-400" />
        </div>
      </div>
    </aside>
  );
}
