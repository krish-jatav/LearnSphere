import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  Layers,
  ClipboardCheck,
  ChartNoAxesCombined,
  Settings,
  HelpCircle,
  Building2,
  LogOut,
} from "lucide-react";

const navigation = [
  {
    title: "WORKSPACE",
    items: [
      { name: "Overview", path: "/institute/dashboard", icon: LayoutDashboard },
      { name: "Students", path: "/institute/students", icon: Users },
      { name: "Instructors", path: "/institute/instructors", icon: GraduationCap },
      { name: "Courses", path: "/institute/courses", icon: BookOpen },
      { name: "Batches", path: "/institute/batches", icon: Layers },
      { name: "Assessments", path: "/institute/assessments", icon: ClipboardCheck },
    ],
  },
  {
    title: "MANAGEMENT",
    items: [
      { name: "Reports", path: "/institute/reports", icon: ChartNoAxesCombined },
      { name: "Settings", path: "/institute/settings", icon: Settings },
      { name: "Help & Support", path: "/institute/support", icon: HelpCircle },
    ],
  },
];

export default function InstituteSidebar() {
  return (
    <aside className="flex h-screen w-[260px] flex-col border-r border-slate-200 bg-white">
      {/* Brand */}
      <div className="flex h-[76px] items-center gap-3 border-b border-slate-100 px-6">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
          <Building2 size={21} />
        </div>
        <div>
          <h1 className="text-lg font-bold tracking-tight text-slate-900">
            LearnSphere
          </h1>
          <p className="text-[11px] text-slate-400">
            Institute Workspace
          </p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-6">
        {navigation.map((group) => (
          <div key={group.title}>
            <p className="mb-3 px-3 text-[10px] font-semibold tracking-[1.2px] text-slate-400">
              {group.title}
            </p>

            <div className="space-y-1">
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    className={({ isActive }) =>
                      `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? "bg-indigo-600 text-white"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`
                    }
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    {item.name}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Institute profile */}
      <div className="border-t border-slate-100 p-4">
        <div className="flex items-center gap-3 rounded-lg p-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
            AS
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-800">
              Admin Sharma
            </p>
            <p className="text-xs text-slate-400">Institute Admin</p>
          </div>
          <LogOut size={17} className="cursor-pointer text-slate-400" />
        </div>
      </div>
    </aside>
  );
}