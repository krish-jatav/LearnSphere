
import { useState } from "react";
import {
  TrendingUp,
  Clock3,
  BookOpen,
  Target,
  CalendarDays,
  Award,
  ArrowUpRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const weeklyData = [
  { day: "Mon", hours: 1.5 },
  { day: "Tue", hours: 2.2 },
  { day: "Wed", hours: 1.8 },
  { day: "Thu", hours: 3.1 },
  { day: "Fri", hours: 2.4 },
  { day: "Sat", hours: 4.0 },
  { day: "Sun", hours: 2.8 },
];

const courseProgress = [
  {
    title: "Full Stack Web Development",
    category: "Development",
    progress: 75,
    completed: 18,
    total: 24,
  },
  {
    title: "Data Analytics Fundamentals",
    category: "Data Analytics",
    progress: 50,
    completed: 10,
    total: 20,
  },
  {
    title: "UI/UX Design Essentials",
    category: "Design",
    progress: 35,
    completed: 7,
    total: 20,
  },
];

const achievements = [
  {
    title: "First Steps",
    description: "Completed your first lesson",
    date: "Nov 20, 2026",
    icon: BookOpen,
  },
  {
    title: "Consistency Matters",
    description: "Maintained a 5-day learning streak",
    date: "Dec 05, 2026",
    icon: TrendingUp,
  },
  {
    title: "Quiz Completed",
    description: "Successfully submitted your first quiz",
    date: "Dec 08, 2026",
    icon: Award,
  },
];

export default function Progress() {
  const [period, setPeriod] = useState("This week");

  const stats = [
    {
      label: "Learning hours",
      value: "24.5 hrs",
      note: "Total study time",
      icon: Clock3,
    },
    {
      label: "Lessons completed",
      value: "35",
      note: "Across all courses",
      icon: BookOpen,
    },
    {
      label: "Average progress",
      value: "53%",
      note: "Across active courses",
      icon: TrendingUp,
    },
    {
      label: "Learning streak",
      value: "5 days",
      note: "Keep it going",
      icon: Target,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Heading */}
      <div>
        <p className="text-sm font-medium text-slate-500">
          Learning / My Progress
        </p>
        <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              My Progress
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Track your learning activity and celebrate your improvement.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <CalendarDays size={17} />
            Learning overview
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{item.label}</p>
                <Icon size={19} className="text-slate-400" />
              </div>
              <p className="mt-4 text-2xl font-semibold text-slate-900">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-slate-400">{item.note}</p>
            </div>
          );
        })}
      </div>

      {/* Weekly learning chart */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 md:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              Learning activity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Hours spent learning during the week.
            </p>
          </div>

          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none"
          >
            <option>This week</option>
            <option>Last week</option>
          </select>
        </div>

        <div className="mt-7 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={weeklyData}>
              <defs>
                <linearGradient id="progressFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#64748b" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#e2e8f0"
              />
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
                tickFormatter={(value) => `${value}h`}
              />
              <Tooltip
                formatter={(value) => [`${value} hours`, "Study time"]}
                contentStyle={{
                  borderRadius: "10px",
                  border: "1px solid #e2e8f0",
                }}
              />
              <Area
                type="monotone"
                dataKey="hours"
                stroke="#475569"
                strokeWidth={2}
                fill="url(#progressFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      {/* Course progress */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 md:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-slate-900">
              Course performance
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your progress across enrolled courses.
            </p>
          </div>
          <span className="text-xs text-slate-400">3 courses</span>
        </div>

        <div className="mt-6 space-y-6">
          {courseProgress.map((course) => (
            <div key={course.title}>
              <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                <div>
                  <h3 className="text-sm font-medium text-slate-800">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    {course.category} · {course.completed}/{course.total} lessons
                  </p>
                </div>
                <span className="text-sm font-semibold text-slate-700">
                  {course.progress}%
                </span>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-slate-800 transition-all"
                  style={{ width: `${course.progress}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Achievements */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 md:p-6">
        <div>
          <h2 className="font-semibold text-slate-900">Recent achievements</h2>
          <p className="mt-1 text-sm text-slate-500">
            Milestones from your learning journey.
          </p>
        </div>

        <div className="mt-5 divide-y divide-slate-100">
          {achievements.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <Icon size={19} />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium text-slate-800">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {item.description}
                  </p>
                </div>
                <span className="shrink-0 text-xs text-slate-400">
                  {item.date}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      <p className="text-xs text-slate-400">
        Sample progress data for UI development. The reporting module will
        provide real learning analytics after backend integration.
      </p>
    </div>
  );
}
