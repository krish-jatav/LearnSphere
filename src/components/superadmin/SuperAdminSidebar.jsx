
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Building2,
  Users,
  GraduationCap,
  CreditCard,
  Receipt,
  ChartNoAxesCombined,
  Settings,
  Headset,
  ShieldCheck,
  ChevronLeft,
  LogOut,
    Activity,Bell, Settings2
} from "lucide-react";

const navigationGroups = [
  {
    title: "PLATFORM",
    items: [
      {
        label: "Dashboard",
        path: "/superadmin/dashboard",
        icon: LayoutDashboard,
      },
      {
        label: "Institutes",
        path: "/superadmin/institutes",
        icon: Building2,
      },
      {
        label: "Users",
        path: "/superadmin/users",
        icon: Users,
      },
      {
        label: "Students",
        path: "/superadmin/students",
        icon: GraduationCap,
      },
    ],
  },
  {
    title: "BILLING & ANALYTICS",
    items: [
      {
        label: "Subscriptions",
        path: "/superadmin/subscriptions",
        icon: CreditCard,
      },
      {
        label: "Payments",
        path: "/superadmin/payments",
        icon: Receipt,
      },
      {
        label: "Reports",
        path: "/superadmin/reports",
        icon: ChartNoAxesCombined,
      },
    ],
  },
  {
    title: "CONFIGURATION",

    items: [

{
  label: "Audit Logs",
  path: "/superadmin/audit-logs",
  icon: Activity,
},


{
  label: "Platform Configuration",
  path: "/superadmin/platform-configuration",
  icon: Settings2,
},


{
  label: "Roles & Permissions",
  path: "/superadmin/roles-permissions",
  icon: ShieldCheck,
},

{
  label: "Notifications",
  path: "/superadmin/notifications",
  icon: Bell,
},


      {
        label: "Settings",
        path: "/superadmin/settings",
        icon: Settings,
      },
      {
        label: "Support",
        path: "/superadmin/support",
        icon: Headset,
      },
    ],
  },
];

export default function SuperAdminSidebar() {
  return (
    <aside className="flex h-screen w-[260px] flex-col border-r border-slate-200 bg-white">
      {/* Brand */}
      <div className="flex h-[76px] shrink-0 items-center justify-between border-b border-slate-100 px-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
            <GraduationCap size={22} />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-slate-900">
              LearnSphere
            </h1>
            <p className="text-[11px] font-medium text-slate-500">
              Platform Administration
            </p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Collapse sidebar"
          className="hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 lg:block"
        >
          <ChevronLeft size={17} />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-7 overflow-y-auto px-3 py-6">
        {navigationGroups.map((group) => (
          <div key={group.title}>
            <p className="mb-3 px-3 text-[10px] font-bold tracking-[0.12em] text-slate-400">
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
                      `flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition ${
                        isActive
                          ? "bg-slate-900 text-white shadow-sm"
                          : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`
                    }
                  >
                    <Icon size={18} strokeWidth={1.8} />
                    <span>{item.label}</span>
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Security information */}
      <div className="mx-3 mb-4 rounded-xl border border-slate-200 bg-slate-50 p-3">
        <div className="flex items-center gap-2">
          <ShieldCheck size={17} className="text-emerald-600" />
          <span className="text-xs font-semibold text-slate-700">
            Secure Admin Access
          </span>
        </div>
        <p className="mt-2 text-[11px] leading-5 text-slate-500">
          Platform-wide administration and management.
        </p>
      </div>

      {/* Admin profile */}
      <div className="border-t border-slate-100 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
            SA
          </div>

          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-slate-800">
              Platform Admin
            </p>
            <p className="truncate text-xs text-slate-500">
              Super Administrator
            </p>
          </div>

          <button
            type="button"
            aria-label="Logout"
            className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-red-600"
          >
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </aside>
  );
}
