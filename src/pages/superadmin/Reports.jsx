
import { useMemo, useState } from "react";
import {
  Download,
  TrendingUp,
  Building2,
  Users,
  IndianRupee,
  GraduationCap,
  CalendarDays,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
} from "recharts";

const monthlyData = [
  { month: "Jul", revenue: 285000, institutes: 82, users: 8200 },
  { month: "Aug", revenue: 315000, institutes: 91, users: 8950 },
  { month: "Sep", revenue: 348000, institutes: 99, users: 9740 },
  { month: "Oct", revenue: 390000, institutes: 108, users: 10600 },
  { month: "Nov", revenue: 425000, institutes: 118, users: 11650 },
  { month: "Dec", revenue: 480000, institutes: 128, users: 12840 },
];

const userDistribution = [
  { name: "Students", value: 9620 },
  { name: "Instructors", value: 1840 },
  { name: "Institute Admins", value: 128 },
  { name: "Other Users", value: 1252 },
];

const subscriptionData = [
  { name: "Starter", value: 42 },
  { name: "Professional", value: 58 },
  { name: "Enterprise", value: 28 },
];

const institutePerformance = [
  {
    id: "INS001",
    name: "Bright Future Academy",
    students: 1240,
    courses: 18,
    revenue: 24990,
    growth: "+18%",
  },
  {
    id: "INS002",
    name: "Tech Skills Institute",
    students: 980,
    courses: 14,
    revenue: 59990,
    growth: "+14%",
  },
  {
    id: "INS003",
    name: "NextGen Learning",
    students: 860,
    courses: 12,
    revenue: 14990,
    growth: "+12%",
  },
  {
    id: "INS004",
    name: "CodeCraft Academy",
    students: 720,
    courses: 10,
    revenue: 24990,
    growth: "+9%",
  },
  {
    id: "INS005",
    name: "Future Edge Institute",
    students: 650,
    courses: 9,
    revenue: 59990,
    growth: "+7%",
  },
];

const COLORS = ["#2563eb", "#8b5cf6", "#0d9488", "#f59e0b"];

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);

const formatCompactCurrency = (value) => {
  if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
  if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
  return `₹${value}`;
};

function StatCard({ title, value, change, description, icon: Icon }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            {value}
          </h3>
          <div className="mt-2 flex items-center gap-1.5">
            <span className="text-xs font-medium text-emerald-600">
              <TrendingUp size={13} className="mr-1 inline" />
              {change}
            </span>
            <span className="text-xs text-slate-400">{description}</span>
          </div>
        </div>
        <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
          <Icon size={19} />
        </div>
      </div>
    </div>
  );
}

function ChartCard({ title, subtitle, children }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="mb-5">
        <h2 className="font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
      </div>
      {children}
    </div>
  );
}

export default function SuperAdminReports() {
  const [period, setPeriod] = useState("6");

  const chartData = useMemo(() => {
    const count = Number(period);
    return monthlyData.slice(-count);
  }, [period]);

  const totals = useMemo(() => {
    const latest = monthlyData[monthlyData.length - 1];
    const first = chartData[0];

    const revenueGrowth = first.revenue
      ? Math.round(((latest.revenue - first.revenue) / first.revenue) * 100)
      : 0;

    return {
      revenue: latest.revenue,
      institutes: latest.institutes,
      users: latest.users,
      students: 9620,
      revenueGrowth,
    };
  }, [chartData]);

  const exportReport = () => {
    const headers = [
      "Institute ID",
      "Institute Name",
      "Students",
      "Courses",
      "Revenue",
      "Growth",
    ];

    const rows = institutePerformance.map((item) => [
      item.id,
      item.name,
      item.students,
      item.courses,
      item.revenue,
      item.growth,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "learnsphere-platform-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">
            Platform / Analytics / Reports
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Platform Reports
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track platform growth, revenue, and institute performance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3">
            <CalendarDays size={16} className="text-slate-400" />
            <select
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              className="bg-transparent py-2.5 text-sm text-slate-700 outline-none"
            >
              <option value="3">Last 3 months</option>
              <option value="6">Last 6 months</option>
            </select>
          </div>

          <button
            onClick={exportReport}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
          >
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* Demo Notice */}
      <div className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">Demo analytics:</span> Report
          figures are sample data for the LearnSphere dashboard. Live reports
          will use verified database and payment records.
        </p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Platform Revenue"
          value={formatCurrency(totals.revenue)}
          change={`+${totals.revenueGrowth}%`}
          description="since selected period start"
          icon={IndianRupee}
        />
        <StatCard
          title="Total Institutes"
          value={totals.institutes.toLocaleString("en-IN")}
          change="+12%"
          description="platform growth"
          icon={Building2}
        />
        <StatCard
          title="Total Users"
          value={totals.users.toLocaleString("en-IN")}
          change="+16%"
          description="user growth"
          icon={Users}
        />
        <StatCard
          title="Active Students"
          value={totals.students.toLocaleString("en-IN")}
          change="+14%"
          description="student growth"
          icon={GraduationCap}
        />
      </div>

      {/* Revenue and Growth */}
      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard
          title="Revenue Overview"
          subtitle="Monthly platform revenue in INR"
        >
          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient
                    id="revenueGradient"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis
                  tickFormatter={formatCompactCurrency}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 11 }}
                  width={55}
                />
                <Tooltip
                  formatter={(value) => [formatCurrency(value), "Revenue"]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>

        <ChartCard
          title="Institute Growth"
          subtitle="Total registered institutes over time"
        >
          <div className="h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#e2e8f0"
                />
                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 11 }}
                />
                <Tooltip />
                <Bar
                  dataKey="institutes"
                  name="Institutes"
                  fill="#0d9488"
                  radius={[5, 5, 0, 0]}
                  maxBarSize={42}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </ChartCard>
      </div>

      {/* User and Subscription Distribution */}
      <div className="grid gap-5 xl:grid-cols-2">
        <ChartCard
          title="User Distribution"
          subtitle="Breakdown of registered platform users"
        >
          <div className="grid items-center gap-4 md:grid-cols-2">
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={userDistribution}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={65}
                    outerRadius={95}
                    paddingAngle={3}
                  >
                    {userDistribution.map((entry, index) => (
                      <Cell
                        key={entry.name}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4">
              {userDistribution.map((item, index) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: COLORS[index] }}
                    />
                    <span className="text-sm text-slate-600">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900">
                    {item.value.toLocaleString("en-IN")}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>

        <ChartCard
          title="Subscription Distribution"
          subtitle="Institutes grouped by subscription plan"
        >
          <div className="space-y-5 pt-2">
            {subscriptionData.map((item, index) => {
              const total = subscriptionData.reduce(
                (sum, plan) => sum + plan.value,
                0
              );
              const percentage = Math.round((item.value / total) * 100);

              return (
                <div key={item.name}>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700">
                      {item.name}
                    </span>
                    <span className="text-sm text-slate-500">
                      {item.value} institutes · {percentage}%
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${percentage}%`,
                        backgroundColor: COLORS[index],
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 rounded-lg bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Total subscriptions</p>
            <p className="mt-1 text-2xl font-semibold text-slate-900">
              {subscriptionData.reduce((sum, item) => sum + item.value, 0)}
            </p>
          </div>
        </ChartCard>
      </div>

      {/* Institute Performance */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-2 border-b border-slate-200 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              Institute Performance
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Sample performance metrics for leading institutes
            </p>
          </div>
          <span className="text-xs text-slate-500">
            {institutePerformance.length} institutes
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[800px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 font-medium">Institute</th>
                <th className="px-5 py-3 font-medium">Students</th>
                <th className="px-5 py-3 font-medium">Courses</th>
                <th className="px-5 py-3 font-medium">Revenue</th>
                <th className="px-5 py-3 font-medium">Growth</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {institutePerformance.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-900">
                      {item.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">{item.id}</p>
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {item.students.toLocaleString("en-IN")}
                  </td>
                  <td className="px-5 py-4 text-sm text-slate-600">
                    {item.courses}
                  </td>
                  <td className="px-5 py-4 text-sm font-medium text-slate-800">
                    {formatCurrency(item.revenue)}
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-sm font-medium text-emerald-600">
                      {item.growth}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
