
import {
  Users,
  GraduationCap,
  BookOpen,
  Layers,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  UserPlus,
  Plus,
  ClipboardCheck,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Students",
    value: "1,248",
    change: "+12.5%",
    positive: true,
    icon: Users,
    description: "Compared to last month",
  },
  {
    title: "Total Instructors",
    value: "48",
    change: "+4.2%",
    positive: true,
    icon: GraduationCap,
    description: "Compared to last month",
  },
  {
    title: "Active Courses",
    value: "32",
    change: "+8.1%",
    positive: true,
    icon: BookOpen,
    description: "Compared to last month",
  },
  {
    title: "Active Batches",
    value: "18",
    change: "-2.4%",
    positive: false,
    icon: Layers,
    description: "Compared to last month",
  },
];

const enrollmentData = [
  { month: "Jul", students: 680 },
  { month: "Aug", students: 760 },
  { month: "Sep", students: 720 },
  { month: "Oct", students: 890 },
  { month: "Nov", students: 1050 },
  { month: "Dec", students: 1248 },
];

const recentEnrollments = [
  {
    name: "Aarav Sharma",
    email: "aarav.sharma@gmail.com",
    course: "Full Stack Development",
    batch: "Batch A",
    date: "Today, 10:30 AM",
    initials: "AS",
  },
  {
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    course: "JavaScript Fundamentals",
    batch: "Batch B",
    date: "Today, 09:45 AM",
    initials: "PV",
  },
  {
    name: "Rahul Mehta",
    email: "rahul.mehta@gmail.com",
    course: "React Development",
    batch: "Batch C",
    date: "Yesterday",
    initials: "RM",
  },
  {
    name: "Sneha Patel",
    email: "sneha.patel@gmail.com",
    course: "Full Stack Development",
    batch: "Batch A",
    date: "Yesterday",
    initials: "SP",
  },
];

const upcomingClasses = [
  {
    title: "React Components & State",
    instructor: "Rahul Sharma",
    batch: "Batch A",
    time: "10:00 AM – 11:30 AM",
  },
  {
    title: "JavaScript ES6 Concepts",
    instructor: "Priya Singh",
    batch: "Batch B",
    time: "12:00 PM – 01:30 PM",
  },
  {
    title: "Node.js Fundamentals",
    instructor: "Amit Verma",
    batch: "Batch D",
    time: "03:00 PM – 04:30 PM",
  },
];

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
      <div>
        <h2 className="text-base font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-sm text-slate-500">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

export default function InstituteDashboard() {
  return (
    <div className="space-y-7 pb-10">
      {/* Welcome */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-indigo-600">
            Institute Workspace
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Good morning, Admin
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here's what's happening across your institute today.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/institute/students/create"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <UserPlus size={17} />
            Add student
          </Link>
          <Link
            to="/institute/courses/create"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Plus size={17} />
            Create course
          </Link>
        </div>
      </section>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;
          const ChangeIcon = item.positive ? TrendingUp : TrendingDown;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">
                  {item.title}
                </p>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                  <Icon size={19} />
                </div>
              </div>

              <h3 className="mt-4 text-2xl font-semibold text-slate-900">
                {item.value}
              </h3>

              <div className="mt-3 flex flex-wrap items-center gap-1.5 text-xs">
                <span
                  className={`inline-flex items-center gap-1 font-medium ${
                    item.positive ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  <ChangeIcon size={14} />
                  {item.change}
                </span>
                <span className="text-slate-400">{item.description}</span>
              </div>
            </div>
          );
        })}
      </section>

      {/* Enrollment chart */}
      <section className="grid gap-5 xl:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6 xl:col-span-2">
          <SectionHeader
            title="Student enrollment"
            subtitle="Enrollment growth over the last six months"
            action={
              <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none">
                <option>Last 6 months</option>
                <option>Last 12 months</option>
              </select>
            }
          />

          <div className="h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={enrollmentData}>
                <defs>
                  <linearGradient id="enrollmentFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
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
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  dy={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94a3b8", fontSize: 12 }}
                  width={40}
                />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="students"
                  stroke="#6366f1"
                  strokeWidth={2.5}
                  fill="url(#enrollmentFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Quick overview */}
        <div className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
          <SectionHeader
            title="Institute overview"
            subtitle="Current workspace summary"
          />

          <div className="space-y-5">
            {[
              { label: "Active students", value: "1,108", percent: "89%" },
              { label: "Active instructors", value: "42", percent: "88%" },
              { label: "Published courses", value: "26", percent: "81%" },
              { label: "Active batches", value: "18", percent: "75%" },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="text-sm text-slate-600">{item.label}</span>
                  <span className="text-sm font-semibold text-slate-900">
                    {item.value}
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-500"
                    style={{ width: item.percent }}
                  />
                </div>
              </div>
            ))}
          </div>

          <Link
            to="/institute/reports"
            className="mt-7 inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 hover:text-indigo-700"
          >
            View institute reports
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* Recent enrollments */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <SectionHeader
          title="Recent student enrollments"
          subtitle="Latest students added to your institute"
          action={
            <Link
              to="/institute/students"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              View all students
            </Link>
          }
        />

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead className="border-y border-slate-100 bg-slate-50 text-xs font-medium uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Batch</th>
                <th className="px-4 py-3">Enrollment date</th>
                <th className="px-4 py-3">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {recentEnrollments.map((student) => (
                <tr key={student.email} className="hover:bg-slate-50/70">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50 text-xs font-semibold text-indigo-700">
                        {student.initials}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          {student.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-400">
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {student.course}
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-600">
                    {student.batch}
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-500">
                    {student.date}
                  </td>
                  <td className="px-4 py-4">
                    <Link
                      to="/institute/students"
                      className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Upcoming classes */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
        <SectionHeader
          title="Upcoming classes"
          subtitle="Scheduled classes across your institute"
          action={
            <Link
              to="/institute/batches"
              className="text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              View batches
            </Link>
          }
        />

        <div className="grid gap-3 md:grid-cols-3">
          {upcomingClasses.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-slate-200 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                  {item.batch}
                </span>
                <CalendarDays size={17} className="text-slate-400" />
              </div>

              <h3 className="text-sm font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {item.instructor}
              </p>

              <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500">
                <Clock3 size={14} />
                {item.time}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
