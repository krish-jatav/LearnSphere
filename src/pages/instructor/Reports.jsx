
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Users,
  BookOpen,
  ClipboardCheck,
  TrendingUp,
  Download,
  CalendarDays,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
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

const weeklyData = [
  { day: "Mon", students: 42, completed: 28 },
  { day: "Tue", students: 55, completed: 36 },
  { day: "Wed", students: 48, completed: 32 },
  { day: "Thu", students: 68, completed: 45 },
  { day: "Fri", students: 60, completed: 40 },
  { day: "Sat", students: 75, completed: 54 },
  { day: "Sun", students: 52, completed: 38 },
];

const courseData = [
  { name: "Full Stack", students: 86, progress: 76 },
  { name: "JavaScript", students: 64, progress: 82 },
  { name: "React", students: 42, progress: 68 },
  { name: "Node.js", students: 24, progress: 45 },
];

const performanceData = [
  { range: "0–40%", students: 8 },
  { range: "41–60%", students: 18 },
  { range: "61–80%", students: 42 },
  { range: "81–100%", students: 56 },
];

const recentReports = [
  {
    title: "Full Stack Web Development",
    subtitle: "Course performance report",
    date: "09 Dec 2026",
    type: "Course",
  },
  {
    title: "JavaScript Fundamentals Quiz",
    subtitle: "Assessment results report",
    date: "08 Dec 2026",
    type: "Assessment",
  },
  {
    title: "Batch A",
    subtitle: "Student progress report",
    date: "07 Dec 2026",
    type: "Batch",
  },
];

export default function Reports() {
  const [period, setPeriod] = useState("Last 7 days");

  const handleExport = () => {
    const rows = [
      ["Course", "Students", "Average progress"],
      ...courseData.map((course) => [
        course.name,
        course.students,
        `${course.progress}%`,
      ]),
    ];

    const csv = rows.map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "learnsphere-course-report.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-8xl space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-indigo-600">
            Instructor workspace
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Reports & Analytics
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Understand student engagement and course performance.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none focus:border-indigo-500"
          >
            <option>Last 7 days</option>
            <option>Last 30 days</option>
            <option>Last 90 days</option>
          </select>

          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total students"
          value="246"
          change="+12.5%"
          icon={<Users size={19} />}
          iconClass="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Active courses"
          value="08"
          change="+2 courses"
          icon={<BookOpen size={19} />}
          iconClass="bg-indigo-50 text-indigo-600"
        />
        <StatCard
          label="Assessments submitted"
          value="178"
          change="+8.4%"
          icon={<ClipboardCheck size={19} />}
          iconClass="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          label="Average completion"
          value="76%"
          change="-2.1%"
          negative
          icon={<TrendingUp size={19} />}
          iconClass="bg-amber-50 text-amber-600"
        />
      </div>

      {/* Activity chart */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 xl:col-span-2">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-slate-900">
                Student learning activity
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Student engagement during {period.toLowerCase()}.
              </p>
            </div>
            <div className="flex gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-indigo-600" />
                Active students
              </span>
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Completed lessons
              </span>
            </div>
          </div>

          <div className="mt-6 h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyData}>
                <defs>
                  <linearGradient id="studentsFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.16} />
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="completedFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.14} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#eef2f7" vertical={false} />
                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="students"
                  name="Active students"
                  stroke="#4f46e5"
                  strokeWidth={2}
                  fill="url(#studentsFill)"
                />
                <Area
                  type="monotone"
                  dataKey="completed"
                  name="Completed lessons"
                  stroke="#10b981"
                  strokeWidth={2}
                  fill="url(#completedFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        {/* Performance distribution */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <h2 className="font-semibold text-slate-900">
            Assessment performance
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Student score distribution.
          </p>

          <div className="mt-6 h-[260px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData} layout="vertical">
                <CartesianGrid stroke="#eef2f7" horizontal={false} />
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="range"
                  width={65}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#64748b", fontSize: 11 }}
                />
                <Tooltip />
                <Bar
                  dataKey="students"
                  name="Students"
                  fill="#6366f1"
                  radius={[0, 5, 5, 0]}
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>

      {/* Course performance */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              Course performance
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Student enrollment and average course progress.
            </p>
          </div>
          <Link
            to="/instructor/courses"
            className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View all courses
          </Link>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-slate-100 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="pb-3 font-medium">Course</th>
                <th className="pb-3 font-medium">Students</th>
                <th className="pb-3 font-medium">Average progress</th>
                <th className="pb-3 font-medium">Performance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {courseData.map((course) => (
                <tr key={course.name}>
                  <td className="py-4 font-medium text-slate-800">
                    {course.name}
                  </td>
                  <td className="py-4 text-slate-600">{course.students}</td>
                  <td className="py-4 text-slate-600">{course.progress}%</td>
                  <td className="py-4">
                    <div className="h-2 w-32 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-600"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Recent reports */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">Recent reports</h2>
            <p className="mt-1 text-sm text-slate-500">
              Recently generated report summaries.
            </p>
          </div>
          <CalendarDays size={19} className="text-slate-400" />
        </div>

        <div className="mt-5 divide-y divide-slate-100">
          {recentReports.map((report) => (
            <div
              key={report.title}
              className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-slate-100 p-2.5 text-slate-600">
                  <BarChart3 size={18} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-900">
                    {report.title}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {report.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 pl-12 sm:pl-0">
                <span className="text-xs text-slate-500">{report.date}</span>
                <span className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600">
                  {report.type}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatCard({ label, value, change, icon, iconClass, negative }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{label}</p>
        <div className={`rounded-lg p-2 ${iconClass}`}>{icon}</div>
      </div>

      <p className="mt-4 text-2xl font-semibold text-slate-900">{value}</p>

      <p
        className={`mt-2 flex items-center gap-1 text-xs font-medium ${
          negative ? "text-rose-600" : "text-emerald-600"
        }`}
      >
        {negative ? (
          <ArrowDownRight size={14} />
        ) : (
          <ArrowUpRight size={14} />
        )}
        {change}
        <span className="font-normal text-slate-400">vs previous period</span>
      </p>
    </div>
  );
}
