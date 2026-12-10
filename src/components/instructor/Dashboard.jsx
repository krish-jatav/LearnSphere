
import {
  BookOpen,
  Users,
  ClipboardCheck,
  Clock3,
  ArrowUpRight,
  MoreHorizontal,
  Plus,
  CalendarDays,
  CheckCircle2,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    label: "Active courses",
    value: "08",
    note: "Courses assigned to you",
    icon: BookOpen,
  },
  {
    label: "Total students",
    value: "246",
    note: "Across all your courses",
    icon: Users,
  },
  {
    label: "Pending reviews",
    value: "12",
    note: "Assignments to evaluate",
    icon: ClipboardCheck,
  },
  {
    label: "Teaching hours",
    value: "32.5",
    note: "Hours this month",
    icon: Clock3,
  },
];

const courses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    category: "Development",
    students: 86,
    progress: 78,
    status: "Published",
  },
  {
    id: 2,
    title: "JavaScript Fundamentals",
    category: "Programming",
    students: 64,
    progress: 65,
    status: "Published",
  },
  {
    id: 3,
    title: "React for Beginners",
    category: "Development",
    students: 42,
    progress: 45,
    status: "Published",
  },
];

const activities = [
  {
    title: "New assignment submission",
    detail: "A student submitted the REST API assignment.",
    time: "20 minutes ago",
    icon: FileText,
  },
  {
    title: "New student enrolled",
    detail: "A new student joined JavaScript Fundamentals.",
    time: "2 hours ago",
    icon: Users,
  },
  {
    title: "Assessment completed",
    detail: "A quiz was completed by a student.",
    time: "Yesterday",
    icon: CheckCircle2,
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Wednesday, December 9, 2026
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            Welcome back, Instructor
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here's an overview of your teaching activities.
          </p>
        </div>

        <Link
          to="/instructor/courses"
          className="flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          <Plus size={17} />
          Manage courses
        </Link>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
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
      </section>

      {/* Main content */}
      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        {/* Courses */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 p-5">
            <div>
              <h2 className="font-semibold text-slate-900">
                Your courses
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Overview of your teaching courses.
              </p>
            </div>
            <Link
              to="/instructor/courses"
              className="flex items-center gap-1 text-sm font-medium text-slate-600 hover:text-slate-900"
            >
              View all <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {courses.map((course) => (
              <div key={course.id} className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      {course.title}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400">
                      {course.category}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`More options for ${course.title}`}
                    className="text-slate-400 hover:text-slate-700"
                  >
                    <MoreHorizontal size={20} />
                  </button>
                </div>

                <div className="mt-4 flex items-center justify-between text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <Users size={14} />
                    {course.students} students
                  </span>
                  <span>{course.progress}% progress</span>
                </div>

                <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-slate-800"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Activity */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="border-b border-slate-100 p-5">
            <h2 className="font-semibold text-slate-900">
              Recent activity
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Latest updates from your workspace.
            </p>
          </div>

          <div className="divide-y divide-slate-100 px-5">
            {activities.map((activity) => {
              const Icon = activity.icon;

              return (
                <div
                  key={activity.title}
                  className="flex gap-3 py-5"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    <Icon size={17} />
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-slate-800">
                      {activity.title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-500">
                      {activity.detail}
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
      </div>

      {/* Upcoming schedule */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2">
          <CalendarDays size={19} className="text-slate-500" />
          <h2 className="font-semibold text-slate-900">
            Teaching schedule
          </h2>
        </div>

        <div className="mt-5 flex flex-col justify-between gap-3 rounded-lg bg-slate-50 p-4 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-medium text-slate-800">
              React Components & State
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Full Stack Web Development · Batch A
            </p>
          </div>
          <div className="text-sm text-slate-600">
            Today · 3:00 PM – 4:00 PM
          </div>
        </div>
      </section>

      <p className="text-xs text-slate-400">
        Sample instructor dashboard data. Real course, student and schedule
        information will come from the backend.
      </p>
    </div>
  );
}
