
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  ClipboardCheck,
  FileText,
  Clock3,
  CheckCircle2,
  Eye,
  SlidersHorizontal,
  MoreHorizontal,
  CalendarDays,
  Users,
} from "lucide-react";

const initialAssessments = [
  {
    id: "ASM001",
    title: "JavaScript Fundamentals Quiz",
    course: "JavaScript Fundamentals",
    batch: "Batch B",
    type: "Quiz",
    questions: 20,
    submissions: 28,
    totalStudents: 30,
    dueDate: "12 Dec 2026",
    status: "Published",
  },
  {
    id: "ASM002",
    title: "React Components Assignment",
    course: "React for Beginners",
    batch: "Batch C",
    type: "Assignment",
    questions: 5,
    submissions: 18,
    totalStudents: 24,
    dueDate: "14 Dec 2026",
    status: "Published",
  },
  {
    id: "ASM003",
    title: "Node.js API Development",
    course: "Advanced Node.js",
    batch: "Batch D",
    type: "Assignment",
    questions: 3,
    submissions: 0,
    totalStudents: 20,
    dueDate: "20 Dec 2026",
    status: "Draft",
  },
  {
    id: "ASM004",
    title: "HTML and CSS Assessment",
    course: "Full Stack Web Development",
    batch: "Batch A",
    type: "Quiz",
    questions: 15,
    submissions: 32,
    totalStudents: 32,
    dueDate: "08 Dec 2026",
    status: "Published",
  },
];

const statusStyles = {
  Published: "bg-emerald-50 text-emerald-700",
  Draft: "bg-slate-100 text-slate-600",
  Closed: "bg-blue-50 text-blue-700",
};

export default function AssessmentsInstructor() {
 const [assessments, setAssessments] = useState(() => {
  const saved = JSON.parse(
    localStorage.getItem("instructorAssessments") || "[]"
  );

  return [...saved, ...initialAssessments];
});
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredAssessments = useMemo(() => {
    return assessments.filter((assessment) => {
      const query = search.toLowerCase();

      const matchesSearch =
        assessment.title.toLowerCase().includes(query) ||
        assessment.course.toLowerCase().includes(query) ||
        assessment.batch.toLowerCase().includes(query);

      const matchesFilter =
        filter === "All" ||
        assessment.type === filter ||
        assessment.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [assessments, search, filter]);

  const totalSubmissions = assessments.reduce(
    (total, item) => total + item.submissions,
    0
  );

  const pendingReviews = assessments.reduce(
    (total, item) =>
      total + Math.max(item.submissions - (item.type === "Quiz" ? item.submissions : 10), 0),
    0
  );

  const stats = [
    {
      label: "Total assessments",
      value: assessments.length,
      note: "Quizzes and assignments",
      icon: ClipboardCheck,
    },
    {
      label: "Published",
      value: assessments.filter((item) => item.status === "Published").length,
      note: "Visible to students",
      icon: CheckCircle2,
    },
    {
      label: "Total submissions",
      value: totalSubmissions,
      note: "Received from students",
      icon: FileText,
    },
    {
      label: "Pending reviews",
      value: pendingReviews,
      note: "Awaiting instructor review",
      icon: Clock3,
    },
  ];

  return (
    <div className="mx-auto max-w-8xl space-y-7 pb-10">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-medium text-indigo-600">
            LEARNING MANAGEMENT
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Assessments
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create assessments, review student submissions and monitor results.
          </p>
        </div>

        <Link
          to="/instructor/assessments/create"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
        >
          <Plus size={17} />
          Create assessment
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <Icon size={18} />
                </div>
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-slate-900">
                {stat.value}
              </h2>
              <p className="mt-1 text-xs text-slate-400">{stat.note}</p>
            </div>
          );
        })}
      </div>

      {/* Assessment table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              All assessments
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredAssessments.length} assessment records found
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search assessments..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-indigo-500 sm:w-72"
              />
            </div>

            <div className="relative">
              <SlidersHorizontal
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm text-slate-600 outline-none focus:border-indigo-500 sm:w-40"
              >
                <option value="All">All assessments</option>
                <option value="Quiz">Quizzes</option>
                <option value="Assignment">Assignments</option>
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-medium uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Assessment</th>
                <th className="px-5 py-4">Course / Batch</th>
                <th className="px-5 py-4">Type</th>
                <th className="px-5 py-4">Submissions</th>
                <th className="px-5 py-4">Due date</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredAssessments.map((assessment) => (
                <tr key={assessment.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-800">
                      {assessment.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {assessment.id} · {assessment.questions} questions/tasks
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="max-w-56 truncate text-sm text-slate-700">
                      {assessment.course}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {assessment.batch}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1.5 text-xs font-medium text-slate-700">
                      {assessment.type === "Quiz" ? (
                        <ClipboardCheck size={13} />
                      ) : (
                        <FileText size={13} />
                      )}
                      {assessment.type}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {assessment.submissions}/{assessment.totalStudents}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Submitted
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="whitespace-nowrap text-sm text-slate-700">
                      <CalendarDays size={14} className="mr-1 inline text-slate-400" />
                      {assessment.dueDate}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[assessment.status]
                      }`}
                    >
                      {assessment.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <Link
                      to={`/instructor/assessments/${assessment.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                      <Eye size={14} />
                      View details
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredAssessments.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-14 text-center">
                    <ClipboardCheck size={26} className="mx-auto text-slate-300" />
                    <p className="mt-3 text-sm font-medium text-slate-700">
                      No assessments found
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try another search term or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4">
          <p className="text-xs text-slate-400">
            Demo records · Assessment data will connect to the API later.
          </p>
        </div>
      </section>
    </div>
  );
}
