
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  ClipboardCheck,
  FileText,
  MessageSquare,
  Save,
  CheckCircle2,
} from "lucide-react";

const demoSubmissions = [
  {
    id: "SUB001",
    name: "Aarav Sharma",
    email: "aarav.sharma@gmail.com",
    assessmentTitle: "JavaScript Fundamentals Quiz",
    assessmentId: "ASM001",
    submittedAt: "09 Dec 2026, 10:30 AM",
    score: 18,
    status: "Graded",
    answer:
      "JavaScript is a programming language used to build interactive web applications. It supports variables, functions, objects, and asynchronous operations.",
  },
  {
    id: "SUB002",
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    assessmentTitle: "JavaScript Fundamentals Quiz",
    assessmentId: "ASM001",
    submittedAt: "09 Dec 2026, 11:15 AM",
    score: 16,
    status: "Graded",
    answer:
      "JavaScript is mainly used for frontend development. It can also be used on the server side with Node.js.",
  },
  {
    id: "SUB003",
    name: "Rahul Mehta",
    email: "rahul.mehta@gmail.com",
    assessmentTitle: "JavaScript Fundamentals Quiz",
    assessmentId: "ASM001",
    submittedAt: "09 Dec 2026, 12:20 PM",
    score: null,
    status: "Pending review",
    answer:
      "JavaScript is a scripting language. It is used to add dynamic behaviour to websites. We can use functions and objects to organize code.",
  },
  {
    id: "SUB004",
    name: "Sneha Patel",
    email: "sneha.patel@gmail.com",
    assessmentTitle: "JavaScript Fundamentals Quiz",
    assessmentId: "ASM001",
    submittedAt: "09 Dec 2026, 01:05 PM",
    score: null,
    status: "Pending review",
    answer:
      "JavaScript is used to make web pages interactive. It supports events, functions, and DOM manipulation.",
  },
  {
    id: "SUB005",
    name: "Arjun Singh",
    email: "arjun.singh@gmail.com",
    assessmentTitle: "JavaScript Fundamentals Quiz",
    assessmentId: "ASM001",
    submittedAt: "08 Dec 2026, 04:45 PM",
    score: 14,
    status: "Graded",
    answer:
      "JavaScript runs in the browser and can also run with Node.js. It is useful for creating interactive applications.",
  },
];

export default function ReviewSubmission() {
  const { assessmentId, submissionId } = useParams();
  const navigate = useNavigate();

  const submission = demoSubmissions.find(
    (item) =>
      item.id === submissionId && item.assessmentId === assessmentId
  );

  const [marks, setMarks] = useState(
    submission?.score === null || submission?.score === undefined
      ? ""
      : String(submission.score)
  );

  const [feedback, setFeedback] = useState(() => {
    try {
      const reviews = JSON.parse(
        localStorage.getItem("instructorSubmissionReviews") || "{}"
      );
      return reviews[submissionId]?.feedback || "";
    } catch {
      return "";
    }
  });

  const [saving, setSaving] = useState(false);

  if (!submission) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <h2 className="font-semibold text-slate-900">
          Submission not found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          The requested student submission could not be found.
        </p>
        <Link
          to={`/instructor/assessments/${assessmentId}`}
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to assessment
        </Link>
      </div>
    );
  }

  const totalMarks = 20;

  const handleSave = (e) => {
    e.preventDefault();

    if (marks === "" || Number(marks) < 0 || Number(marks) > totalMarks) {
      alert(`Enter marks between 0 and ${totalMarks}.`);
      return;
    }

    setSaving(true);

    try {
      const reviews = JSON.parse(
        localStorage.getItem("instructorSubmissionReviews") || "{}"
      );

      reviews[submissionId] = {
        submissionId,
        assessmentId,
        studentName: submission.name,
        marks: Number(marks),
        totalMarks,
        feedback,
        status: "Graded",
        reviewedAt: new Date().toISOString(),
      };

      localStorage.setItem(
        "instructorSubmissionReviews",
        JSON.stringify(reviews)
      );

      navigate(`/instructor/assessments/${assessmentId}`);
    } catch {
      alert("Unable to save review. Please try again.");
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <Link
          to={`/instructor/assessments/${assessmentId}`}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={17} />
          Back to assessment
        </Link>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Review submission
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Evaluate the student's work and provide feedback.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Student submission */}
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
                {submission.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>

              <div className="min-w-0 flex-1">
                <h2 className="font-semibold text-slate-900">
                  {submission.name}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {submission.email}
                </p>
                <p className="mt-2 text-xs text-slate-400">
                  Submitted: {submission.submittedAt}
                </p>
              </div>

              <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700">
                {submission.status}
              </span>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                <FileText size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Student's submission
                </h2>
                <p className="text-sm text-slate-500">
                  Submitted answer for evaluation.
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-slate-500">
                Answer
              </p>
              <p className="whitespace-pre-wrap text-sm leading-7 text-slate-700">
                {submission.answer}
              </p>
            </div>
          </section>

          <form
            id="review-form"
            onSubmit={handleSave}
            className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
          >
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
                <ClipboardCheck size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Evaluation
                </h2>
                <p className="text-sm text-slate-500">
                  Enter marks and provide constructive feedback.
                </p>
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Marks obtained *
              </label>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="0"
                  max={totalMarks}
                  step="0.5"
                  required
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                  placeholder="Enter marks"
                  className="w-full max-w-xs rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-indigo-500"
                />
                <span className="text-sm text-slate-500">
                  out of {totalMarks}
                </span>
              </div>
            </div>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Feedback
              </label>
              <textarea
                rows={5}
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Write feedback for the student..."
                className="w-full resize-y rounded-lg border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </form>
        </div>

        {/* Review sidebar */}
        <aside className="space-y-5">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">
              Assessment details
            </h2>

            <div className="mt-5 space-y-4">
              <InfoRow
                icon={<ClipboardCheck size={17} />}
                label="Assessment"
                value={submission.assessmentTitle}
              />
              <InfoRow
                icon={<UserRound size={17} />}
                label="Student"
                value={submission.name}
              />
              <InfoRow
                icon={<FileText size={17} />}
                label="Submission ID"
                value={submission.id}
              />
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">
              Review summary
            </h2>

            <div className="mt-5 rounded-lg bg-slate-50 p-4">
              <p className="text-sm text-slate-500">Current score</p>
              <p className="mt-1 text-2xl font-semibold text-slate-900">
                {marks === "" ? "—" : marks}
                <span className="ml-1 text-sm font-normal text-slate-400">
                  / {totalMarks}
                </span>
              </p>
              {marks !== "" && Number(marks) <= totalMarks && (
                <p className="mt-1 text-xs text-slate-500">
                  {((Number(marks) / totalMarks) * 100).toFixed(0)}% score
                </p>
              )}
            </div>

            <button
              type="submit"
              form="review-form"
              disabled={saving}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Save size={16} />
              {saving ? "Saving..." : "Save review"}
            </button>

            <p className="mt-3 flex items-start gap-2 text-xs leading-5 text-slate-500">
              <CheckCircle2 size={15} className="mt-0.5 shrink-0" />
              Saving this review stores the marks and feedback locally.
            </p>
          </section>
        </aside>
      </div>
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 text-slate-400">{icon}</div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
}
