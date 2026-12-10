
import { useMemo, useState } from "react";
import {
  Users,
  BookOpen,
  Layers,
  ClipboardCheck,
  Download,
  TrendingUp,
  CalendarDays,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const enrollmentData = [
  { month: "Jul", students: 28 },
  { month: "Aug", students: 42 },
  { month: "Sep", students: 35 },
  { month: "Oct", students: 58 },
  { month: "Nov", students: 64 },
  { month: "Dec", students: 82 },
];

const courseData = [
  { name: "Full Stack", students: 42, completion: 78 },
  { name: "JavaScript", students: 35, completion: 86 },
  { name: "Python", students: 28, completion: 65 },
  { name: "UI/UX", students: 22, completion: 91 },
];

const assessmentData = [
  { name: "Completed", value: 68 },
  { name: "Pending", value: 22 },
  { name: "Overdue", value: 10 },
];

const COLORS = ["#2563eb", "#f59e0b", "#ef4444"];

const stats = [
  {
    label: "Total Students",
    value: "248",
    change: "+12.5%",
    icon: Users,
  },
  {
    label: "Active Courses",
    value: "18",
    change: "+8.2%",
    icon: BookOpen,
  },
  {
    label: "Active Batches",
    value: "12",
    change: "+4.6%",
    icon: Layers,
  },
  {
    label: "Assessment Completion",
    value: "68%",
    change: "+6.3%",
    icon: ClipboardCheck,
  },
];

const coursePerformance = [
  { name: "Full Stack Development", enrolled: 64, completion: 78 },
  { name: "JavaScript Fundamentals", enrolled: 52, completion: 86 },
  { name: "Python Programming", enrolled: 45, completion: 65 },
  { name: "UI/UX Design", enrolled: 38, completion: 91 },
];

function StatCard({ item }) {
  const Icon = item.icon;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
          <Icon size={20} />
        </div>
        <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
          <TrendingUp size={13} />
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

export default function Reports() {
  const [period, setPeriod] = useState("6 months");

  const exportReport = () => {
    const rows = [
      ["Course", "Enrolled Students", "Completion Rate"],
      ...coursePerformance.map((course) => [
        course.name,
        course.enrolled,
        `${course.completion}%`,
      ]),
    ];

    const csv = rows
      .map((row) => row.map((value) => `"${value}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "learnsphere-institute-report.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const periodLabel = useMemo(
    () => (period === "30 days" ? "Last 30 days" : period === "3 months" ? "Last 3 months" : "Last 6 months"),
    [period]
  );

  return (
    <div className="space-y-7 pb-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">Workspace / Reports</p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-900">
            Institute Reports
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track enrollment, learning progress and institute performance.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500"
          >
            <option>30 days</option>
            <option>3 months</option>
            <option>6 months</option>
          </select>

          <button
            onClick={exportReport}
            className="flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Report period */}
      <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600">
        <CalendarDays size={17} className="text-slate-400" />
        Showing institute overview for: <strong className="text-slate-900">{periodLabel}</strong>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => (
          <StatCard key={item.label} item={item} />
        ))}
      </div>

      {/* Enrollment chart and assessment chart */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2">
          <div className="mb-6">
            <h2 className="font-semibold text-slate-900">
              Student Enrollment Trend
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              New student registrations over time
            </p>
          </div>

          <div className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={enrollmentData}>
                <defs>
                  <linearGradient id="enrollmentFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="students"
                  stroke="#2563eb"
                  strokeWidth={2.5}
                  fill="url(#enrollmentFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">
            Assessment Status
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Submission overview
          </p>

          <div className="mt-3 h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={assessmentData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={62}
                  outerRadius={88}
                  paddingAngle={4}
                >
                  {assessmentData.map((entry, index) => (
                    <Cell key={entry.name} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-3">
            {assessmentData.map((item, index) => (
              <div key={item.name} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: COLORS[index] }}
                  />
                  {item.name}
                </div>
                <span className="font-semibold text-slate-900">
                  {item.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Course enrollment chart */}
      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-6">
          <h2 className="font-semibold text-slate-900">
            Course Enrollment
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Student distribution across courses
          </p>
        </div>

        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={courseData} barSize={32}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip />
              <Bar dataKey="students" fill="#2563eb" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Course performance table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <h2 className="font-semibold text-slate-900">
            Course Performance
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Enrollment and completion by course
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Course</th>
                <th className="px-5 py-4 font-medium">Students</th>
                <th className="px-5 py-4 font-medium">Completion</th>
                <th className="px-5 py-4 font-medium">Progress</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {coursePerformance.map((course) => (
                <tr key={course.name}>
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {course.name}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {course.enrolled}
                  </td>
                  <td className="px-5 py-4 font-medium text-slate-700">
                    {course.completion}%
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-full max-w-36 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-blue-600"
                          style={{ width: `${course.completion}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-500">
                        {course.completion}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-xs text-slate-400">
        Demo report data for the frontend prototype. Live reports will use institute records after backend integration.
      </p>
    </div>
  );
}
