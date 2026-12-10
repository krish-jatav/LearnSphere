
import { useState } from "react";
import {
  ArrowLeft,
  Plus,
  ChevronDown,
  ChevronRight,
  GripVertical,
  Video,
  FileText,
  File,
  MoreHorizontal,
  Clock3,
  Trash2,
  Pencil,
  BookOpen,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

const initialSections = [
  {
    id: 1,
    title: "Getting Started",
    lessons: [
      { id: 1, title: "Course Introduction", type: "Video", duration: "08:30" },
      { id: 2, title: "What You Will Learn", type: "Article", duration: "05 min" },
    ],
  },
  {
    id: 2,
    title: "Fundamentals",
    lessons: [
      { id: 3, title: "Understanding the Basics", type: "Video", duration: "12:45" },
      { id: 4, title: "Practice Resources", type: "Document", duration: "PDF" },
    ],
  },
];

export default function CourseBuilder() {
  const [sections, setSections] = useState(initialSections);
  const [expanded, setExpanded] = useState([1, 2]);

  const [sectionTitle, setSectionTitle] = useState("");
  const [lessonTitle, setLessonTitle] = useState("");
  const [activeSection, setActiveSection] = useState(null);
  const [lessonType, setLessonType] = useState("Video");

  const lessonCount = sections.reduce(
    (total, section) => total + section.lessons.length,
    0
  );

  const toggleSection = (id) => {
    setExpanded((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const addSection = () => {
    if (!sectionTitle.trim()) return;

    setSections((current) => [
      ...current,
      {
        id: Date.now(),
        title: sectionTitle.trim(),
        lessons: [],
      },
    ]);

    setSectionTitle("");
  };
  const { courseId } = useParams();

const courses = JSON.parse(
  localStorage.getItem("instructorCourses") || "[]"
);

const course = courses.find((item) => item.id === courseId);

  const addLesson = (sectionId) => {
    if (!lessonTitle.trim()) return;

    setSections((current) =>
      current.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              lessons: [
                ...section.lessons,
                {
                  id: Date.now(),
                  title: lessonTitle.trim(),
                  type: lessonType,
                  duration: "Not set",
                },
              ],
            }
          : section
      )
    );

    setLessonTitle("");
    setActiveSection(null);
  };

  const deleteSection = (sectionId) => {
    setSections((current) =>
      current.filter((section) => section.id !== sectionId)
    );
  };

  const deleteLesson = (sectionId, lessonId) => {
    setSections((current) =>
      current.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              lessons: section.lessons.filter(
                (lesson) => lesson.id !== lessonId
              ),
            }
          : section
      )
    );
  };

  const lessonIcon = (type) => {
    if (type === "Video") return <Video size={17} />;
    if (type === "Article") return <FileText size={17} />;
    return <File size={17} />;
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7 pb-10">
      <div>
        <Link
          to="/instructor/courses"
          className="mb-5 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to courses
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-medium text-indigo-600">
              COURSE CONTENT
            </p>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Course builder
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Organize your course into sections and lessons.
            </p>
          </div>

          <button
            onClick={() => alert("Curriculum saved locally for this demo.")}
            className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
          >
            Save curriculum
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Sections</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {sections.length}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total lessons</p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {lessonCount}
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Content status</p>
          <p className="mt-2 text-lg font-semibold text-amber-600">
            In progress
          </p>
        </div>
      </div>

      <section className="rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-100 p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <BookOpen size={20} />
            </div>
            <div>
            <h2 className="font-semibold text-slate-900">
  {course?.title || "Untitled Course"}
</h2>

<p className="mt-1 text-xs text-slate-500">
  {course?.category || "General"} · Course Curriculum
</p>
            </div>
          </div>
        </div>

        <div className="space-y-4 p-5 sm:p-6">
          {sections.map((section, index) => (
            <div
              key={section.id}
              className="overflow-hidden rounded-xl border border-slate-200"
            >
              <div className="flex items-center justify-between gap-3 bg-slate-50 px-4 py-4">
                <button
                  onClick={() => toggleSection(section.id)}
                  className="flex min-w-0 flex-1 items-center gap-3 text-left"
                >
                  <GripVertical
                    size={17}
                    className="shrink-0 text-slate-400"
                  />
                  {expanded.includes(section.id) ? (
                    <ChevronDown size={17} />
                  ) : (
                    <ChevronRight size={17} />
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-800">
                      Section {index + 1}: {section.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {section.lessons.length} lessons
                    </p>
                  </div>
                </button>

                <button
                  onClick={() => deleteSection(section.id)}
                  title="Delete section"
                  className="rounded-lg p-2 text-slate-400 hover:bg-white hover:text-red-500"
                >
                  <Trash2 size={16} />
                </button>
              </div>

              {expanded.includes(section.id) && (
                <div className="p-3 sm:p-4">
                  <div className="space-y-2">
                    {section.lessons.map((lesson) => (
                      <div
                        key={lesson.id}
                        className="flex items-center justify-between gap-3 rounded-lg border border-slate-100 px-3 py-3"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="text-slate-400">
                            {lessonIcon(lesson.type)}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-slate-800">
                              {lesson.title}
                            </p>
                            <p className="mt-1 text-xs text-slate-500">
                              {lesson.type} · {lesson.duration}
                            </p>
                          </div>
                        </div>

                        <button
                          onClick={() =>
                            deleteLesson(section.id, lesson.id)
                          }
                          title="Delete lesson"
                          className="rounded-lg p-2 text-slate-400 hover:bg-slate-50 hover:text-red-500"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    ))}
                  </div>

                  {activeSection === section.id ? (
                    <div className="mt-4 space-y-3 rounded-lg bg-slate-50 p-4">
                      <input
                        value={lessonTitle}
                        onChange={(e) => setLessonTitle(e.target.value)}
                        placeholder="Enter lesson title"
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                      />

                      <select
                        value={lessonType}
                        onChange={(e) => setLessonType(e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
                      >
                        <option>Video</option>
                        <option>Article</option>
                        <option>Document</option>
                      </select>

                      <div className="flex gap-2">
                        <button
                          onClick={() => addLesson(section.id)}
                          className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white"
                        >
                          Add lesson
                        </button>
                        <button
                          onClick={() => {
                            setActiveSection(null);
                            setLessonTitle("");
                          }}
                          className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-600"
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setActiveSection(section.id);
                        setExpanded((current) =>
                          current.includes(section.id)
                            ? current
                            : [...current, section.id]
                        );
                      }}
                      className="mt-3 inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
                    >
                      <Plus size={16} />
                      Add lesson
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}

          <div className="rounded-xl border border-dashed border-slate-300 p-4">
            <p className="mb-3 text-sm font-semibold text-slate-800">
              Add a new section
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                value={sectionTitle}
                onChange={(e) => setSectionTitle(e.target.value)}
                placeholder="e.g. Advanced React Concepts"
                className="min-w-0 flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-indigo-500"
              />
              <button
                onClick={addSection}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
              >
                <Plus size={16} />
                Add section
              </button>
            </div>
          </div>
        </div>
      </section>

      <p className="text-xs text-slate-400">
        Demo content only. Curriculum changes are held in component state and
        are not yet saved to a database.
      </p>
    </div>
  );
}
