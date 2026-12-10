
import { useMemo, useState } from "react";
import {
  Search,
  BookOpen,
  Code2,
  Palette,
  ChartNoAxesCombined,
  ArrowRight,
  Clock3,
} from "lucide-react";
import { Link } from "react-router-dom";

const courses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    category: "Development",
    description: "Learn frontend and backend development.",
    completed: 12,
    total: 20,
    progress: 60,
    status: "In Progress",
    duration: "8 weeks",
    icon: Code2,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    barColor: "bg-blue-600",
  },
  {
    id: 2,
    title: "Data Analytics Fundamentals",
    category: "Analytics",
    description: "Learn data analysis and visualization.",
    completed: 8,
    total: 16,
    progress: 50,
    status: "In Progress",
    duration: "6 weeks",
    icon: ChartNoAxesCombined,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    barColor: "bg-violet-600",
  },
  {
    id: 3,
    title: "UI/UX Design Essentials",
    category: "Design",
    description: "Understand design principles and user experience.",
    completed: 18,
    total: 18,
    progress: 100,
    status: "Completed",
    duration: "5 weeks",
    icon: Palette,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    barColor: "bg-emerald-500",
  },
];

const filters = ["All Courses", "In Progress", "Completed"];

export default function Courses() {
  const [activeFilter, setActiveFilter] = useState("All Courses");
  const [search, setSearch] = useState("");

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesFilter =
        activeFilter === "All Courses" ||
        course.status === activeFilter;

      const matchesSearch =
        course.title.toLowerCase().includes(search.toLowerCase()) ||
        course.category.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div>
        <p className="text-sm font-medium text-blue-600">My Learning</p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          My Courses
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Manage your enrolled courses and track your learning progress.
        </p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[
          { label: "Total Courses", value: "03" },
          { label: "In Progress", value: "02" },
          { label: "Completed", value: "01" },
        ].map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <p className="text-sm text-slate-500">{item.label}</p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900">
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-sm">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search your courses..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                activeFilter === filter
                  ? "bg-slate-900 text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* Course Cards */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {filteredCourses.map((course) => {
          const Icon = course.icon;

          return (
            <div
              key={course.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-slate-300 hover:shadow-md"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${course.iconBg}`}
                >
                  <Icon size={23} className={course.iconColor} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-slate-500">
                    {course.category}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-slate-900">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {course.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    course.status === "Completed"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-blue-50 text-blue-700"
                  }`}
                >
                  {course.status}
                </span>

                <span className="flex items-center gap-1 text-xs text-slate-500">
                  <Clock3 size={14} />
                  {course.duration}
                </span>
              </div>

              <div className="mt-5">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-500">Progress</span>
                  <span className="font-semibold text-slate-800">
                    {course.progress}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${course.barColor}`}
                    style={{ width: `${course.progress}%` }}
                  />
                </div>

                <p className="mt-2 text-xs text-slate-400">
                  {course.completed} of {course.total} lessons completed
                </p>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <Link
                  to={`/student/courses/${course.id}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 transition hover:text-blue-600"
                >
                  {course.status === "Completed"
                    ? "Review Course"
                    : "Continue Learning"}
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {filteredCourses.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white py-12 text-center">
          <BookOpen className="mx-auto text-slate-400" size={30} />
          <h3 className="mt-3 font-semibold text-slate-800">
            No courses found
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Try another search or select a different filter.
          </p>
        </div>
      )}

      <p className="text-xs text-slate-400">
        Sample course data for UI development. Backend integration will come later.
      </p>
    </div>
  );
}
