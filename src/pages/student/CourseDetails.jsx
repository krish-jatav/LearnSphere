
import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock3,
  FileText,
  PlayCircle,
  ChevronDown,
  ChevronRight,
  Download,
} from "lucide-react";

const modules = [
  {
    id: 1,
    title: "Getting Started",
    duration: "2 hours",
    lessons: [
      { id: 1, title: "Course Introduction", duration: "10 min", completed: true },
      { id: 2, title: "Development Environment Setup", duration: "25 min", completed: true },
      { id: 3, title: "Understanding the Basics", duration: "30 min", completed: true },
    ],
  },
  {
    id: 2,
    title: "Frontend Development",
    duration: "5 hours",
    lessons: [
      { id: 4, title: "Introduction to React", duration: "35 min", completed: true },
      { id: 5, title: "Components and Props", duration: "40 min", completed: false },
      { id: 6, title: "State and Events", duration: "45 min", completed: false },
    ],
  },
  {
    id: 3,
    title: "Backend Development",
    duration: "6 hours",
    lessons: [
      { id: 7, title: "Introduction to Node.js", duration: "30 min", completed: false },
      { id: 8, title: "Building REST APIs", duration: "50 min", completed: false },
      { id: 9, title: "MongoDB Integration", duration: "45 min", completed: false },
    ],
  },
];

export default function CourseDetails() {
  const { courseId } = useParams();
  const [openModule, setOpenModule] = useState(1);

  const totalLessons = modules.reduce(
    (total, module) => total + module.lessons.length,
    0
  );

  const completedLessons = modules.reduce(
    (total, module) =>
      total + module.lessons.filter((lesson) => lesson.completed).length,
    0
  );

  const progress = Math.round((completedLessons / totalLessons) * 100);

  return (
    <div className="space-y-7">
      {/* Back Navigation */}
      <Link
        to="/student/courses"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
      >
        <ArrowLeft size={17} />
        Back to my courses
      </Link>

      {/* Course Header */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="bg-slate-900 px-6 py-8 text-white md:px-8">
          <span className="text-xs font-medium uppercase tracking-wider text-blue-300">
            Development
          </span>

          <h1 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight md:text-3xl">
            Full Stack Web Development
          </h1>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-300">
            Learn how to build modern web applications using frontend and
            backend technologies.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-slate-300">
            <span className="flex items-center gap-2">
              <BookOpen size={16} />
              {totalLessons} lessons
            </span>
            <span className="flex items-center gap-2">
              <Clock3 size={16} />
              13 hours
            </span>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-slate-700">
                Your course progress
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {completedLessons} of {totalLessons} lessons completed
              </p>
            </div>
            <span className="text-2xl font-semibold text-slate-900">
              {progress}%
            </span>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      {/* Course Content */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_300px]">
        <section>
          <div className="mb-5">
            <h2 className="text-lg font-semibold text-slate-900">
              Course content
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Work through the modules in order to complete your course.
            </p>
          </div>

          <div className="space-y-3">
            {modules.map((module) => {
              const isOpen = openModule === module.id;
              const moduleCompleted = module.lessons.filter(
                (lesson) => lesson.completed
              ).length;

              return (
                <div
                  key={module.id}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-white"
                >
                  <button
                    onClick={() =>
                      setOpenModule(isOpen ? null : module.id)
                    }
                    className="flex w-full items-center justify-between gap-4 p-4 text-left transition hover:bg-slate-50"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-sm font-semibold text-slate-600">
                        {module.id.toString().padStart(2, "0")}
                      </div>

                      <div className="min-w-0">
                        <h3 className="text-sm font-semibold text-slate-800">
                          {module.title}
                        </h3>
                        <p className="mt-1 text-xs text-slate-500">
                          {moduleCompleted}/{module.lessons.length} lessons
                          completed · {module.duration}
                        </p>
                      </div>
                    </div>

                    {isOpen ? (
                      <ChevronDown size={19} className="shrink-0 text-slate-400" />
                    ) : (
                      <ChevronRight size={19} className="shrink-0 text-slate-400" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="border-t border-slate-100">
                      {module.lessons.map((lesson) => (
                        <div
                          key={lesson.id}
                          className="flex items-center gap-3 border-b border-slate-100 px-4 py-4 last:border-0"
                        >
                          {lesson.completed ? (
                            <CheckCircle2
                              size={18}
                              className="shrink-0 text-emerald-500"
                            />
                          ) : (
                            <Circle
                              size={18}
                              className="shrink-0 text-slate-300"
                            />
                          )}

                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-slate-700">
                              {lesson.title}
                            </p>
                            <p className="mt-1 text-xs text-slate-400">
                              {lesson.duration}
                            </p>
                          </div>

                          <Link
                            to={`/student/courses/${courseId}/lessons/${lesson.id}`}
                            className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700"
                          >
                            <PlayCircle size={16} />
                            Open
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Course Resources */}
        <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="font-semibold text-slate-900">Course resources</h3>
          <p className="mt-1 text-sm text-slate-500">
            Supporting learning materials.
          </p>

          <div className="mt-5 space-y-3">
            <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
              <FileText size={19} className="text-blue-600" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-700">
                  Course notes
                </p>
                <p className="text-xs text-slate-400">PDF document</p>
              </div>
              <Download size={16} className="text-slate-400" />
            </div>

            <div className="flex items-center gap-3 rounded-lg bg-slate-50 p-3">
              <FileText size={19} className="text-violet-600" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-700">
                  Practice exercises
                </p>
                <p className="text-xs text-slate-400">PDF document</p>
              </div>
              <Download size={16} className="text-slate-400" />
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 pt-5">
            <p className="text-xs font-medium text-slate-500">
              Learning tip
            </p>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Complete each lesson and practice the examples before moving to
              the next module.
            </p>
          </div>
        </aside>
      </div>

      <p className="text-xs text-slate-400">
        Demo course content. Lesson completion and resources are not connected
        to the backend yet.
      </p>
    </div>
  );
}
