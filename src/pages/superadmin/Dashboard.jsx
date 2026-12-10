
import {
  Building2,
  Users,
  GraduationCap,
  CreditCard,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  Activity,
  Clock3,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

const overviewStats = [
  {
    label: "Total Institutes",
    value: "128",
    change: "+12.8%",
    positive: true,
    icon: Building2,
    color: "bg-blue-50 text-blue-600",
  },
  {
    label: "Total Users",
    value: "12,840",
    change: "+8.4%",
    positive: true,
    icon: Users,
    color: "bg-violet-50 text-violet-600",
  },
  {
    label: "Active Students",
    value: "9,620",
    change: "+10.2%",
    positive: true,
    icon: GraduationCap,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    label: "Monthly Revenue",
    value: "₹4.8L",
    change: "+6.5%",
    positive: true,
    icon: CreditCard,
    color: "bg-amber-50 text-amber-600",
  },
];

const growthData = [
  { month: "Jul", institutes: 62, users: 4200 },
  { month: "Aug", institutes: 74, users: 5100 },
  { month: "Sep", institutes: 81, users: 5900 },
  { month: "Oct", institutes: 93, users: 7200 },
  { month: "Nov", institutes: 109, users: 8900 },
  { month: "Dec", institutes: 128, users: 12840 },
];

const revenueData = [
  { month: "Jul", revenue: 2.1 },
  { month: "Aug", revenue: 2.6 },
  { month: "Sep", revenue: 3.0 },
  { month: "Oct", revenue: 3.4 },
  { month: "Nov", revenue: 4.1 },
  { month: "Dec", revenue: 4.8 },
];

const recentInstitutes = [
  {
    name: "Bright Future Institute",
    email: "admin@brightfuture.edu",
    date: "09 Dec 2026",
    plan: "Professional",
    status: "Active",
  },
  {
    name: "Tech Skills Academy",
    email: "contact@techskills.edu",
    date: "08 Dec 2026",
    plan: "Basic",
    status: "Active",
  },
  {
    name: "NextGen Learning Center",
    email: "hello@nextgen.edu",
    date: "07 Dec 2026",
    plan: "Enterprise",
    status: "Pending",
  },
  {
    name: "Digital Career Institute",
    email: "info@digitalcareer.edu",
    date: "06 Dec 2026",
    plan: "Professional",
    status: "Active",
  },
];

const activities = [
  {
    title: "New institute registered",
    description: "Bright Future Institute joined LearnSphere.",
    time: "10 minutes ago",
    icon: Building2,
    color: "bg-blue-50 text-blue-600",
  },
  {
    title: "Subscription activated",
    description: "Tech Skills Academy activated its plan.",
    time: "45 minutes ago",
    icon: CheckCircle2,
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    title: "Payment received",
    description: "A subscription payment was recorded.",
    time: "2 hours ago",
    icon: CreditCard,
    color: "bg-violet-50 text-violet-600",
  },
  {
    title: "Verification pending",
    description: "An institute is awaiting verification.",
    time: "4 hours ago",
    icon: AlertCircle,
    color: "bg-amber-50 text-amber-600",
  },
];

function StatCard({ item }) {
  const Icon = item.icon;
  const ChangeIcon = item.positive ? ArrowUpRight : ArrowDownRight;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-lg ${item.color}`}>
          <Icon size={21} />
        </div>
        <span className={`flex items-center gap-1 text-xs font-medium ${
          item.positive ? "text-emerald-600" : "text-red-600"
        }`}>
          <ChangeIcon size={14} />
          {item.change}
        </span>
      </div>

      <p className="mt-5 text-sm text-slate-500">{item.label}</p>
      <h3 className="mt-1 text-2xl font-semibold text-slate-900">
        {item.value}
      </h3>
    </div>
  );
}

function StatusBadge({ status }) {
  const styles = {
    Active: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Suspended: "bg-red-50 text-red-700",
  };

  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${styles[status] || "bg-slate-100 text-slate-600"}`}>
      {status}
    </span>
  );
}

export default function Dashboard() {
  return (
    <div className="space-y-7 pb-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">
            Platform / Overview
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-900">
            Platform Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor platform growth, institutes, users and revenue.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600">
          <Activity size={16} className="text-emerald-600" />
          Platform overview
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {overviewStats.map((item) => (
          <StatCard key={item.label} item={item} />
        ))}
      </div>

      {/* Growth and revenue */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-slate-900">
                Platform Growth
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Institute and user growth over the last six months
              </p>
            </div>
            <span className="text-xs text-slate-400">Jul – Dec 2026</span>
          </div>

          <div className="mt-6 h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="usersGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.18} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="users"
                  name="Users"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  fill="url(#usersGradient)"
                />
                <Area
                  type="monotone"
                  dataKey="institutes"
                  name="Institutes"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="transparent"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">
            Revenue Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monthly subscription revenue
          </p>

          <div className="mt-6">
            <p className="text-3xl font-semibold text-slate-900">₹4.8L</p>
            <p className="mt-1 flex items-center gap-1 text-xs font-medium text-emerald-600">
              <TrendingUp size={14} />
              6.5% growth
            </p>
          </div>

          <div className="mt-5 h-[190px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip formatter={(value) => [`₹${value}L`, "Revenue"]} />
                <Bar dataKey="revenue" fill="#2563eb" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Recent institutes */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 p-5">
          <div>
            <h2 className="font-semibold text-slate-900">
              Recently Registered Institutes
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Latest institute registrations on the platform
            </p>
          </div>

          <button className="text-sm font-medium text-blue-600 hover:text-blue-700">
            View all
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Institute</th>
                <th className="px-5 py-4 font-medium">Registration Date</th>
                <th className="px-5 py-4 font-medium">Subscription</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {recentInstitutes.map((institute) => (
                <tr key={institute.email} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">
                      {institute.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {institute.email}
                    </p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {institute.date}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {institute.plan}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={institute.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <button
                      aria-label={`More actions for ${institute.name}`}
                      className="rounded-lg p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                    >
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent activity */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Recent Platform Activity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Latest events across LearnSphere
            </p>
          </div>
          <Clock3 size={19} className="text-slate-400" />
        </div>

        <div className="mt-5 divide-y divide-slate-100">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div key={activity.title} className="flex gap-4 py-4 first:pt-0 last:pb-0">
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${activity.color}`}>
                  <Icon size={18} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-800">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {activity.description}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    {activity.time}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <p className="text-xs text-slate-400">
        Sample dashboard data for the frontend prototype. Live platform metrics will be loaded from backend APIs.
      </p>
    </div>
  );
}
