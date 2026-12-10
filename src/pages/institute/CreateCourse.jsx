
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  ImagePlus,
  Plus,
  Trash2,
  Save,
  X,
} from "lucide-react";

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

const initialForm = {
  title: "",
  subtitle: "",
  description: "",
  category: "",
  level: "Beginner",
  duration: "",
  language: "English",
  instructor: "",
  status: "Draft",
  objectives: [""],
};

export default function CreateCourse() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialForm);
  const [instructors] = useState(() =>
    JSON.parse(localStorage.getItem("instituteInstructors") || "[]")
  );
  const [thumbnail, setThumbnail] = useState(null);
  const [thumbnailPreview, setThumbnailPreview] = useState("");
  const [errors, setErrors] = useState({});

  const updateField = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const updateObjective = (index, value) => {
    setFormData((previous) => ({
      ...previous,
      objectives: previous.objectives.map((item, i) =>
        i === index ? value : item
      ),
    }));
  };

  const addObjective = () => {
    setFormData((previous) => ({
      ...previous,
      objectives: [...previous.objectives, ""],
    }));
  };

  const removeObjective = (index) => {
    setFormData((previous) => ({
      ...previous,
      objectives: previous.objectives.filter((_, i) => i !== index),
    }));
  };

  const handleThumbnail = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image size must be less than 2 MB.");
      return;
    }

    if (thumbnailPreview) URL.revokeObjectURL(thumbnailPreview);

    setThumbnail(file);
    setThumbnailPreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.title.trim()) {
      nextErrors.title = "Course title is required";
    }

    if (!formData.description.trim()) {
      nextErrors.description = "Course description is required";
    }

    if (!formData.category) {
      nextErrors.category = "Select a category";
    }

    if (!formData.duration.trim()) {
      nextErrors.duration = "Course duration is required";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const savedCourses = JSON.parse(
      localStorage.getItem("instituteCourses") || "[]"
    );

    const instructor = instructors.find(
      (item) => item.id === formData.instructor
    );

    const newCourse = {
      id: `CRS${Date.now()}`,
      title: formData.title.trim(),
      subtitle: formData.subtitle.trim(),
      description: formData.description.trim(),
      category: formData.category,
      level: formData.level,
      duration: formData.duration.trim(),
      language: formData.language,
      instructor: instructor?.name || "Unassigned",
      instructorId: instructor?.id || "",
      students: 0,
      batches: 0,
      lessons: 0,
      objectives: formData.objectives.filter((item) => item.trim()),
      thumbnailName: thumbnail?.name || "",
      status: formData.status,
      updatedAt: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "instituteCourses",
      JSON.stringify([...savedCourses, newCourse])
    );

    alert("Course created successfully!");
    navigate("/institute/courses");
  };

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-10">
      {/* Header */}
      <div>
        <Link
          to="/institute/courses"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to courses
        </Link>

        <p className="mb-2 text-sm font-medium text-indigo-600">
          Institute Management
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Create course
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Add a new learning program to your institute.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic details */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:px-7">
            <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
              <BookOpen size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Basic course information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Provide the main details of your course.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Course title <span className="text-rose-500">*</span>
              </label>
              <input
                name="title"
                value={formData.title}
                onChange={updateField}
                placeholder="e.g. Full Stack Web Development"
                className={inputClass}
              />
              {errors.title && (
                <p className="mt-1 text-xs text-rose-500">{errors.title}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Short description
              </label>
              <input
                name="subtitle"
                value={formData.subtitle}
                onChange={updateField}
                placeholder="Write a short introduction"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Course description <span className="text-rose-500">*</span>
              </label>
              <textarea
                name="description"
                rows={5}
                value={formData.description}
                onChange={updateField}
                placeholder="Describe what students will learn in this course..."
                className={`${inputClass} resize-y`}
              />
              {errors.description && (
                <p className="mt-1 text-xs text-rose-500">
                  {errors.description}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Category <span className="text-rose-500">*</span>
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={updateField}
                className={inputClass}
              >
                <option value="">Select category</option>
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Database">Database</option>
                <option value="Business">Business</option>
                <option value="Data Science">Data Science</option>
                <option value="Cloud Computing">Cloud Computing</option>
                <option value="Other">Other</option>
              </select>
              {errors.category && (
                <p className="mt-1 text-xs text-rose-500">{errors.category}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Course level
              </label>
              <select
                name="level"
                value={formData.level}
                onChange={updateField}
                className={inputClass}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
                <option>All Levels</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Duration <span className="text-rose-500">*</span>
              </label>
              <input
                name="duration"
                value={formData.duration}
                onChange={updateField}
                placeholder="e.g. 12 weeks or 6 months"
                className={inputClass}
              />
              {errors.duration && (
                <p className="mt-1 text-xs text-rose-500">{errors.duration}</p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Language
              </label>
              <select
                name="language"
                value={formData.language}
                onChange={updateField}
                className={inputClass}
              >
                <option>English</option>
                <option>Hindi</option>
                <option>English and Hindi</option>
              </select>
            </div>
          </div>
        </section>

        {/* Thumbnail */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
              <ImagePlus size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Course thumbnail
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Add a visual cover for the course. Optional.
              </p>
            </div>
          </div>

          <label className="mt-5 flex min-h-48 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 text-center transition hover:border-indigo-300 hover:bg-indigo-50/40">
            {thumbnailPreview ? (
              <img
                src={thumbnailPreview}
                alt="Course thumbnail preview"
                className="h-48 w-full object-cover"
              />
            ) : (
              <>
                <ImagePlus size={28} className="text-slate-400" />
                <p className="mt-3 text-sm font-medium text-slate-700">
                  Click to upload thumbnail
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  PNG, JPG or WEBP · Maximum 2 MB
                </p>
              </>
            )}
            <input
              type="file"
              accept="image/*"
              onChange={handleThumbnail}
              className="hidden"
            />
          </label>

          {thumbnail && (
            <p className="mt-2 text-xs text-slate-500">
              Selected: {thumbnail.name}
            </p>
          )}
        </section>

        {/* Learning objectives */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
                <GraduationCap size={20} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Learning objectives
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  What will students learn from this course?
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={addObjective}
              className="inline-flex items-center gap-2 text-sm font-medium text-indigo-600 hover:text-indigo-700"
            >
              <Plus size={16} />
              Add objective
            </button>
          </div>

          <div className="mt-5 space-y-3">
            {formData.objectives.map((objective, index) => (
              <div key={index} className="flex items-center gap-2">
                <input
                  value={objective}
                  onChange={(e) => updateObjective(index, e.target.value)}
                  placeholder={`Learning objective ${index + 1}`}
                  className={inputClass}
                />

                <button
                  type="button"
                  onClick={() => removeObjective(index)}
                  disabled={formData.objectives.length === 1}
                  className="rounded-lg p-2.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-30"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Instructor assignment */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
              <GraduationCap size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Instructor assignment
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Select the instructor responsible for this course.
              </p>
            </div>
          </div>

          <div className="mt-5 max-w-xl">
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Assigned instructor
            </label>
            <select
              name="instructor"
              value={formData.instructor}
              onChange={updateField}
              className={inputClass}
            >
              <option value="">Unassigned</option>
              {instructors.map((instructor) => (
                <option key={instructor.id} value={instructor.id}>
                  {instructor.name} — {instructor.specialization}
                </option>
              ))}
            </select>

            {instructors.length === 0 && (
              <p className="mt-2 text-xs text-amber-600">
                No saved instructors found. You can assign one later.
              </p>
            )}
          </div>
        </section>

        {/* Publishing */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 className="font-semibold text-slate-900">Publishing settings</h2>
          <p className="mt-1 text-sm text-slate-500">
            Choose the initial status of this course.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {[
              {
                value: "Draft",
                title: "Save as draft",
                description: "Keep the course unpublished while preparing it.",
              },
              {
                value: "Published",
                title: "Publish course",
                description: "Make the course available in the institute workspace.",
              },
            ].map((option) => (
              <label
                key={option.value}
                className={`cursor-pointer rounded-xl border p-4 transition ${
                  formData.status === option.value
                    ? "border-indigo-300 bg-indigo-50/60"
                    : "border-slate-200 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="status"
                    value={option.value}
                    checked={formData.status === option.value}
                    onChange={updateField}
                    className="accent-indigo-600"
                  />
                  <span className="text-sm font-semibold text-slate-800">
                    {option.title}
                  </span>
                </div>
                <p className="mt-2 pl-6 text-xs leading-5 text-slate-500">
                  {option.description}
                </p>
              </label>
            ))}
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            to="/institute/courses"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            <X size={16} />
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Save size={16} />
            Create course
          </button>
        </div>
      </form>
    </div>
  );
}
