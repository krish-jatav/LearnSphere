
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  BookOpen,
  Users,
  GraduationCap,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  Filter,
  Clock3,
  Layers3,
} from "lucide-react";

const initialCourses = [
  {
    id: "CRS001",
    title: "Full Stack Web Development",
    category: "Development",
    instructor: "Rahul Sharma",
    duration: "6 months",
    students: 84,
    batches: 3,
    lessons: 48,
    level: "Intermediate",
    status: "Published",
    updatedAt: "08 Dec 2026",
  },
  {
    id: "CRS002",
    title: "JavaScript Fundamentals",
    category: "Development",
    instructor: "Amit Verma",
    duration: "8 weeks",
    students: 56,
    batches: 2,
    lessons: 24,
    level: "Beginner",
    status: "Published",
    updatedAt: "06 Dec 2026",
  },
  {
    id: "CRS003",
    title: "UI/UX Design Fundamentals",
    category: "Design",
    instructor: "Priya Singh",
    duration: "10 weeks",
    students: 42,
    batches: 2,
    lessons: 32,
    level: "Beginner",
    status: "Published",
    updatedAt: "04 Dec 2026",
  },
  {
    id: "CRS004",
    title: "Node.js Backend Development",
    category: "Development",
    instructor: "Amit Verma",
    duration: "12 weeks",
    students: 0,
    batches: 0,
    lessons: 36,
    level: "Advanced",
    status: "Draft",
    updatedAt: "03 Dec 2026",
  },
  {
    id: "CRS005",
    title: "SQL and Database Management",
    category: "Database",
    instructor: "Rahul Sharma",
    duration: "6 weeks",
    students: 31,
    batches: 1,
    lessons: 20,
    level: "Intermediate",
    status: "Archived",
    updatedAt: "28 Nov 2026",
  },
];

const tabs = ["All", "Published", "Draft", "Archived"];

const statusStyles = {
  Published: "bg-emerald-50 text-emerald-700",
  Draft: "bg-amber-50 text-amber-700",
  Archived: "bg-slate-100 text-slate-600",
};

export default function Courses() {
  const [courses, setCourses] = useState(() => {
    const saved = localStorage.getItem("instituteCourses");
    return saved ? JSON.parse(saved) : initialCourses;
  });

  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All");
  const [category, setCategory] = useState("All");
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    localStorage.setItem("instituteCourses", JSON.stringify(courses));
  }, [courses]);

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesSearch = [
        course.title,
        course.id,
        course.instructor,
        course.category,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        activeTab === "All" || course.status === activeTab;

      const matchesCategory =
        category === "All" || course.category === category;

      return matchesSearch && matchesStatus && matchesCategory;
    });
  }, [courses, search, activeTab, category]);

  const stats = [
    {
      label: "Total courses",
      value: courses.length,
      icon: BookOpen,
    },
    {
      label: "Published",
      value: courses.filter((item) => item.status === "Published").length,
      icon: GraduationCap,
    },
    {
      label: "Total students",
      value: courses.reduce((sum, item) => sum + Number(item.students || 0), 0),
      icon: Users,
    },
    {
      label: "Total batches",
      value: courses.reduce((sum, item) => sum + Number(item.batches || 0), 0),
      icon: Layers3,
    },
  ];

  const updateStatus = (id, status) => {
    setCourses((previous) =>
      previous.map((course) =>
        course.id === id ? { ...course, status } : course
      )
    );
    setOpenMenu(null);
  };

  const deleteCourse = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this course?"
    );

    if (!confirmed) return;

    setCourses((previous) => previous.filter((course) => course.id !== id));
    setOpenMenu(null);
  };

  return (
    <div className="space-y-7 pb-10">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-medium text-indigo-600">
            Institute Management
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Courses
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your institute's courses and teaching programs.
          </p>
        </div>

        <Link
          to="/institute/courses/create"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <Plus size={17} />
          Create course
        </Link>
      </div>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
                  <Icon size={18} />
                </div>
              </div>
              <p className="mt-4 text-2xl font-semibold text-slate-900">
                {stat.value}
              </p>
            </div>
          );
        })}
      </section>

      {/* Course directory */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-semibold text-slate-900">
                Course directory
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View and manage all institute courses.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search courses..."
                  className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 sm:w-64"
                />
              </div>

              <div className="relative">
                <Filter
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-8 text-sm outline-none focus:border-indigo-500 sm:w-48"
                >
                  <option value="All">All categories</option>
                  <option value="Development">Development</option>
                  <option value="Design">Design</option>
                  <option value="Database">Database</option>
                </select>
              </div>
            </div>
          </div>

          {/* Tabs */}
          <div className="mt-6 flex gap-6 overflow-x-auto border-b border-slate-100">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`whitespace-nowrap border-b-2 pb-3 text-sm font-medium transition ${
                  activeTab === tab
                    ? "border-indigo-600 text-indigo-600"
                    : "border-transparent text-slate-500 hover:text-slate-800"
                }`}
              >
                {tab}
                <span className="ml-2 text-xs text-slate-400">
                  {tab === "All"
                    ? courses.length
                    : courses.filter((course) => course.status === tab).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-medium uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Course</th>
                <th className="px-5 py-4">Instructor</th>
                <th className="px-5 py-4">Students</th>
                <th className="px-5 py-4">Duration</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Last updated</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredCourses.map((course) => (
                <tr key={course.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                        <BookOpen size={19} />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">
                          {course.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {course.id} · {course.category}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-700">
                      {course.instructor || "Unassigned"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <Users size={15} className="text-slate-400" />
                      {course.students || 0}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Clock3 size={15} className="text-slate-400" />
                      {course.duration}
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[course.status] || statusStyles.Draft
                      }`}
                    >
                      {course.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {course.updatedAt || "Recently"}
                  </td>

                  <td className="relative px-5 py-4 text-right">
                    <button
                      onClick={() =>
                        setOpenMenu(openMenu === course.id ? null : course.id)
                      }
                      className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      aria-label="Course actions"
                    >
                      <MoreHorizontal size={19} />
                    </button>

                    {openMenu === course.id && (
                      <div className="absolute right-8 top-12 z-20 w-48 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg">
                        <Link
                          to={`/institute/courses/${course.id}`}
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                        >
                          <Eye size={15} />
                          View details
                        </Link>

                        <Link
                          to={`/institute/courses/${course.id}/edit`}
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                        >
                          <Pencil size={15} />
                          Edit course
                        </Link>

                        {course.status !== "Published" && (
                          <button
                            onClick={() => updateStatus(course.id, "Published")}
                            className="w-full px-4 py-2.5 text-left text-sm text-emerald-700 hover:bg-emerald-50"
                          >
                            Publish course
                          </button>
                        )}

                        {course.status === "Published" && (
                          <button
                            onClick={() => updateStatus(course.id, "Draft")}
                            className="w-full px-4 py-2.5 text-left text-sm text-amber-700 hover:bg-amber-50"
                          >
                            Move to draft
                          </button>
                        )}

                        <button
                          onClick={() => deleteCourse(course.id)}
                          className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-rose-600 hover:bg-rose-50"
                        >
                          <Trash2 size={15} />
                          Delete course
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {filteredCourses.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-14 text-center">
                    <BookOpen
                      size={32}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 font-medium text-slate-700">
                      No courses found
                    </p>
                    <p className="mt-1 text-sm text-slate-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-5 py-4 text-sm text-slate-500 sm:flex-row">
          <p>
            Showing {filteredCourses.length} of {courses.length} courses
          </p>
          <p>Course management</p>
        </div>
      </section>
    </div>
  );
}
 