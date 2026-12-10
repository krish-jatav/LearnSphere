
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardCheck,
  Clock3,
  Users,
  CheckCircle2,
  AlertCircle,
  Search,
  Download,
  FileText,
  CalendarDays,
  BookOpen,
} from "lucide-react";

const demoAssessments = [
  {
    id: "ASM001",
    title: "JavaScript Fundamentals Quiz",
    course: "JavaScript Fundamentals",
    batch: "Batch B",
    type: "Quiz",
    questions: 20,
    totalMarks: 20,
    duration: 30,
    submissions: 28,
    totalStudents: 30,
    dueDate: "12 Dec 2026",
    status: "Published",
    instructions: "Complete all questions before submitting your answers.",
  },
  {
    id: "ASM002",
    title: "React Components Assignment",
    course: "React for Beginners",
    batch: "Batch C",
    type: "Assignment",
    tasks: 5,
    totalMarks: 50,
    submissions: 18,
    totalStudents: 24,
    dueDate: "14 Dec 2026",
    status: "Published",
    instructions: "Build the required React components and submit your source code.",
  },
  {
    id: "ASM003",
    title: "Node.js API Development",
    course: "Advanced Node.js",
    batch: "Batch D",
    type: "Assignment",
    tasks: 3,
    totalMarks: 30,
    submissions: 0,
    totalStudents: 20,
    dueDate: "20 Dec 2026",
    status: "Draft",
    instructions: "Create REST API endpoints using Node.js and Express.",
  },
  {
    id: "ASM004",
    title: "HTML and CSS Assessment",
    course: "Full Stack Web Development",
    batch: "Batch A",
    type: "Quiz",
    questions: 15,
    totalMarks: 15,
    duration: 25,
    submissions: 32,
    totalStudents: 32,
    dueDate: "08 Dec 2026",
    status: "Published",
    instructions: "Answer all HTML and CSS questions.",
  },
];

const demoSubmissions = [
  {
    id: "SUB001",
    name: "Aarav Sharma",
    email: "aarav.sharma@gmail.com",
    submittedAt: "09 Dec 2026, 10:30 AM",
    score: 18,
    status: "Graded",
  },
  {
    id: "SUB002",
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    submittedAt: "09 Dec 2026, 11:15 AM",
    score: 16,
    status: "Graded",
  },
  {
    id: "SUB003",
    name: "Rahul Mehta",
    email: "rahul.mehta@gmail.com",
    submittedAt: "09 Dec 2026, 12:20 PM",
    score: null,
    status: "Pending review",
  },
  {
    id: "SUB004",
    name: "Sneha Patel",
    email: "sneha.patel@gmail.com",
    submittedAt: "09 Dec 2026, 01:05 PM",
    score: null,
    status: "Pending review",
  },
  {
    id: "SUB005",
    name: "Arjun Singh",
    email: "arjun.singh@gmail.com",
    submittedAt: "08 Dec 2026, 04:45 PM",
    score: 14,
    status: "Graded",
  },
];

export default function AssessmentDetails() {
  const { assessmentId } = useParams();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const assessment = useMemo(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("instructorAssessments") || "[]"
      );

      return (
        saved.find((item) => item.id === assessmentId) ||
        demoAssessments.find((item) => item.id === assessmentId)
      );
    } catch {
      return demoAssessments.find((item) => item.id === assessmentId);
    }
  }, [assessmentId]);

  const submissions = useMemo(() => {
    if (!assessment) return [];

    // Demo submissions are shown for the sample assessment only.
    if (assessment.id.startsWith("ASM")) {
      return demoSubmissions;
    }

    return [];
  }, [assessment]);

  const filteredSubmissions = submissions.filter((student) => {
    const matchesSearch =
      student.name.toLowerCase().includes(search.toLowerCase()) ||
      student.email.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" ||
      (filter === "Graded" && student.status === "Graded") ||
      (filter === "Pending" && student.status === "Pending review");

    return matchesSearch && matchesFilter;
  });

  if (!assessment) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <h2 className="text-lg font-semibold text-slate-900">
          Assessment not found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          This assessment may have been removed or the link is incorrect.
        </p>
        <Link
          to="/instructor/assessments"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to assessments
        </Link>
      </div>
    );
  }

  const gradedCount = submissions.filter(
    (item) => item.status === "Graded"
  ).length;

  const pendingCount = submissions.filter(
    (item) => item.status === "Pending review"
  ).length;

  const submissionRate = assessment.totalStudents
    ? Math.round(
        (assessment.submissions / assessment.totalStudents) * 100
      )
    : 0;

  const formatDate = (value) => {
    if (!value) return "Not set";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="mx-auto max-w-8xl space-y-6">
      {/* Header */}
      <div>
        <Link
          to="/instructor/assessments"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={17} />
          Back to assessments
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                {assessment.type}
              </span>
              <span
                className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                  assessment.status === "Published"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {assessment.status}
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              {assessment.title}
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {assessment.course} · {assessment.batch}
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Download size={16} />
            Print report
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total students"
          value={assessment.totalStudents ?? 0}
          icon={<Users size={19} />}
          iconClass="bg-blue-50 text-blue-600"
        />
        <StatCard
          label="Submissions"
          value={assessment.submissions ?? 0}
          icon={<ClipboardCheck size={19} />}
          iconClass="bg-indigo-50 text-indigo-600"
        />
        <StatCard
          label="Graded"
          value={gradedCount}
          icon={<CheckCircle2 size={19} />}
          iconClass="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          label="Pending reviews"
          value={pendingCount}
          icon={<AlertCircle size={19} />}
          iconClass="bg-amber-50 text-amber-600"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Submission table */}
        <section className="overflow-hidden rounded-xl border border-slate-200 bg-white xl:col-span-2">
          <div className="border-b border-slate-100 p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Student submissions
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review submitted work and student scores.
                </p>
              </div>

              <div className="relative w-full sm:max-w-xs">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search students..."
                  className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <div className="mt-5 flex gap-2">
              {["All", "Graded", "Pending"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-medium ${
                    filter === item
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {filteredSubmissions.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Student</th>
                    <th className="px-5 py-3 font-medium">Submitted</th>
                    <th className="px-5 py-3 font-medium">Score</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                    <th className="px-5 py-3 font-medium">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredSubmissions.map((student) => (
                    <tr key={student.id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-900">
                          {student.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {student.email}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-slate-500">
                        {student.submittedAt}
                      </td>
                      <td className="px-5 py-4 font-medium text-slate-800">
                        {student.score === null
                          ? "—"
                          : `${student.score}/${assessment.totalMarks}`}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                            student.status === "Graded"
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {student.status}
                        </span>
                      </td>
                      <td className="px-5 py-4">
  <Link
    to={`/instructor/assessments/${assessmentId}/submissions/${student.id}`}
    className="font-medium text-indigo-600 hover:text-indigo-800"
  >
    Review
  </Link>
</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="p-10 text-center">
              <ClipboardCheck
                size={28}
                className="mx-auto text-slate-300"
              />
              <p className="mt-3 text-sm font-medium text-slate-700">
                No submissions found
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Student submissions will appear here.
              </p>
            </div>
          )}
        </section>

        {/* Assessment information */}
        <aside className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">
              Assessment information
            </h2>

            <div className="mt-5 space-y-5">
              <InfoRow
                icon={<BookOpen size={17} />}
                label="Course"
                value={assessment.course}
              />
              <InfoRow
                icon={<Users size={17} />}
                label="Batch"
                value={assessment.batch}
              />
              <InfoRow
                icon={<CalendarDays size={17} />}
                label="Due date"
                value={formatDate(assessment.dueDate)}
              />
              <InfoRow
                icon={<FileText size={17} />}
                label="Total marks"
                value={assessment.totalMarks ?? "—"}
              />
              {assessment.type === "Quiz" && (
                <InfoRow
                  icon={<Clock3 size={17} />}
                  label="Duration"
                  value={`${assessment.duration ?? 0} minutes`}
                />
              )}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">
              Submission progress
            </h2>

            <div className="mt-5 flex items-end justify-between">
              <p className="text-3xl font-semibold text-slate-900">
                {submissionRate}%
              </p>
              <p className="text-sm text-slate-500">
                {assessment.submissions ?? 0} of{" "}
                {assessment.totalStudents ?? 0}
              </p>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-indigo-600"
                style={{ width: `${Math.min(submissionRate, 100)}%` }}
              />
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Submission count is based on the assessment record.
            </p>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">Instructions</h2>
            <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">
              {assessment.instructions || "No instructions provided."}
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, iconClass }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{label}</p>
        <div className={`rounded-lg p-2 ${iconClass}`}>{icon}</div>
      </div>
      <p className="mt-4 text-2xl font-semibold text-slate-900">{value}</p>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-slate-400">{icon}</div>
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="mt-1 text-sm font-medium text-slate-800">{value}</p>
      </div>
    </div>
  );
}
