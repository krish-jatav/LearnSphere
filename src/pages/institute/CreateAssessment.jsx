
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ClipboardCheck,
  FileText,
  Save,
  CalendarDays,
  BookOpen,
  Users,
} from "lucide-react";

const demoCourses = [
  { id: "CRS001", title: "Full Stack Web Development" },
  { id: "CRS002", title: "Java Programming" },
  { id: "CRS003", title: "Frontend Development" },
  { id: "CRS004", title: "Backend Development" },
];

const demoBatches = [
  { id: "BAT001", name: "Full Stack - Morning Batch", courseId: "CRS001", students: 32 },
  { id: "BAT002", name: "Java Evening Batch", courseId: "CRS002", students: 25 },
  { id: "BAT003", name: "Frontend Weekend Batch", courseId: "CRS003", students: 28 },
  { id: "BAT004", name: "Backend Morning Batch", courseId: "CRS004", students: 30 },
];

const demoInstructors = [
  { id: "INS001", name: "Rahul Sharma" },
  { id: "INS002", name: "Priya Singh" },
  { id: "INS003", name: "Amit Verma" },
  { id: "INS004", name: "Neha Gupta" },
];

const initialForm = {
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

export default function CreateAssessment() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [courses, setCourses] = useState([]);
  const [batches, setBatches] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedCourses = JSON.parse(
      localStorage.getItem("instituteCourses") || "[]"
    );
    const savedBatches = JSON.parse(
      localStorage.getItem("instituteBatches") || "[]"
    );
    const savedInstructors = JSON.parse(
      localStorage.getItem("instituteInstructors") || "[]"
    );

    setCourses(
      savedCourses.length
        ? savedCourses
        : demoCourses
    );

    setBatches(
      savedBatches.length
        ? savedBatches
        : demoBatches
    );

    setInstructors(
      savedInstructors.length
        ? savedInstructors
        : demoInstructors
    );
  }, []);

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
    (instructor) =>
      String(instructor.id) === String(form.instructorId)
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

    if (form.dueDate && form.dueDate < new Date().toISOString().slice(0, 10)) {
      setError("Due date cannot be in the past.");
      return;
    }

    const savedAssessments = JSON.parse(
      localStorage.getItem("instituteAssessments") || "[]"
    );

    const newAssessment = {
      id: `ASM${Date.now()}`,
      title: form.title.trim(),
      type: form.type,
      course: selectedCourse?.title || selectedCourse?.name || "",
      courseId: selectedCourse?.id || "",
      batch: selectedBatch?.name || "",
      batchId: selectedBatch?.id || "",
      instructor: selectedInstructor?.name || "",
      instructorId: selectedInstructor?.id || "",
      description: form.description.trim(),
      instructions: form.instructions.trim(),
      totalQuestions:
        form.type === "Quiz" ? Number(form.totalQuestions) : 1,
      totalMarks: Number(form.totalMarks),
      duration: Number(form.duration) || 0,
      submissions: 0,
      totalStudents: Number(selectedBatch?.students || 0),
      dueDate: form.dueDate
        ? new Date(`${form.dueDate}T00:00:00`).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        : "",
      dueDateValue: form.dueDate,
      status: form.status,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "instituteAssessments",
      JSON.stringify([...savedAssessments, newAssessment])
    );

    navigate("/institute/assessments");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <Link
          to="/institute/assessments"
          className="mb-3 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to assessments
        </Link>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Create assessment
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Create a quiz or assignment for an institute batch.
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
                Enter the basic details of your assessment.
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
                placeholder="e.g. JavaScript Fundamentals Quiz"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Assessment type *
              </label>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    value: "Quiz",
                    label: "Quiz",
                    description: "Create a question-based assessment.",
                    icon: ClipboardCheck,
                  },
                  {
                    value: "Assignment",
                    label: "Assignment",
                    description: "Give students a practical task.",
                    icon: FileText,
                  },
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
                      className={`flex items-start gap-3 rounded-lg border p-4 text-left transition ${
                        selected
                          ? "border-indigo-500 bg-indigo-50/60"
                          : "border-slate-200 hover:bg-slate-50"
                      }`}
                    >
                      <Icon
                        size={20}
                        className={selected ? "text-indigo-600" : "text-slate-400"}
                      />
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {item.label}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.description}
                        </p>
                      </div>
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
                placeholder="Describe the purpose of this assessment..."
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
                placeholder="Explain how students should complete this assessment..."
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
                Choose who will conduct and attend this assessment.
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

          {form.batchId && (
            <div className="mt-5 flex items-center gap-3 rounded-lg bg-slate-50 p-4">
              <Users size={18} className="text-slate-500" />
              <p className="text-sm text-slate-600">
                Selected batch has{" "}
                <span className="font-semibold text-slate-900">
                  {selectedBatch?.students || 0} students
                </span>
                .
              </p>
            </div>
          )}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-emerald-50 p-2 text-emerald-600">
              <CalendarDays size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Assessment configuration
              </h2>
              <p className="text-sm text-slate-500">
                Set marks, duration and submission deadline.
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
                  placeholder="e.g. 25"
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
                placeholder="e.g. 100"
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
                placeholder="e.g. 60"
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
                Initial status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
              >
                <option value="Draft">Save as draft</option>
                <option value="Published">Publish assessment</option>
              </select>
            </div>
          </div>
        </section>

        <div className="flex flex-wrap justify-end gap-3">
          <Link
            to="/institute/assessments"
            className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Save size={17} />
            Save assessment
          </button>
        </div>
      </form>
    </div>
  );
}
