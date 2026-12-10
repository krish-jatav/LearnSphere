
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardCheck,
  FileText,
  Users,
  CheckCircle2,
  Clock3,
  CalendarDays,
  BookOpen,
  UserRound,
  Pencil,
  Download,
} from "lucide-react";

const demoAssessments = [
  {
    id: "ASM001",
    title: "JavaScript Fundamentals Quiz",
    type: "Quiz",
    course: "Full Stack Web Development",
    courseId: "CRS001",
    batch: "Morning Batch",
    batchId: "BAT001",
    instructor: "Rahul Sharma",
    instructorId: "INS001",
    description: "Test students' understanding of JavaScript fundamentals.",
    instructions: "Answer all questions. Each question carries equal marks.",
    totalQuestions: 25,
    totalMarks: 50,
    duration: 45,
    submissions: 34,
    totalStudents: 40,
    dueDate: "15 Dec 2026",
    status: "Published",
    createdAt: "2026-12-01",
  },
  {
    id: "ASM002",
    title: "React Component Assignment",
    type: "Assignment",
    course: "Frontend Development",
    courseId: "CRS003",
    batch: "Evening Batch",
    batchId: "BAT002",
    instructor: "Priya Singh",
    instructorId: "INS002",
    description: "Build reusable React components for a small application.",
    instructions: "Submit your source code and a short explanation.",
    totalQuestions: 1,
    totalMarks: 100,
    duration: 0,
    submissions: 22,
    totalStudents: 30,
    dueDate: "18 Dec 2026",
    status: "Published",
    createdAt: "2026-12-03",
  },
];

const demoSubmissions = [
  {
    id: "SUB001",
    name: "Aarav Sharma",
    email: "aarav.sharma@gmail.com",
    submittedAt: "09 Dec 2026",
    score: 45,
    totalMarks: 50,
    status: "Graded",
  },
  {
    id: "SUB002",
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    submittedAt: "09 Dec 2026",
    score: 42,
    totalMarks: 50,
    status: "Graded",
  },
  {
    id: "SUB003",
    name: "Rohan Mehta",
    email: "rohan.mehta@gmail.com",
    submittedAt: "10 Dec 2026",
    score: null,
    totalMarks: 50,
    status: "Submitted",
  },
  {
    id: "SUB004",
    name: "Ananya Patel",
    email: "ananya.patel@gmail.com",
    submittedAt: "Not submitted",
    score: null,
    totalMarks: 50,
    status: "Pending",
  },
];

const statusStyles = {
  Published: "bg-emerald-50 text-emerald-700",
  Draft: "bg-slate-100 text-slate-600",
  Closed: "bg-amber-50 text-amber-700",
  Graded: "bg-emerald-50 text-emerald-700",
  Submitted: "bg-blue-50 text-blue-700",
  Pending: "bg-amber-50 text-amber-700",
};

export default function AssessmentDetails() {
  const { assessmentId } = useParams();

  const assessment = useMemo(() => {
    const saved = JSON.parse(
      localStorage.getItem("instituteAssessments") || "[]"
    );

    const all = [
      ...saved,
      ...demoAssessments.filter(
        (demo) => !saved.some((item) => item.id === demo.id)
      ),
    ];

    return all.find(
      (item) => String(item.id) === String(assessmentId)
    );
  }, [assessmentId]);

  const submissions = useMemo(() => {
    const saved = JSON.parse(
      localStorage.getItem("instituteAssessmentSubmissions") || "[]"
    );

    const matching = saved.filter(
      (item) => String(item.assessmentId) === String(assessmentId)
    );

    if (matching.length) return matching;

    if (["ASM001", "ASM002"].includes(assessmentId)) {
      return demoSubmissions.map((item) => ({
        ...item,
        totalMarks: assessment?.totalMarks || item.totalMarks,
      }));
    }

    return [];
  }, [assessmentId, assessment]);

  if (!assessment) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8">
        <h2 className="font-semibold text-slate-900">
          Assessment not found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          This assessment may have been deleted or does not exist.
        </p>
        <Link
          to="/institute/assessments"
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

  const submittedCount = submissions.filter(
    (item) => ["Submitted", "Graded"].includes(item.status)
  ).length;

  const pendingCount = Math.max(
    0,
    Number(assessment.totalStudents || 0) -
      Number(assessment.submissions || submittedCount)
  );

  const averageScore = submissions.filter(
    (item) => item.status === "Graded" && item.score != null
  );

  const average =
    averageScore.length > 0
      ? (
          averageScore.reduce(
            (total, item) => total + Number(item.score),
            0
          ) / averageScore.length
        ).toFixed(1)
      : "—";

  const exportSubmissions = () => {
    const headers = [
      "Student",
      "Email",
      "Submitted At",
      "Score",
      "Total Marks",
      "Status",
    ];

    const rows = submissions.map((item) => [
      item.name,
      item.email,
      item.submittedAt,
      item.score ?? "",
      item.totalMarks,
      item.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${assessment.id}-submissions.csv`;
    anchor.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div>
        <Link
          to="/institute/assessments"
          className="mb-3 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to assessments
        </Link>

        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-indigo-50 p-3 text-indigo-600">
              {assessment.type === "Quiz" ? (
                <ClipboardCheck size={23} />
              ) : (
                <FileText size={23} />
              )}
            </div>

            <div>
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-slate-400">
                  {assessment.id}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">
                  {assessment.type}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    statusStyles[assessment.status] ||
                    "bg-slate-100 text-slate-600"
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
          </div>

          <Link
            to={`/institute/assessments/${assessment.id}/edit`}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Pencil size={16} />
            Edit assessment
          </Link>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total students",
            value: assessment.totalStudents || 0,
            icon: Users,
            color: "bg-indigo-50 text-indigo-600",
          },
          {
            label: "Submitted",
            value: assessment.submissions ?? submittedCount,
            icon: CheckCircle2,
            color: "bg-emerald-50 text-emerald-600",
          },
          {
            label: "Pending",
            value: pendingCount,
            icon: Clock3,
            color: "bg-amber-50 text-amber-600",
          },
          {
            label: "Average score",
            value: average === "—" ? average : `${average}/${assessment.totalMarks}`,
            icon: ClipboardCheck,
            color: "bg-blue-50 text-blue-600",
          },
        ].map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <div className={`rounded-lg p-2 ${stat.color}`}>
                  <Icon size={18} />
                </div>
              </div>
              <p className="mt-4 text-2xl font-semibold text-slate-900">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <section className="space-y-6 xl:col-span-2">
          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-slate-900">
              Assessment overview
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-600">
              {assessment.description || "No description provided."}
            </p>

            {assessment.instructions && (
              <div className="mt-5 rounded-lg bg-slate-50 p-4">
                <h3 className="text-sm font-semibold text-slate-800">
                  Student instructions
                </h3>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                  {assessment.instructions}
                </p>
              </div>
            )}

            <div className="mt-6 grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2">
              {assessment.type === "Quiz" && (
                <div>
                  <p className="text-xs text-slate-400">Questions</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {assessment.totalQuestions || 0}
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs text-slate-400">Total marks</p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {assessment.totalMarks || 0}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Duration</p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {assessment.duration
                    ? `${assessment.duration} minutes`
                    : "Not specified"}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-400">Due date</p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {assessment.dueDate || "Not specified"}
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Student submissions
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Review student submission and grading status.
                </p>
              </div>

              <button
                onClick={exportSubmissions}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50"
              >
                <Download size={16} />
                Export
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                  <tr>
                    <th className="px-5 py-3 font-medium">Student</th>
                    <th className="px-5 py-3 font-medium">Submitted</th>
                    <th className="px-5 py-3 font-medium">Score</th>
                    <th className="px-5 py-3 font-medium">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {submissions.map((student) => (
                    <tr key={student.id}>
                      <td className="px-5 py-4">
                        <p className="text-sm font-medium text-slate-800">
                          {student.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {student.email}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {student.submittedAt || "—"}
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-slate-700">
                        {student.score == null
                          ? "—"
                          : `${student.score}/${student.totalMarks}`}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            statusStyles[student.status] ||
                            "bg-slate-100 text-slate-600"
                          }`}
                        >
                          {student.status}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {submissions.length === 0 && (
                    <tr>
                      <td
                        colSpan="4"
                        className="px-5 py-12 text-center text-sm text-slate-500"
                      >
                        No submission records are available yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className="border-t border-slate-100 px-5 py-4 text-sm text-slate-500">
              {gradedCount} graded · {submittedCount} submitted
            </div>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">
              Assignment details
            </h2>

            <div className="mt-5 space-y-4">
              <div className="flex items-start gap-3">
                <BookOpen size={18} className="mt-0.5 text-slate-400" />
                <div>
                  <p className="text-xs text-slate-400">Course</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {assessment.course}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users size={18} className="mt-0.5 text-slate-400" />
                <div>
                  <p className="text-xs text-slate-400">Batch</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {assessment.batch}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <UserRound size={18} className="mt-0.5 text-slate-400" />
                <div>
                  <p className="text-xs text-slate-400">Instructor</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {assessment.instructor}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CalendarDays size={18} className="mt-0.5 text-slate-400" />
                <div>
                  <p className="text-xs text-slate-400">Created on</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {assessment.createdAt
                      ? new Date(assessment.createdAt).toLocaleDateString(
                          "en-IN",
                          {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          }
                        )
                      : "—"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">
              Submission progress
            </h2>

            <div className="mt-5 flex items-end justify-between">
              <p className="text-3xl font-semibold text-slate-900">
                {assessment.totalStudents
                  ? Math.round(
                      ((assessment.submissions || submittedCount) /
                        assessment.totalStudents) *
                        100
                    )
                  : 0}
                %
              </p>
              <p className="text-xs text-slate-500">
                {assessment.submissions ?? submittedCount} of{" "}
                {assessment.totalStudents || 0} students
              </p>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-indigo-600"
                style={{
                  width: `${
                    assessment.totalStudents
                      ? Math.min(
                          100,
                          ((assessment.submissions ?? submittedCount) /
                            assessment.totalStudents) *
                            100
                        )
                      : 0
                  }%`,
                }}
              />
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Submission figures are based on the available assessment records.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
