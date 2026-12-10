
import { useMemo, useState } from "react";
import {
  BookOpen,
  Search,
  Plus,
  Users,
  MoreHorizontal,
  ArrowUpRight,
  Layers,
  Clock3,
} from "lucide-react";
import { Link } from "react-router-dom";

const initialCourses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    category: "Development",
    description: "Learn frontend, backend and database development.",
    students: 86,
    lessons: 24,
    progress: 78,
    status: "Published",
    updated: "Dec 08, 2026",
  },
  {
    id: 2,
    title: "JavaScript Fundamentals",
    category: "Programming",
    description: "Build a strong foundation in modern JavaScript.",
    students: 64,
    lessons: 18,
    progress: 65,
    status: "Published",
    updated: "Dec 06, 2026",
  },
  {
    id: 3,
    title: "React for Beginners",
    category: "Development",
    description: "Understand components, hooks and React concepts.",
    students: 42,
    lessons: 20,
    progress: 45,
    status: "Published",
    updated: "Dec 04, 2026",
  },
  {
    id: 4,
    title: "Advanced Node.js",
    category: "Backend Development",
    description: "Explore APIs, authentication and server-side concepts.",
    students: 0,
    lessons: 12,
    progress: 0,
    status: "Draft",
    updated: "Dec 02, 2026",
  },
];

const filters = ["All Courses", "Published", "Draft"];

export default function Courses() {
  const [courses, setCourses] = useState(initialCourses);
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
  }, [courses, activeFilter, search]);

  const stats = [
    {
      label: "Total courses",
      value: courses.length,
      icon: BookOpen,
    },
    {
      label: "Published",
      value: courses.filter((c) => c.status === "Published").length,
      icon: Layers,
    },
    {
      label: "Total students",
      value: courses.reduce((sum, c) => sum + c.students, 0),
      icon: Users,
    },
  ];

  const toggleStatus = (id) => {
    setCourses((current) =>
      current.map((course) =>
        course.id === id
          ? {
              ...course,
              status:
                course.status === "Published" ? "Draft" : "Published",
            }
          : course
      )
    );
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Instructor / Courses
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            My Courses
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create, organize and manage your learning content.
          </p>
        </div>

        <Link
          to="/instructor/courses/create"
          className="flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
        >
          <Plus size={17} />
          Create course
        </Link>
      </div>

      {/* Summary */}
      <div className="grid gap-4 sm:grid-cols-3">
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
            </div>
          );
        })}
      </div>

      {/* Course listing */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-semibold text-slate-900">
                Course library
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage all courses assigned to you.
              </p>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-slate-400"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                  activeFilter === filter
                    ? "bg-slate-900 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredCourses.length > 0 ? (
            filteredCourses.map((course) => (
              <div
                key={course.id}
                className="flex flex-col justify-between gap-5 p-5 transition hover:bg-slate-50/70 lg:flex-row lg:items-center"
              >
                <div className="flex min-w-0 gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600">
                    <BookOpen size={24} />
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900">
                        {course.title}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          course.status === "Published"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {course.status}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-slate-500">
                      {course.description}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-400">
                      <span>{course.category}</span>
                      <span className="flex items-center gap-1">
                        <Users size={14} />
                        {course.students} students
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock3 size={14} />
                        {course.lessons} lessons
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 lg:min-w-52 lg:justify-end">
                  <div className="lg:text-right">
                    <p className="text-xs text-slate-400">
                      Last updated
                    </p>
                    <p className="mt-1 text-sm text-slate-600">
                      {course.updated}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => toggleStatus(course.id)}
                      className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
                    >
                      {course.status === "Published"
                        ? "Unpublish"
                        : "Publish"}
                    </button>

                    <Link
                      to={`/instructor/courses/${course.id}`}
                      aria-label={`Open ${course.title}`}
                      className="rounded-lg border border-slate-200 p-2 text-slate-500 hover:bg-slate-100"
                    >
                      <ArrowUpRight size={17} />
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="px-5 py-14 text-center">
              <BookOpen size={30} className="mx-auto text-slate-300" />
              <h3 className="mt-3 font-medium text-slate-800">
                No courses found
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                Try changing your search or filter.
              </p>
            </div>
          )}
        </div>
      </section>

      <p className="text-xs text-slate-400">
        Demo course data. Course publishing and management will be connected
        to the backend later.
      </p>
    </div>
  );
}
