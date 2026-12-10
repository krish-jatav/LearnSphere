
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  ClipboardCheck,
  FileText,
  Clock3,
  CheckCircle2,
  Plus,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  Filter,
} from "lucide-react";

const initialAssessments = [
  {
    id: "ASM001",
    title: "JavaScript Fundamentals Quiz",
    type: "Quiz",
    course: "Full Stack Web Development",
    batch: "Morning Batch",
    instructor: "Rahul Sharma",
    totalQuestions: 25,
    totalMarks: 50,
    submissions: 34,
    totalStudents: 40,
    dueDate: "15 Dec 2026",
    status: "Published",
  },
  {
    id: "ASM002",
    title: "React Component Assignment",
    type: "Assignment",
    course: "Frontend Development",
    batch: "Evening Batch",
    instructor: "Priya Singh",
    totalQuestions: 1,
    totalMarks: 100,
    submissions: 22,
    totalStudents: 30,
    dueDate: "18 Dec 2026",
    status: "Published",
  },
  {
    id: "ASM003",
    title: "Database Fundamentals Test",
    type: "Quiz",
    course: "Backend Development",
    batch: "Weekend Batch",
    instructor: "Amit Verma",
    totalQuestions: 20,
    totalMarks: 40,
    submissions: 18,
    totalStudents: 25,
    dueDate: "10 Dec 2026",
    status: "Closed",
  },
  {
    id: "ASM004",
    title: "Node.js API Development",
    type: "Assignment",
    course: "Backend Development",
    batch: "Morning Batch",
    instructor: "Neha Gupta",
    totalQuestions: 1,
    totalMarks: 100,
    submissions: 0,
    totalStudents: 28,
    dueDate: "22 Dec 2026",
    status: "Draft",
  },
];

const statusStyles = {
  Published: "bg-emerald-50 text-emerald-700",
  Draft: "bg-slate-100 text-slate-600",
  Closed: "bg-amber-50 text-amber-700",
};

export default function Assessments() {
  const [assessments, setAssessments] = useState(() => {
    const saved = localStorage.getItem("instituteAssessments");
    return saved ? JSON.parse(saved) : initialAssessments;
  });

  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [openMenu, setOpenMenu] = useState(null);

  const filteredAssessments = useMemo(() => {
    return assessments.filter((assessment) => {
      const matchesSearch = [
        assessment.title,
        assessment.id,
        assessment.course,
        assessment.batch,
        assessment.instructor,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesFilter =
        activeFilter === "All" || assessment.status === activeFilter;

      return matchesSearch && matchesFilter;
    });
  }, [assessments, search, activeFilter]);

  const stats = [
    {
      label: "Total assessments",
      value: assessments.length,
      icon: ClipboardCheck,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Published",
      value: assessments.filter((item) => item.status === "Published").length,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
    {
      label: "Total submissions",
      value: assessments.reduce(
        (total, item) => total + Number(item.submissions || 0),
        0
      ),
      icon: FileText,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Draft assessments",
      value: assessments.filter((item) => item.status === "Draft").length,
      icon: Clock3,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  const updateStatus = (id, status) => {
    const updated = assessments.map((item) =>
      item.id === id ? { ...item, status } : item
    );

    setAssessments(updated);
    localStorage.setItem("instituteAssessments", JSON.stringify(updated));
    setOpenMenu(null);
  };

  const deleteAssessment = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this assessment?"
    );

    if (!confirmed) return;

    const updated = assessments.filter((item) => item.id !== id);
    setAssessments(updated);
    localStorage.setItem("instituteAssessments", JSON.stringify(updated));
    setOpenMenu(null);
  };

  const exportCSV = () => {
    const headers = [
      "Assessment ID",
      "Title",
      "Type",
      "Course",
      "Batch",
      "Instructor",
      "Submissions",
      "Total Students",
      "Due Date",
      "Status",
    ];

    const rows = filteredAssessments.map((item) => [
      item.id,
      item.title,
      item.type,
      item.course,
      item.batch,
      item.instructor,
      item.submissions,
      item.totalStudents,
      item.dueDate,
      item.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "institute-assessments.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Assessments
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage quizzes, assignments and student submissions.
          </p>
        </div>

        <Link
          to="/institute/assessments/create"
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
        >
          <Plus size={17} />
          Create assessment
        </Link>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <div className={`rounded-lg p-2 ${stat.color}`}>
                  <Icon size={19} />
                </div>
              </div>
              <p className="mt-4 text-2xl font-semibold text-slate-900">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Assessment directory
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage assessments across your institute.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="relative min-w-[220px] flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search assessments..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <button
              onClick={exportCSV}
              className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Export CSV
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 border-b border-slate-100 px-5 py-3">
          <Filter size={16} className="mr-1 text-slate-400" />
          {["All", "Published", "Draft", "Closed"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-lg px-3 py-2 text-sm font-medium ${
                activeFilter === filter
                  ? "bg-indigo-50 text-indigo-700"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Assessment</th>
                <th className="px-5 py-4 font-medium">Course / Batch</th>
                <th className="px-5 py-4 font-medium">Instructor</th>
                <th className="px-5 py-4 font-medium">Submissions</th>
                <th className="px-5 py-4 font-medium">Due date</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredAssessments.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                        {item.type === "Quiz" ? (
                          <ClipboardCheck size={18} />
                        ) : (
                          <FileText size={18} />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-slate-900">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.id} · {item.type} · {item.totalMarks} marks
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {item.course}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item.batch}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {item.instructor}
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-800">
                      {item.submissions || 0} / {item.totalStudents || 0}
                    </p>
                    <div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-500"
                        style={{
                          width: `${
                            item.totalStudents
                              ? Math.min(
                                  100,
                                  (item.submissions / item.totalStudents) * 100
                                )
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {item.dueDate || "—"}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[item.status] ||
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() =>
                          setOpenMenu(openMenu === item.id ? null : item.id)
                        }
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {openMenu === item.id && (
                        <div className="absolute right-0 z-20 mt-1 w-44 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg">
                          <Link
                            to={`/institute/assessments/${item.id}`}
                            className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={15} /> View details
                          </Link>

                          <Link
                            to={`/institute/assessments/${item.id}/edit`}
                            className="flex items-center gap-2 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                          >
                            <Pencil size={15} /> Edit
                          </Link>

                          {item.status !== "Published" && (
                            <button
                              onClick={() =>
                                updateStatus(item.id, "Published")
                              }
                              className="w-full px-3 py-2 text-left text-sm text-emerald-600 hover:bg-slate-50"
                            >
                              Publish
                            </button>
                          )}

                          {item.status === "Published" && (
                            <button
                              onClick={() => updateStatus(item.id, "Closed")}
                              className="w-full px-3 py-2 text-left text-sm text-amber-600 hover:bg-slate-50"
                            >
                              Close assessment
                            </button>
                          )}

                          <button
                            onClick={() => deleteAssessment(item.id)}
                            className="flex w-full items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                          >
                            <Trash2 size={15} /> Delete
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredAssessments.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    No assessments found. Try changing your search or filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
          Showing {filteredAssessments.length} of {assessments.length} assessments
        </div>
      </div>
    </div>
  );
}
