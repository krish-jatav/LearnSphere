
import { useMemo, useState } from "react";
import {
  ClipboardCheck,
  Clock3,
  FileText,
  CheckCircle2,
  Search,
  CalendarDays,
  ArrowUpRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const assessments = [
  {
    id: 1,
    title: "JavaScript Fundamentals",
    course: "Full Stack Web Development",
    type: "Quiz",
    dueDate: "Dec 12, 2026",
    duration: "30 minutes",
    questions: "20 questions",
    status: "Upcoming",
  },
  {
    id: 2,
    title: "Build a REST API",
    course: "Full Stack Web Development",
    type: "Assignment",
    dueDate: "Dec 14, 2026",
    duration: "Practical task",
    questions: "1 task",
    status: "Upcoming",
  },
  {
    id: 3,
    title: "Data Analysis Basics",
    course: "Data Analytics Fundamentals",
    type: "Quiz",
    dueDate: "Dec 08, 2026",
    duration: "20 minutes",
    questions: "15 questions",
    status: "Submitted",
  },
  {
    id: 4,
    title: "Design Principles",
    course: "UI/UX Design Essentials",
    type: "Assignment",
    dueDate: "Dec 05, 2026",
    duration: "Practical task",
    questions: "1 task",
    status: "Graded",
    marks: "85/100",
  },
];

const filters = ["All", "Upcoming", "Submitted", "Graded"];

export default function Assessments() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredAssessments = useMemo(() => {
    return assessments.filter((item) => {
      const matchesFilter =
        activeFilter === "All" || item.status === activeFilter;

      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.course.toLowerCase().includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, search]);

  const counts = {
    total: assessments.length,
    upcoming: assessments.filter((a) => a.status === "Upcoming").length,
    submitted: assessments.filter((a) => a.status === "Submitted").length,
    graded: assessments.filter((a) => a.status === "Graded").length,
  };

  const statusStyle = {
    Upcoming: "bg-amber-50 text-amber-700",
    Submitted: "bg-blue-50 text-blue-700",
    Graded: "bg-emerald-50 text-emerald-700",
  };

  return (
    <div className="space-y-8">
      {/* Page heading */}
      <div>
        <p className="text-sm font-medium text-slate-500">
          Learning / Assessments
        </p>
        <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Assessments
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage your quizzes, assignments and submissions.
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <CalendarDays size={17} />
            Your assessment overview
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {[
          {
            label: "Total assessments",
            value: counts.total,
            icon: ClipboardCheck,
          },
          { label: "Upcoming", value: counts.upcoming, icon: Clock3 },
          { label: "Submitted", value: counts.submitted, icon: FileText },
          { label: "Graded", value: counts.graded, icon: CheckCircle2 },
        ].map((item) => {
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
              <p className="mt-3 text-2xl font-semibold text-slate-900">
                {item.value.toString().padStart(2, "0")}
              </p>
            </div>
          );
        })}
      </div>

      {/* Assessment list */}
      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="font-semibold text-slate-900">
                Your assessments
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                View your assessment schedule and progress.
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
                placeholder="Search assessments..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-slate-400"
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
          {filteredAssessments.length > 0 ? (
            filteredAssessments.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50/70 sm:flex-row sm:items-center"
              >
                <div className="flex min-w-0 gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                    {item.type === "Quiz" ? (
                      <ClipboardCheck size={20} />
                    ) : (
                      <FileText size={20} />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-medium text-slate-900">
                        {item.title}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyle[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </div>

                    <p className="mt-1 text-sm text-slate-500">
                      {item.course}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500">
                      <span>{item.type}</span>
                      <span>{item.duration}</span>
                      <span>{item.questions}</span>
                    </div>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                  <div className="sm:text-right">
                    <p className="text-xs text-slate-400">
                      {item.status === "Upcoming" ? "Due date" : "Date"}
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      {item.dueDate}
                    </p>
                    {item.marks && (
                      <p className="mt-1 text-sm font-semibold text-emerald-700">
                        Score: {item.marks}
                      </p>
                    )}
                  </div>

                  <Link
                    to={`/student/courses/${item.id === 3 ? 2 : item.id === 4 ? 3 : 1}`}
                    className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-slate-950"
                  >
                    Course <ArrowUpRight size={16} />
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="px-5 py-14 text-center">
              <ClipboardCheck
                size={30}
                className="mx-auto text-slate-300"
              />
              <p className="mt-3 font-medium text-slate-800">
                No assessments found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try another search or filter.
              </p>
            </div>
          )}
        </div>
      </section>

      <p className="text-xs text-slate-400">
        Demo content for UI development. Assessment data will be connected to
        the backend later.
      </p>
    </div>
  );
}
