
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  Layers3,
  CalendarDays,
  Clock3,
  Users,
  Save,
  X,
} from "lucide-react";

const initialForm = {
  name: "",
  courseId: "",
  instructorId: "",
  capacity: "30",
  startDate: "",
  endDate: "",
  schedule: [],
  startTime: "09:00",
  endTime: "11:00",
  status: "Upcoming",
  description: "",
};

const weekdays = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function CreateBatch() {
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [courses, setCourses] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const savedCourses = JSON.parse(
      localStorage.getItem("instituteCourses") || "[]"
    );

    const savedInstructors = JSON.parse(
      localStorage.getItem("instituteInstructors") || "[]"
    );

    setCourses(savedCourses);
    setInstructors(savedInstructors);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const toggleDay = (day) => {
    setForm((prev) => ({
      ...prev,
      schedule: prev.schedule.includes(day)
        ? prev.schedule.filter((item) => item !== day)
        : [...prev.schedule, day],
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Batch name is required.";
    if (!form.courseId) newErrors.courseId = "Please select a course.";
    if (!form.instructorId)
      newErrors.instructorId = "Please select an instructor.";

    if (!form.capacity || Number(form.capacity) < 1) {
      newErrors.capacity = "Enter a valid student capacity.";
    }

    if (!form.startDate) newErrors.startDate = "Start date is required.";
    if (!form.endDate) newErrors.endDate = "End date is required.";

    if (
      form.startDate &&
      form.endDate &&
      form.endDate <= form.startDate
    ) {
      newErrors.endDate = "End date must be after the start date.";
    }

    if (form.schedule.length === 0) {
      newErrors.schedule = "Select at least one class day.";
    }

    if (form.startTime >= form.endTime) {
      newErrors.endTime = "End time must be after start time.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const selectedCourse = courses.find(
      (course) => course.id === form.courseId
    );

    const selectedInstructor = instructors.find(
      (instructor) => instructor.id === form.instructorId
    );

    if (!selectedCourse || !selectedInstructor) {
      alert("Selected course or instructor could not be found.");
      return;
    }

    const savedBatches = JSON.parse(
      localStorage.getItem("instituteBatches") || "[]"
    );

    const newBatch = {
      id: `BAT${Date.now()}`,
      name: form.name.trim(),
      course: selectedCourse.title,
      courseId: selectedCourse.id,
      instructor: selectedInstructor.name,
      instructorId: selectedInstructor.id,
      students: 0,
      capacity: Number(form.capacity),
      startDate: form.startDate,
      endDate: form.endDate,
      schedule: form.schedule.join(", "),
      scheduleDays: form.schedule,
      startTime: new Date(`2000-01-01T${form.startTime}`).toLocaleTimeString(
        "en-IN",
        { hour: "2-digit", minute: "2-digit" }
      ),
      endTime: new Date(`2000-01-01T${form.endTime}`).toLocaleTimeString(
        "en-IN",
        { hour: "2-digit", minute: "2-digit" }
      ),
      time: `${new Date(`2000-01-01T${form.startTime}`).toLocaleTimeString(
        "en-IN",
        { hour: "2-digit", minute: "2-digit" }
      )} - ${new Date(`2000-01-01T${form.endTime}`).toLocaleTimeString(
        "en-IN",
        { hour: "2-digit", minute: "2-digit" }
      )}`,
      status: form.status,
      description: form.description.trim(),
      createdAt: new Date().toISOString(),
    };

    savedBatches.push(newBatch);

    localStorage.setItem(
      "instituteBatches",
      JSON.stringify(savedBatches)
    );

    navigate("/institute/batches");
  };

  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500";

  const labelClass =
    "mb-2 block text-sm font-medium text-slate-700";

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      {/* Header */}
      <div>
        <Link
          to="/institute/batches"
          className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to Batches
        </Link>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Create New Batch
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Configure a new learning batch for your institute.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic information */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
              <Layers3 size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Batch Information
              </h2>
              <p className="text-xs text-slate-500">
                Add the basic details of this batch.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className={labelClass}>Batch Name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Full Stack - Morning Batch"
                className={inputClass}
              />
              {errors.name && (
                <p className="mt-1 text-xs text-red-500">{errors.name}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Select Course *</label>
              <select
                name="courseId"
                value={form.courseId}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Choose a course</option>
                {courses.map((course) => (
                  <option key={course.id} value={course.id}>
                    {course.title}
                  </option>
                ))}
              </select>
              {errors.courseId && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.courseId}
                </p>
              )}
              {courses.length === 0 && (
                <p className="mt-1 text-xs text-amber-600">
                  No saved courses found. Create a course first.
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Assign Instructor *</label>
              <select
                name="instructorId"
                value={form.instructorId}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Choose an instructor</option>
                {instructors.map((instructor) => (
                  <option key={instructor.id} value={instructor.id}>
                    {instructor.name}
                  </option>
                ))}
              </select>
              {errors.instructorId && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.instructorId}
                </p>
              )}
              {instructors.length === 0 && (
                <p className="mt-1 text-xs text-amber-600">
                  No saved instructors found. Add an instructor first.
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Student Capacity *</label>
              <input
                type="number"
                min="1"
                name="capacity"
                value={form.capacity}
                onChange={handleChange}
                className={inputClass}
              />
              {errors.capacity && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.capacity}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>Batch Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Upcoming</option>
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>
        </section>

        {/* Duration */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-violet-50 p-2.5 text-violet-600">
              <CalendarDays size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Batch Duration
              </h2>
              <p className="text-xs text-slate-500">
                Set the batch start and end dates.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Start Date *</label>
              <input
                type="date"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                className={inputClass}
              />
              {errors.startDate && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.startDate}
                </p>
              )}
            </div>

            <div>
              <label className={labelClass}>End Date *</label>
              <input
                type="date"
                name="endDate"
                min={form.startDate || undefined}
                value={form.endDate}
                onChange={handleChange}
                className={inputClass}
              />
              {errors.endDate && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.endDate}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Schedule */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-600">
              <Clock3 size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Class Schedule
              </h2>
              <p className="text-xs text-slate-500">
                Choose the days and timing for classes.
              </p>
            </div>
          </div>

          <label className={labelClass}>Class Days *</label>
          <div className="flex flex-wrap gap-2">
            {weekdays.map((day) => {
              const selected = form.schedule.includes(day);

              return (
                <button
                  type="button"
                  key={day}
                  onClick={() => toggleDay(day)}
                  className={`rounded-lg border px-3 py-2 text-sm transition ${
                    selected
                      ? "border-slate-900 bg-slate-900 text-white"
                      : "border-slate-200 text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {day.slice(0, 3)}
                </button>
              );
            })}
          </div>

          {errors.schedule && (
            <p className="mt-2 text-xs text-red-500">{errors.schedule}</p>
          )}

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <label className={labelClass}>Class Start Time</label>
              <input
                type="time"
                name="startTime"
                value={form.startTime}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Class End Time</label>
              <input
                type="time"
                name="endTime"
                value={form.endTime}
                onChange={handleChange}
                className={inputClass}
              />
              {errors.endTime && (
                <p className="mt-1 text-xs text-red-500">
                  {errors.endTime}
                </p>
              )}
            </div>
          </div>
        </section>

        {/* Description */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center gap-3">
            <Users size={19} className="text-slate-500" />
            <h2 className="font-semibold text-slate-900">
              Additional Information
            </h2>
          </div>

          <label className={labelClass}>Batch Description</label>
          <textarea
            rows="4"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Add any additional information about this batch..."
            className={inputClass}
          />
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            to="/institute/batches"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <X size={16} />
            Cancel
          </Link>

          <button
            type="submit"
            disabled={!courses.length || !instructors.length}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Save size={16} />
            Create Batch
          </button>
        </div>
      </form>
    </div>
  );
}
