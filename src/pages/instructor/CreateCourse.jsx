
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  ImagePlus,
  Save,
  Eye,
  Clock3,
  GraduationCap,
  CheckCircle2,
} from "lucide-react";

export default function CreateCourse() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    description: "",
    category: "Development",
    level: "Beginner",
    language: "English",
    duration: "",
    status: "Draft",
  });

  const [thumbnail, setThumbnail] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleThumbnail = (e) => {
    const file = e.target.files?.[0];
    if (file) setThumbnail(file);
  };

const handleSubmit = (e, status) => {
  e.preventDefault();

  if (!formData.title.trim()) {
    alert("Please enter a course title.");
    return;
  }

  if (!formData.description.trim()) {
    alert("Please enter a course description.");
    return;
  }

  const newCourse = {
    id: Date.now().toString(),
    ...formData,
    status,
    createdAt: new Date().toISOString(),
  };

  const existingCourses = JSON.parse(
    localStorage.getItem("instructorCourses") || "[]"
  );

  localStorage.setItem(
    "instructorCourses",
    JSON.stringify([...existingCourses, newCourse])
  );

  navigate(`/instructor/courses/${newCourse.id}/builder`);
};

  return (
    <div className="mx-auto max-w-8xl space-y-7 pb-10">
      {/* Header */}
      <div>
        <Link
          to="/instructor/courses"
          className="mb-5 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to courses
        </Link>

        <div>
          <p className="mb-2 text-sm font-medium text-indigo-600">
            COURSE MANAGEMENT
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Create a new course
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Set up your course details and prepare your learning content.
          </p>
        </div>
      </div>

      <form className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
        {/* Main form */}
        <div className="space-y-6 lg:col-span-2">
          {/* Basic information */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
            <div className="mb-6">
              <h2 className="text-base font-semibold text-slate-900">
                Basic information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Introduce your course to your learners.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Course title <span className="text-red-500">*</span>
                </label>
                <input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g. Complete Full Stack Web Development"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-50"
                />
                <p className="mt-2 text-xs text-slate-400">
                  Choose a clear title that explains what learners will learn.
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Short description
                </label>
                <input
                  name="subtitle"
                  value={formData.subtitle}
                  onChange={handleChange}
                  placeholder="A short introduction to your course"
                  maxLength={150}
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-50"
                />
                <p className="mt-1 text-right text-xs text-slate-400">
                  {formData.subtitle.length}/150
                </p>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Course description <span className="text-red-500">*</span>
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Explain what this course covers, who it is for, and what learners can expect..."
                  className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-50"
                />
              </div>
            </div>
          </section>

          {/* Course details */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
            <div className="mb-6">
              <h2 className="text-base font-semibold text-slate-900">
                Course details
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Help learners understand the course structure.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Category
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                >
                  <option>Development</option>
                  <option>Programming</option>
                  <option>Data Analytics</option>
                  <option>Design</option>
                  <option>Business</option>
                  <option>Marketing</option>
                  <option>Personal Development</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Difficulty level
                </label>
                <select
                  name="level"
                  value={formData.level}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                  <option>All Levels</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Language
                </label>
                <select
                  name="language"
                  value={formData.language}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500"
                >
                  <option>English</option>
                  <option>Hindi</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Estimated duration
                </label>
                <div className="relative">
                  <Clock3
                    size={17}
                    className="absolute left-3 top-3.5 text-slate-400"
                  />
                  <input
                    name="duration"
                    value={formData.duration}
                    onChange={handleChange}
                    placeholder="e.g. 12 hours"
                    className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Thumbnail */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
            <div className="mb-5">
              <h2 className="text-base font-semibold text-slate-900">
                Course thumbnail
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Upload an image to represent your course.
              </p>
            </div>

            <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 px-5 py-8 text-center transition hover:border-indigo-300 hover:bg-indigo-50/40">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-white text-indigo-600 shadow-sm">
                <ImagePlus size={23} />
              </div>

              <p className="text-sm font-medium text-slate-800">
                {thumbnail ? thumbnail.name : "Click to upload an image"}
              </p>
              <p className="mt-2 text-xs text-slate-400">
                PNG, JPG or WEBP · Recommended 1280 × 720
              </p>

              <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleThumbnail}
                className="hidden"
              />
            </label>
          </section>
        </div>

        {/* Right sidebar */}
        <div className="space-y-6">
          {/* Preview */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="border-b border-slate-100 p-5">
              <div className="flex items-center gap-2">
                <Eye size={18} className="text-slate-500" />
                <h2 className="text-sm font-semibold text-slate-900">
                  Course preview
                </h2>
              </div>
            </div>

            <div className="p-5">
              <div className="flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-slate-100">
                {thumbnail ? (
                  <div className="flex h-full w-full items-center justify-center p-4 text-center text-sm text-slate-500">
                    {thumbnail.name}
                  </div>
                ) : (
                  <div className="text-center text-slate-400">
                    <BookOpen size={32} className="mx-auto mb-2" />
                    <span className="text-xs">Course image preview</span>
                  </div>
                )}
              </div>

              <div className="mt-4">
                <span className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-600">
                  {formData.category}
                </span>

                <h3 className="mt-3 text-base font-semibold text-slate-900">
                  {formData.title || "Your course title"}
                </h3>

                <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-500">
                  {formData.subtitle ||
                    "Your short course description will appear here."}
                </p>

                <div className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <GraduationCap size={16} />
                  {formData.level}
                  <span className="text-slate-300">•</span>
                  {formData.language}
                </div>
              </div>
            </div>
          </section>

          {/* Publishing */}
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="text-sm font-semibold text-slate-900">
              Publishing settings
            </h2>

            <div className="mt-4 space-y-3">
              <label
                className={`flex cursor-pointer gap-3 rounded-lg border p-3 ${
                  formData.status === "Draft"
                    ? "border-indigo-300 bg-indigo-50/50"
                    : "border-slate-200"
                }`}
              >
                <input
                  type="radio"
                  name="status"
                  value="Draft"
                  checked={formData.status === "Draft"}
                  onChange={handleChange}
                  className="mt-1 accent-indigo-600"
                />
                <div>
                  <p className="text-sm font-medium text-slate-800">Save as draft</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Keep the course private while you prepare it.
                  </p>
                </div>
              </label>

              <label
                className={`flex cursor-pointer gap-3 rounded-lg border p-3 ${
                  formData.status === "Published"
                    ? "border-indigo-300 bg-indigo-50/50"
                    : "border-slate-200"
                }`}
              >
                <input
                  type="radio"
                  name="status"
                  value="Published"
                  checked={formData.status === "Published"}
                  onChange={handleChange}
                  className="mt-1 accent-indigo-600"
                />
                <div>
                  <p className="text-sm font-medium text-slate-800">Publish course</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Make the course available to assigned learners.
                  </p>
                </div>
              </label>
            </div>
          </section>

          {/* Actions */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={(e) => handleSubmit(e, "Draft")}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Save size={17} />
              Save as draft
            </button>

            <button
              type="button"
              onClick={(e) => handleSubmit(e, "Published")}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-700"
            >
              <CheckCircle2 size={17} />
              Create course
            </button>

            <p className="text-center text-xs leading-5 text-slate-400">
              You can add sections, lessons and learning materials after creating the course.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
