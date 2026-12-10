
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  ClipboardCheck,
  FileText,
  BookOpen,
  CalendarDays,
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
    instructions: "Answer all questions carefully.",
    totalQuestions: 25,
    totalMarks: 50,
    duration: 45,
    submissions: 34,
    totalStudents: 40,
    dueDate: "15 Dec 2026",
    dueDateValue: "2026-12-15",
    status: "Published",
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
    description: "Build reusable React components.",
    instructions: "Submit your source code.",
    totalQuestions: 1,
    totalMarks: 100,
    duration: 0,
    submissions: 22,
    totalStudents: 30,
    dueDate: "18 Dec 2026",
    dueDateValue: "2026-12-18",
    status: "Published",
  },
];

const demoCourses = [
  { id: "CRS001", title: "Full Stack Web Development" },
  { id: "CRS002", title: "Java Programming" },
  { id: "CRS003", title: "Frontend Development" },
  { id: "CRS004", title: "Backend Development" },
];

const demoBatches = [
  { id: "BAT001", name: "Morning Batch", courseId: "CRS001", students: 32 },
  { id: "BAT002", name: "Evening Batch", courseId: "CRS003", students: 30 },
  { id: "BAT003", name: "Weekend Batch", courseId: "CRS002", students: 25 },
  { id: "BAT004", name: "Backend Morning Batch", courseId: "CRS004", students: 28 },
];

const demoInstructors = [
  { id: "INS001", name: "Rahul Sharma" },
  { id: "INS002", name: "Priya Singh" },
  { id: "INS003", name: "Amit Verma" },
  { id: "INS004", name: "Neha Gupta" },
];

const emptyForm = {
  title: "",
  type: "Quiz",
  courseId: "",
  batchId: "",
  instructorId: "",
  description: "",
  instructions: "",
  totalQuestions: "",
  totalMarks: "",
  duration: "",
  dueDate: "",
  status: "Draft",
};

export default function EditAssessment() {
  const { assessmentId } = useParams();
  const navigate = useNavigate();

  const [assessment, setAssessment] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [courses, setCourses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedAssessments = JSON.parse(
      localStorage.getItem("instituteAssessments") || "[]"
    );

    const allAssessments = [
      ...savedAssessments,
      ...demoAssessments.filter(
        (demo) =>
          !savedAssessments.some((saved) => saved.id === demo.id)
      ),
    ];

    const current = allAssessments.find(
      (item) => String(item.id) === String(assessmentId)
    );

    if (!current) {
      setError("Assessment not found.");
      return;
    }

    setAssessment(current);

    const savedCourses = JSON.parse(
      localStorage.getItem("instituteCourses") || "[]"
    );
    const savedBatches = JSON.parse(
      localStorage.getItem("instituteBatches") || "[]"
    );
    const savedInstructors = JSON.parse(
      localStorage.getItem("instituteInstructors") || "[]"
    );

    setCourses(savedCourses.length ? savedCourses : demoCourses);
    setBatches(savedBatches.length ? savedBatches : demoBatches);
    setInstructors(
      savedInstructors.length ? savedInstructors : demoInstructors
    );

    let dateValue = current.dueDateValue || "";

    if (!dateValue && current.dueDate) {
      const parsed = new Date(current.dueDate);

      if (!Number.isNaN(parsed.getTime())) {
        dateValue = [
          parsed.getFullYear(),
          String(parsed.getMonth() + 1).padStart(2, "0"),
          String(parsed.getDate()).padStart(2, "0"),
        ].join("-");
      }
    }

    setForm({
      title: current.title || "",
      type: current.type || "Quiz",
      courseId: current.courseId || "",
      batchId: current.batchId || "",
      instructorId: current.instructorId || "",
      description: current.description || "",
      instructions: current.instructions || "",
      totalQuestions: current.totalQuestions || "",
      totalMarks: current.totalMarks || "",
      duration: current.duration || "",
      dueDate: dateValue,
      status: current.status || "Draft",
    });
  }, [assessmentId]);

  const availableBatches = batches.filter(
    (batch) =>
      !form.courseId ||
      String(batch.courseId) === String(form.courseId)
  );

  const selectedCourse = courses.find(
    (course) => String(course.id) === String(form.courseId)
  );

  const selectedBatch = batches.find(
    (batch) => String(batch.id) === String(form.batchId)
  );

  const selectedInstructor = instructors.find(
    (instructor) => String(instructor.id) === String(form.instructorId)
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "courseId" ? { batchId: "" } : {}),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Please enter an assessment title.");
      return;
    }

    if (!form.courseId || !form.batchId || !form.instructorId) {
      setError("Please select a course, batch and instructor.");
      return;
    }

    if (!form.totalMarks || Number(form.totalMarks) <= 0) {
      setError("Please enter valid total marks.");
      return;
    }

    if (form.type === "Quiz" && Number(form.totalQuestions) <= 0) {
      setError("Please enter the number of quiz questions.");
      return;
    }

    if (
      form.dueDate &&
      form.dueDate < new Date().toISOString().slice(0, 10)
    ) {
      setError("Due date cannot be in the past.");
      return;
    }

    const savedAssessments = JSON.parse(
      localStorage.getItem("instituteAssessments") || "[]"
    );

    const updatedAssessment = {
      ...assessment,
      title: form.title.trim(),
      type: form.type,
      course: selectedCourse?.title || selectedCourse?.name || assessment.course,
      courseId: selectedCourse?.id || assessment.courseId,
      batch: selectedBatch?.name || assessment.batch,
      batchId: selectedBatch?.id || assessment.batchId,
      instructor: selectedInstructor?.name || assessment.instructor,
      instructorId: selectedInstructor?.id || assessment.instructorId,
      description: form.description.trim(),
      instructions: form.instructions.trim(),
      totalQuestions:
        form.type === "Quiz" ? Number(form.totalQuestions) : 1,
      totalMarks: Number(form.totalMarks),
      duration: Number(form.duration) || 0,
      dueDateValue: form.dueDate,
      dueDate: form.dueDate
        ? new Date(`${form.dueDate}T00:00:00`).toLocaleDateString(
            "en-IN",
            {
              day: "2-digit",
              month: "short",
              year: "numeric",
            }
          )
        : "",
      status: form.status,
      updatedAt: new Date().toISOString(),
    };

    const exists = savedAssessments.some(
      (item) => String(item.id) === String(assessmentId)
    );

    const updatedAssessments = exists
      ? savedAssessments.map((item) =>
          String(item.id) === String(assessmentId)
            ? updatedAssessment
            : item
        )
      : [...savedAssessments, updatedAssessment];

    localStorage.setItem(
      "instituteAssessments",
      JSON.stringify(updatedAssessments)
    );

    navigate(`/institute/assessments/${assessmentId}`);
  };

  if (error && !assessment) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8">
        <p className="text-sm text-red-600">{error}</p>
        <Link
          to="/institute/assessments"
          className="mt-4 inline-flex text-sm font-medium text-indigo-600"
        >
          Back to assessments
        </Link>
      </div>
    );
  }

  if (!assessment) return null;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <Link
          to={`/institute/assessments/${assessmentId}`}
          className="mb-3 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to assessment details
        </Link>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Edit assessment
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Update assessment details and assignment settings.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        )}

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
              <ClipboardCheck size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Assessment information
              </h2>
              <p className="text-sm text-slate-500">
                Edit the title, type and instructions.
              </p>
            </div>
          </div>

          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Assessment title *
              </label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Assessment type
              </label>
              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  { value: "Quiz", icon: ClipboardCheck },
                  { value: "Assignment", icon: FileText },
                ].map((item) => {
                  const Icon = item.icon;
                  const selected = form.type === item.value;

                  return (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          type: item.value,
                        }))
                      }
                      className={`flex items-center gap-3 rounded-lg border p-4 text-sm font-medium ${
                        selected
                          ? "border-indigo-500 bg-indigo-50 text-indigo-700"
                          : "border-slate-200 text-slate-600 hover:bg-slate-50"
                      }`}
                    >
                      <Icon size={19} />
                      {item.value}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Description
              </label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Instructions for students
              </label>
              <textarea
                name="instructions"
                value={form.instructions}
                onChange={handleChange}
                rows={3}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <BookOpen size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Course and batch assignment
              </h2>
              <p className="text-sm text-slate-500">
                Change the assigned course, batch or instructor.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Course *
              </label>
              <select
                name="courseId"
                value={form.courseId}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
              >
                <option value="">Select course</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title || course.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Batch *
              </label>
              <select
                name="batchId"
                value={form.batchId}
                onChange={handleChange}
                required
                disabled={!form.courseId}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 disabled:bg-slate-50"
              >
                <option value="">Select batch</option>
                {availableBatches.map((batch) => (
                  <option key={batch.id} value={batch.id}>
                    {batch.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Instructor *
              </label>
              <select
                name="instructorId"
                value={form.instructorId}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
              >
                <option value="">Select instructor</option>
                {instructors.map((instructor) => (
                  <option key={instructor.id} value={instructor.id}>
                    {instructor.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
              <CalendarDays size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Assessment settings
              </h2>
              <p className="text-sm text-slate-500">
                Configure marks, duration, deadline and status.
              </p>
            </div>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {form.type === "Quiz" && (
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Number of questions *
                </label>
                <input
                  type="number"
                  min="1"
                  name="totalQuestions"
                  value={form.totalQuestions}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Total marks *
              </label>
              <input
                type="number"
                min="1"
                name="totalMarks"
                value={form.totalMarks}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Duration (minutes)
              </label>
              <input
                type="number"
                min="1"
                name="duration"
                value={form.duration}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Due date
              </label>
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
                min={new Date().toISOString().slice(0, 10)}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
              >
                <option value="Draft">Draft</option>
                <option value="Published">Published</option>
                <option value="Closed">Closed</option>
              </select>
            </div>
          </div>
        </section>

        <div className="flex flex-wrap justify-end gap-3">
          <Link
            to={`/institute/assessments/${assessmentId}`}
            className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Save size={17} />
            Save changes
          </button>
        </div>
      </form>
    </div>
  );
}
