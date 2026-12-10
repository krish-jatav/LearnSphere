
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Users,
  CalendarDays,
  Clock3,
  BookOpen,
  UserRound,
} from "lucide-react";

const demoBatches = [
  {
    id: "BAT001",
    name: "Full Stack - Morning Batch",
    course: "Full Stack Web Development",
    courseId: "CRS001",
    instructor: "Rahul Sharma",
    instructorId: "INS001",
    students: 32,
    capacity: 40,
    startDate: "2026-11-01",
    endDate: "2027-03-01",
    schedule: "Monday, Wednesday, Friday",
    scheduleDays: ["Monday", "Wednesday", "Friday"],
    time: "09:00 AM - 11:00 AM",
    startTime: "09:00",
    endTime: "11:00",
    status: "Active",
    description: "Morning batch for full stack web development.",
  },
  {
    id: "BAT002",
    name: "Java Evening Batch",
    course: "Java Programming",
    courseId: "CRS002",
    instructor: "Priya Singh",
    instructorId: "INS002",
    students: 25,
    capacity: 35,
    startDate: "2026-12-01",
    endDate: "2027-04-01",
    schedule: "Tuesday, Thursday, Saturday",
    scheduleDays: ["Tuesday", "Thursday", "Saturday"],
    time: "06:00 PM - 08:00 PM",
    startTime: "18:00",
    endTime: "20:00",
    status: "Active",
    description: "Evening batch for Java programming.",
  },
];

const weekDays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const emptyForm = {
  name: "",
  courseId: "",
  instructorId: "",
  capacity: "",
  startDate: "",
  endDate: "",
  scheduleDays: [],
  startTime: "",
  endTime: "",
  status: "Active",
  description: "",
};

export default function EditBatch() {
  const { batchId } = useParams();
  const navigate = useNavigate();

  const [courses, setCourses] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [batch, setBatch] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedBatches = JSON.parse(
      localStorage.getItem("instituteBatches") || "[]"
    );

    const allBatches = [
      ...savedBatches,
      ...demoBatches.filter(
        (demo) => !savedBatches.some((saved) => saved.id === demo.id)
      ),
    ];

    const currentBatch = allBatches.find(
      (item) => String(item.id) === String(batchId)
    );

    if (!currentBatch) {
      setError("Batch not found.");
      return;
    }

    setBatch(currentBatch);

    const savedCourses = JSON.parse(
      localStorage.getItem("instituteCourses") || "[]"
    );

    const savedInstructors = JSON.parse(
      localStorage.getItem("instituteInstructors") || "[]"
    );

    setCourses(savedCourses);
    setInstructors(savedInstructors);

    const days =
      currentBatch.scheduleDays ||
      (currentBatch.schedule
        ? currentBatch.schedule.split(",").map((day) => day.trim())
        : []);

    setForm({
      name: currentBatch.name || "",
      courseId: currentBatch.courseId || "",
      instructorId: currentBatch.instructorId || "",
      capacity: currentBatch.capacity ?? "",
      startDate: currentBatch.startDate || "",
      endDate: currentBatch.endDate || "",
      scheduleDays: days,
      startTime: currentBatch.startTime || "",
      endTime: currentBatch.endTime || "",
      status: currentBatch.status || "Active",
      description: currentBatch.description || "",
    });
  }, [batchId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleDay = (day) => {
    setForm((prev) => ({
      ...prev,
      scheduleDays: prev.scheduleDays.includes(day)
        ? prev.scheduleDays.filter((item) => item !== day)
        : [...prev.scheduleDays, day],
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) {
      setError("Please enter a batch name.");
      return;
    }

    if (!form.capacity || Number(form.capacity) < 1) {
      setError("Please enter a valid batch capacity.");
      return;
    }

    if (Number(form.capacity) < Number(batch.students || 0)) {
      setError("Capacity cannot be less than the current enrolled students.");
      return;
    }

    if (form.startDate && form.endDate && form.endDate < form.startDate) {
      setError("End date cannot be before start date.");
      return;
    }

    if (!form.scheduleDays.length) {
      setError("Please select at least one schedule day.");
      return;
    }

    if (
      form.startTime &&
      form.endTime &&
      form.endTime <= form.startTime
    ) {
      setError("End time must be later than start time.");
      return;
    }

    const selectedCourse = courses.find(
      (item) => String(item.id) === String(form.courseId)
    );

    const selectedInstructor = instructors.find(
      (item) => String(item.id) === String(form.instructorId)
    );

    const updatedBatch = {
      ...batch,
      name: form.name.trim(),
      course: selectedCourse?.title || selectedCourse?.name || batch.course,
      courseId: selectedCourse?.id || batch.courseId,
      instructor:
        selectedInstructor?.name || batch.instructor,
      instructorId: selectedInstructor?.id || batch.instructorId,
      capacity: Number(form.capacity),
      startDate: form.startDate,
      endDate: form.endDate,
      scheduleDays: form.scheduleDays,
      schedule: form.scheduleDays.join(", "),
      startTime: form.startTime,
      endTime: form.endTime,
      time:
        form.startTime && form.endTime
          ? `${form.startTime} - ${form.endTime}`
          : batch.time || "",
      status: form.status,
      description: form.description,
      updatedAt: new Date().toISOString(),
    };

    const savedBatches = JSON.parse(
      localStorage.getItem("instituteBatches") || "[]"
    );

    const exists = savedBatches.some(
      (item) => String(item.id) === String(batchId)
    );

    const updatedBatches = exists
      ? savedBatches.map((item) =>
          String(item.id) === String(batchId) ? updatedBatch : item
        )
      : [...savedBatches, updatedBatch];

    localStorage.setItem(
      "instituteBatches",
      JSON.stringify(updatedBatches)
    );

    navigate(`/institute/batches/${batchId}`);
  };

  if (error && !batch) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8">
        <p className="text-sm text-red-600">{error}</p>
        <Link
          to="/institute/batches"
          className="mt-4 inline-flex text-sm font-medium text-indigo-600"
        >
          Back to batches
        </Link>
      </div>
    );
  }

  if (!batch) return null;

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <Link
            to={`/institute/batches/${batchId}`}
            className="mb-3 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft size={16} />
            Back to batch details
          </Link>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Edit batch
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Update batch information, schedule and assignments.
          </p>
        </div>

        <span className="rounded-lg bg-slate-100 px-3 py-2 text-sm font-medium text-slate-600">
          {batch.id}
        </span>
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
              <BookOpen size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Basic information
              </h2>
              <p className="text-sm text-slate-500">
                Batch name and academic assignments.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Batch name *
              </label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                placeholder="Enter batch name"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Course
              </label>
              <select
                name="courseId"
                value={form.courseId}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
              >
                <option value="">
                  Keep current course ({batch.course || "Unassigned"})
                </option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title || course.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Instructor
              </label>
              <select
                name="instructorId"
                value={form.instructorId}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
              >
                <option value="">
                  Keep current instructor ({batch.instructor || "Unassigned"})
                </option>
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
            <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
              <CalendarDays size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Schedule and capacity
              </h2>
              <p className="text-sm text-slate-500">
                Manage batch dates and class timings.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Start date
              </label>
              <input
                type="date"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                End date
              </label>
              <input
                type="date"
                name="endDate"
                value={form.endDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Maximum students *
              </label>
              <input
                type="number"
                min={batch.students || 1}
                name="capacity"
                value={form.capacity}
                onChange={handleChange}
                required
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
              <p className="mt-1 text-xs text-slate-400">
                Currently enrolled: {batch.students || 0}
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Batch status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
              >
                <option>Active</option>
                <option>Upcoming</option>
                <option>Completed</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>

          <div className="mt-5">
            <label className="mb-3 block text-sm font-medium text-slate-700">
              Class days *
            </label>
            <div className="flex flex-wrap gap-2">
              {weekDays.map((day) => {
                const selected = form.scheduleDays.includes(day);

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    className={`rounded-lg border px-3 py-2 text-sm transition ${
                      selected
                        ? "border-indigo-600 bg-indigo-50 text-indigo-700"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {day.slice(0, 3)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                <Clock3 className="mr-1 inline" size={15} />
                Start time
              </label>
              <input
                type="time"
                name="startTime"
                value={form.startTime}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                End time
              </label>
              <input
                type="time"
                name="endTime"
                value={form.endTime}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center gap-3">
            <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
              <Users size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Additional details
              </h2>
              <p className="text-sm text-slate-500">
                Add an optional description for this batch.
              </p>
            </div>
          </div>

          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={4}
            className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
            placeholder="Enter batch description..."
          />
        </section>

        <div className="flex flex-wrap justify-end gap-3">
          <Link
            to={`/institute/batches/${batchId}`}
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
