
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  ChartNoAxesCombined,
  ClipboardList,
  Bookmark,
  Settings,
  HelpCircle,
  LogOut,
  GraduationCap,
  ChevronLeft,
} from "lucide-react";

const mainLinks = [
  { name: "Overview", path: "/student/dashboard", icon: LayoutDashboard },
  { name: "My Courses", path: "/student/courses", icon: BookOpen },
  { name: "My Learning", path: "/student/learning", icon: GraduationCap },
  { name: "Assessments", path: "/student/assessments", icon: ClipboardList },
  { name: "My Progress", path: "/student/progress", icon: ChartNoAxesCombined },
  { name: "Saved Items", path: "/student/saved", icon: Bookmark },
];

const bottomLinks = [
  { name: "Settings", path: "/student/settings", icon: Settings },
  { name: "Help & Support", path: "/student/support", icon: HelpCircle },
];

export default function Sidebar() {
  return (
    <aside className="flex h-screen w-[260px] shrink-0 flex-col border-r border-slate-200 bg-white">
      {/* Logo */}
      <div className="flex h-[76px] items-center justify-between border-b border-slate-100 px-6">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-950 text-white">
            <BookOpen size={19} />
          </div>
          <span className="text-lg font-semibold tracking-tight text-slate-900">
            LearnSphere
          </span>
        </div>

        <button className="text-slate-400 hover:text-slate-900" aria-label="Collapse sidebar">
          <ChevronLeft size={18} />
        </button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-7">
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
          Workspace
        </p>

        <nav className="space-y-1">
          {mainLinks.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/student/dashboard"}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition ${
                    isActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                <Icon size={18} strokeWidth={1.8} />
                {link.name}
              </NavLink>
            );
          })}
        </nav>

        <p className="mb-3 mt-10 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400">
          Preferences
        </p>

        <nav className="space-y-1">
          {bottomLinks.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition ${
                    isActive
                      ? "bg-slate-900 text-white"
                      : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                  }`
                }
              >
                <Icon size={18} strokeWidth={1.8} />
                {link.name}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Profile */}
      <div className="border-t border-slate-100 p-4">
        <div className="flex items-center gap-3 rounded-lg p-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700">
            KJ
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-800">
              Learner Account
            </p>
            <p className="text-xs text-slate-400">Student</p>
          </div>

          <button aria-label="Sign out" className="text-slate-400 hover:text-red-500">
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
}
