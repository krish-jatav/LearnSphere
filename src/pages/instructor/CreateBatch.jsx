
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Users,
  BookOpen,
  Save,
  Layers,
} from "lucide-react";

const initialForm = {
  name: "",
  course: "",
  capacity: 30,
  startDate: "",
  endDate: "",
  schedule: [],
  startTime: "10:00",
  endTime: "11:30",
  status: "Draft",
  instructor: "You",
};

const weekDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export default function CreateBatch() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialForm);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleDay = (day) => {
    setFormData((prev) => ({
      ...prev,
      schedule: prev.schedule.includes(day)
        ? prev.schedule.filter((item) => item !== day)
        : [...prev.schedule, day],
    }));
  };

  const handleSubmit = (e, status) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.course || !formData.startDate || !formData.endDate) {
      alert("Please fill in all required fields.");
      return;
    }

    if (new Date(formData.endDate) < new Date(formData.startDate)) {
      alert("End date cannot be earlier than start date.");
      return;
    }

    if (Number(formData.capacity) < 1) {
      alert("Batch capacity must be at least 1.");
      return;
    }

    if (formData.schedule.length === 0) {
      alert("Please select at least one class day.");
      return;
    }

    const batch = {
      ...formData,
      id: `BATCH${Date.now()}`,
      students: 0,
      capacity: Number(formData.capacity),
      startDate: formData.startDate,
      endDate: formData.endDate,
      status,
      createdAt: new Date().toISOString(),
    };

    const existingBatches = JSON.parse(
      localStorage.getItem("instructorBatches") || "[]"
    );

    localStorage.setItem(
      "instructorBatches",
      JSON.stringify([...existingBatches, batch])
    );

    alert("Batch created successfully!");
    navigate("/instructor/batches");
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7 pb-10">
      {/* Header */}
      <div>
        <Link
          to="/instructor/batches"
          className="mb-5 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to batches
        </Link>

        <p className="mb-2 text-sm font-medium text-indigo-600">
          BATCH MANAGEMENT
        </p>

        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Create new batch
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Set up a learning group and configure its schedule.
        </p>
      </div>

      <form className="space-y-6" onSubmit={(e) => handleSubmit(e, "Active")}>
        {/* Basic information */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Layers size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Basic information</h2>
              <p className="mt-1 text-xs text-slate-500">
                Add the batch name and course details.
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
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Full Stack Weekend Batch"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Select course *
              </label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                required
              >
                <option value="">Choose a course</option>
                <option value="Full Stack Web Development">Full Stack Web Development</option>
                <option value="JavaScript Fundamentals">JavaScript Fundamentals</option>
                <option value="React for Beginners">React for Beginners</option>
                <option value="Advanced Node.js">Advanced Node.js</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Student capacity *
              </label>
              <input
                type="number"
                name="capacity"
                min="1"
                value={formData.capacity}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                required
              />
            </div>
          </div>
        </section>

        {/* Duration */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <CalendarDays size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Batch duration</h2>
              <p className="mt-1 text-xs text-slate-500">
                Define when the batch starts and finishes.
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Start date *
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                End date *
              </label>
              <input
                type="date"
                name="endDate"
                value={formData.endDate}
                min={formData.startDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                required
              />
            </div>
          </div>
        </section>

        {/* Schedule */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Clock3 size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">Class schedule</h2>
              <p className="mt-1 text-xs text-slate-500">
                Choose the days and timing for your classes.
              </p>
            </div>
          </div>

          <div>
            <label className="mb-3 block text-sm font-medium text-slate-700">
              Class days *
            </label>

            <div className="flex flex-wrap gap-2">
              {weekDays.map((day) => {
                const selected = formData.schedule.includes(day);

                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(day)}
                    className={`rounded-lg border px-3 py-2 text-sm transition ${
                      selected
                        ? "border-indigo-600 bg-indigo-50 font-medium text-indigo-700"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    {day.slice(0, 3)}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Start time
              </label>
              <input
                type="time"
                name="startTime"
                value={formData.startTime}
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
                value={formData.endTime}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <button
            type="button"
            onClick={(e) => handleSubmit(e, "Draft")}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Save size={16} />
            Save as draft
          </button>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-700"
          >
            <Plus size={17} />
            Create batch
          </button>
        </div>
      </form>
    </div>
  );
}
