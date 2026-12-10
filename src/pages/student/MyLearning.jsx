
import {
  BookOpen,
  Clock3,
  Target,
  Trophy,
  CalendarDays,
  ArrowRight,
  CheckCircle2,
  PlayCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const learningStats = [
  {
    label: "Learning Hours",
    value: "24.5",
    unit: "hours",
    icon: Clock3,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    label: "Lessons Completed",
    value: "35",
    unit: "lessons",
    icon: CheckCircle2,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    label: "Active Courses",
    value: "02",
    unit: "courses",
    icon: BookOpen,
    color: "text-violet-600",
    bg: "bg-violet-50",
  },
  {
    label: "Learning Streak",
    value: "05",
    unit: "days",
    icon: Trophy,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
];

const learningCourses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    category: "Development",
    progress: 60,
    completed: 12,
    total: 20,
    color: "bg-blue-600",
  },
  {
    id: 2,
    title: "Data Analytics Fundamentals",
    category: "Analytics",
    progress: 50,
    completed: 8,
    total: 16,
    color: "bg-violet-600",
  },
  {
    id: 3,
    title: "UI/UX Design Essentials",
    category: "Design",
    progress: 100,
    completed: 18,
    total: 18,
    color: "bg-emerald-500",
  },
];

const studyHistory = [
  {
    id: 1,
    title: "Building REST APIs",
    course: "Full Stack Web Development",
    duration: "45 minutes",
    date: "Today",
  },
  {
    id: 2,
    title: "Introduction to SQL",
    course: "Data Analytics Fundamentals",
    duration: "35 minutes",
    date: "Yesterday",
  },
  {
    id: 3,
    title: "Design Systems",
    course: "UI/UX Design Essentials",
    duration: "50 minutes",
    date: "Dec 7",
  },
];

export default function MyLearning() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="text-sm font-medium text-blue-600">Learning overview</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          My Learning
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Track your learning journey and see how far you've progressed.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {learningStats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.bg}`}>
                  <Icon size={21} className={stat.color} />
                </div>
                <span className="text-xs text-slate-400">{stat.unit}</span>
              </div>

              <h2 className="mt-5 text-3xl font-semibold text-slate-900">
                {stat.value}
              </h2>
              <p className="mt-1 text-sm text-slate-500">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Course Progress */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Course progress
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Your progress across enrolled courses.
            </p>
          </div>

          <Link
            to="/student/courses"
            className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-blue-600"
          >
            All courses <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-6 space-y-6">
          {learningCourses.map((course) => (
            <div key={course.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-semibold text-slate-800">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {course.category}
                  </p>
                </div>

                <span className="text-sm font-semibold text-slate-800">
                  {course.progress}%
                </span>
              </div>

              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full ${course.color}`}
                  style={{ width: `${course.progress}%` }}
                />
              </div>

              <p className="mt-2 text-xs text-slate-400">
                {course.completed} of {course.total} lessons completed
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Study History */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Study history
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Review your recent learning sessions.
            </p>
          </div>

          <CalendarDays size={20} className="text-slate-400" />
        </div>

        <div className="mt-5 divide-y divide-slate-100">
          {studyHistory.map((activity) => (
            <div
              key={activity.id}
              className="flex items-center gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100">
                <PlayCircle size={19} className="text-slate-600" />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-slate-800">
                  {activity.title}
                </h3>
                <p className="mt-1 truncate text-xs text-slate-500">
                  {activity.course}
                </p>
              </div>

              <div className="shrink-0 text-right">
                <p className="text-xs font-medium text-slate-700">
                  {activity.duration}
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  {activity.date}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <p className="text-xs text-slate-400">
        Sample learning records for UI development. Actual statistics will be calculated from student activity.
      </p>
    </div>
  );
}
