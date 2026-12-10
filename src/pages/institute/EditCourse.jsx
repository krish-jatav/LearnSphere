
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  BookOpen,
  ImagePlus,
} from "lucide-react";

const demoCourses = [
  {
    id: "CRS001",
    title: "Full Stack Web Development",
    subtitle: "Learn modern full-stack development.",
    description: "Learn frontend and backend development through practical projects.",
    category: "Development",
    level: "Intermediate",
    duration: "6 Months",
    language: "English",
    instructor: "Rahul Sharma",
    instructorId: "",
    status: "Published",
    objectives: [
      "Understand HTML, CSS and JavaScript",
      "Build responsive React applications",
      "Develop REST APIs using Node.js",
    ],
  },
  {
    id: "CRS002",
    title: "JavaScript Fundamentals",
    subtitle: "Build a strong JavaScript foundation.",
    description: "Learn JavaScript from fundamentals to modern ES6 features.",
    category: "Programming",
    level: "Beginner",
    duration: "3 Months",
    language: "English",
    instructor: "Priya Singh",
    instructorId: "",
    status: "Published",
    objectives: [
      "Understand variables and data types",
      "Work with functions and arrays",
    ],
  },
];

const emptyForm = {
  title: "",
  subtitle: "",
  description: "",
  category: "",
  level: "Beginner",
  duration: "",
  language: "English",
  instructorId: "",
  instructor: "",
  status: "Draft",
  objectives: [""],
};

export default function EditCourse() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(emptyForm);
  const [instructors, setInstructors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const savedCourses = JSON.parse(
      localStorage.getItem("instituteCourses") || "[]"
    );

    const savedInstructors = JSON.parse(
      localStorage.getItem("instituteInstructors") || "[]"
    );

    setInstructors(savedInstructors);

    const allCourses = [...demoCourses];

    savedCourses.forEach((saved) => {
      const index = allCourses.findIndex((item) => item.id === saved.id);

      if (index >= 0) {
        allCourses[index] = saved;
      } else {
        allCourses.push(saved);
      }
    });

    const selectedCourse = allCourses.find(
      (item) => item.id === courseId
    );

    if (selectedCourse) {
      setForm({
        ...emptyForm,
        ...selectedCourse,
        objectives:
          selectedCourse.objectives?.length > 0
            ? selectedCourse.objectives
            : [""],
        instructorId: selectedCourse.instructorId || "",
      });
    } else {
      setError("Course not found.");
    }

    setLoading(false);
  }, [courseId]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "instructorId") {
      const selectedInstructor = instructors.find(
        (instructor) => instructor.id === value
      );

      setForm((prev) => ({
        ...prev,
        instructorId: value,
        instructor: selectedInstructor?.name || "",
      }));
      return;
    }

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleObjectiveChange = (index, value) => {
    const updated = [...form.objectives];
    updated[index] = value;

    setForm((prev) => ({
      ...prev,
      objectives: updated,
    }));
  };

  const addObjective = () => {
    setForm((prev) => ({
      ...prev,
      objectives: [...prev.objectives, ""],
    }));
  };

  const removeObjective = (index) => {
    setForm((prev) => ({
      ...prev,
      objectives: prev.objectives.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.title.trim()) {
      alert("Please enter a course title.");
      return;
    }

    const savedCourses = JSON.parse(
      localStorage.getItem("instituteCourses") || "[]"
    );

    const courseIndex = savedCourses.findIndex(
      (item) => item.id === courseId
    );

    const originalCourse = courseIndex >= 0
      ? savedCourses[courseIndex]
      : demoCourses.find((item) => item.id === courseId);

    if (!originalCourse) {
      alert("Course not found.");
      return;
    }

    const updatedCourse = {
      ...originalCourse,
      ...form,
      objectives: form.objectives.filter((item) => item.trim()),
      updatedAt: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    if (courseIndex >= 0) {
      savedCourses[courseIndex] = updatedCourse;
    } else {
      savedCourses.push(updatedCourse);
    }

    localStorage.setItem(
      "instituteCourses",
      JSON.stringify(savedCourses)
    );

    navigate(`/institute/courses/${courseId}`);
  };

  if (loading) {
    return <div className="p-8 text-sm text-slate-500">Loading course...</div>;
  }

  if (error) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <p className="font-medium text-slate-800">{error}</p>
        <Link
          to="/institute/courses"
          className="mt-4 inline-block text-sm font-medium text-blue-600"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <div>
        <Link
          to={`/institute/courses/${courseId}`}
          className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to Course Details
        </Link>

        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Edit Course
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Update course information and learning settings.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic information */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
              <BookOpen size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Basic Information
              </h2>
              <p className="text-xs text-slate-500">
                Course title and description
              </p>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Course Title *
              </label>
              <input
                required
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter course title"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Subtitle
              </label>
              <input
                name="subtitle"
                value={form.subtitle}
                onChange={handleChange}
                placeholder="Write a short course subtitle"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Description
              </label>
              <textarea
                rows="5"
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe what students will learn..."
                className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Category
              </label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="">Select category</option>
                <option>Development</option>
                <option>Programming</option>
                <option>Design</option>
                <option>Business</option>
                <option>Data Science</option>
                <option>Marketing</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Difficulty Level
              </label>
              <select
                name="level"
                value={form.level}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>
          </div>
        </section>

        {/* Course settings */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-900">Course Settings</h2>

          <div className="mt-5 grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Duration
              </label>
              <input
                name="duration"
                value={form.duration}
                onChange={handleChange}
                placeholder="e.g. 3 Months"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Language
              </label>
              <select
                name="language"
                value={form.language}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option>English</option>
                <option>Hindi</option>
                <option>English & Hindi</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Assign Instructor
              </label>
              <select
                name="instructorId"
                value={form.instructorId}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option value="">Keep current instructor</option>
                {instructors.map((instructor) => (
                  <option key={instructor.id} value={instructor.id}>
                    {instructor.name}
                  </option>
                ))}
              </select>
              {instructors.length === 0 && (
                <p className="mt-2 text-xs text-slate-400">
                  No saved instructors found. Add an instructor before reassigning.
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Publication Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option>Draft</option>
                <option>Published</option>
              </select>
            </div>
          </div>
        </section>

        {/* Objectives */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-slate-900">
                Learning Objectives
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Define what students should achieve.
              </p>
            </div>

            <button
              type="button"
              onClick={addObjective}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Plus size={16} />
              Add Objective
            </button>
          </div>

          <div className="space-y-3">
            {form.objectives.map((objective, index) => (
              <div key={index} className="flex items-center gap-3">
                <span className="text-sm text-slate-400">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <input
                  value={objective}
                  onChange={(e) =>
                    handleObjectiveChange(index, e.target.value)
                  }
                  placeholder="Enter a learning objective"
                  className="min-w-0 flex-1 rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                />

                <button
                  type="button"
                  disabled={form.objectives.length === 1}
                  onClick={() => removeObjective(index)}
                  className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Footer actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            to={`/institute/courses/${courseId}`}
            className="rounded-lg border border-slate-200 bg-white px-5 py-3 text-center text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-medium text-white hover:bg-slate-800"
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
