
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Video,
  FileText,
  File,
  Link2,
  Clock3,
  Save,
  Eye,
  UploadCloud,
  CheckCircle2,
} from "lucide-react";

export default function LessonEditor() {
  const [lesson, setLesson] = useState({
    title: "",
    description: "",
    type: "Video",
    videoUrl: "",
    content: "",
    duration: "",
    freePreview: false,
  });

  const [resource, setResource] = useState(null);

  const updateField = (e) => {
    const { name, value, type, checked } = e.target;

    setLesson((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = () => {
    if (!lesson.title.trim()) {
      alert("Please enter a lesson title.");
      return;
    }

    if (lesson.type === "Video" && !lesson.videoUrl.trim()) {
      alert("Please enter the video URL.");
      return;
    }

    if (lesson.type === "Article" && !lesson.content.trim()) {
      alert("Please enter the lesson content.");
      return;
    }

    console.log("Lesson data:", {
      ...lesson,
      resource: resource?.name || null,
    });

    alert("Lesson saved locally for this demo.");
  };

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-10">
      <div>
        <Link
          to="/instructor/courses/1/builder"
          className="mb-5 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to course builder
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-medium text-indigo-600">
              COURSE CONTENT
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Lesson editor
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Create learning content for your students.
            </p>
          </div>

          <button
            onClick={handleSave}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
          >
            <Save size={16} />
            Save lesson
          </button>
        </div>
      </div>

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="font-semibold text-slate-900">
              Lesson information
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Add the basic information about this lesson.
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Lesson title *
                </label>
                <input
                  name="title"
                  value={lesson.title}
                  onChange={updateField}
                  placeholder="e.g. Introduction to React Components"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Lesson description
                </label>
                <textarea
                  name="description"
                  rows={3}
                  value={lesson.description}
                  onChange={updateField}
                  placeholder="Briefly explain what students will learn in this lesson..."
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
            <h2 className="font-semibold text-slate-900">
              Learning content
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Select the format for your lesson.
            </p>

            <div className="mt-5 grid grid-cols-3 gap-3">
              {[
                { name: "Video", icon: Video },
                { name: "Article", icon: FileText },
                { name: "Document", icon: File },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <button
                    type="button"
                    key={item.name}
                    onClick={() =>
                      setLesson((prev) => ({ ...prev, type: item.name }))
                    }
                    className={`flex flex-col items-center gap-2 rounded-lg border p-4 text-sm font-medium transition ${
                      lesson.type === item.name
                        ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                        : "border-slate-200 text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <Icon size={21} />
                    {item.name}
                  </button>
                );
              })}
            </div>

            {lesson.type === "Video" && (
              <div className="mt-6">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Video URL *
                </label>
                <div className="relative">
                  <Link2
                    size={17}
                    className="absolute left-3 top-3.5 text-slate-400"
                  />
                  <input
                    name="videoUrl"
                    value={lesson.videoUrl}
                    onChange={updateField}
                    placeholder="https://www.youtube.com/watch?v=..."
                    className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
                  />
                </div>
                <p className="mt-2 text-xs text-slate-400">
                  Add a supported video link. Video hosting and playback will be integrated later.
                </p>
              </div>
            )}

            {lesson.type === "Article" && (
              <div className="mt-6">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Article content *
                </label>
                <textarea
                  name="content"
                  rows={12}
                  value={lesson.content}
                  onChange={updateField}
                  placeholder="Write your lesson content here..."
                  className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm leading-7 outline-none focus:border-indigo-500"
                />
                <p className="mt-2 text-xs text-slate-400">
                  Rich text editing can be added in a later step.
                </p>
              </div>
            )}

            {lesson.type === "Document" && (
              <div className="mt-6">
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Upload learning document
                </label>
                <label className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50 p-5 text-center hover:border-indigo-300">
                  <UploadCloud size={28} className="mb-3 text-indigo-600" />
                  <p className="text-sm font-medium text-slate-800">
                    {resource ? resource.name : "Choose a document"}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    PDF, DOC or PPT files
                  </p>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.ppt,.pptx"
                    onChange={(e) => setResource(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
              </div>
            )}
          </section>
        </div>

        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">Lesson settings</h2>

            <div className="mt-5">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Duration
              </label>
              <div className="relative">
                <Clock3
                  size={17}
                  className="absolute left-3 top-3.5 text-slate-400"
                />
                <input
                  name="duration"
                  value={lesson.duration}
                  onChange={updateField}
                  placeholder="e.g. 15 minutes"
                  className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-indigo-500"
                />
              </div>
            </div>

            <label className="mt-5 flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                name="freePreview"
                checked={lesson.freePreview}
                onChange={updateField}
                className="mt-1 accent-indigo-600"
              />
              <span>
                <span className="block text-sm font-medium text-slate-800">
                  Free lesson preview
                </span>
                <span className="mt-1 block text-xs leading-5 text-slate-500">
                  Allow learners to view this lesson before enrollment.
                </span>
              </span>
            </label>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <div className="flex items-center gap-2">
              <Eye size={18} className="text-slate-500" />
              <h2 className="font-semibold text-slate-900">
                Lesson summary
              </h2>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs text-slate-400">Lesson title</p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {lesson.title || "Untitled lesson"}
                </p>
              </div>

              <div className="flex justify-between border-t border-slate-100 pt-4">
                <span className="text-sm text-slate-500">Content type</span>
                <span className="text-sm font-medium text-slate-800">
                  {lesson.type}
                </span>
              </div>

              <div className="flex justify-between border-t border-slate-100 pt-4">
                <span className="text-sm text-slate-500">Duration</span>
                <span className="text-sm font-medium text-slate-800">
                  {lesson.duration || "Not set"}
                </span>
              </div>

              <div className="flex justify-between border-t border-slate-100 pt-4">
                <span className="text-sm text-slate-500">Free preview</span>
                <span className="text-sm font-medium text-slate-800">
                  {lesson.freePreview ? "Enabled" : "Disabled"}
                </span>
              </div>
            </div>
          </section>

          <button
            type="button"
            onClick={handleSave}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-slate-700"
          >
            <CheckCircle2 size={17} />
            Save lesson
          </button>
        </div>
      </div>

      <p className="text-xs text-slate-400">
        Demo only: lesson information is held in component state and is not yet stored in MongoDB.
      </p>
    </div>
  );
}
