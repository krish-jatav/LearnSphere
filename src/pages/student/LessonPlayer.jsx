
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock3,
  Download,
  FileText,
  Play,
  PlayCircle,
  Video,
} from "lucide-react";

const lessons = [
  {
    id: 1,
    title: "Course Introduction",
    duration: "10 min",
    completed: true,
  },
  {
    id: 2,
    title: "Development Environment Setup",
    duration: "25 min",
    completed: true,
  },
  {
    id: 3,
    title: "Understanding the Basics",
    duration: "30 min",
    completed: false,
  },
  {
    id: 4,
    title: "Introduction to React",
    duration: "35 min",
    completed: false,
  },
];

export default function LessonPlayer() {
  const { courseId, lessonId } = useParams();
  const [completed, setCompleted] = useState(false);

  const currentLesson = lessons.find(
    (lesson) => lesson.id === Number(lessonId)
  );

  if (!currentLesson) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <h2 className="font-semibold text-slate-900">Lesson not found</h2>
        <Link
          to={`/student/courses/${courseId}`}
          className="mt-3 inline-block text-sm text-blue-600"
        >
          Back to course
        </Link>
      </div>
    );
  }

  const currentIndex = lessons.findIndex(
    (lesson) => lesson.id === Number(lessonId)
  );

  const previousLesson = lessons[currentIndex - 1];
  const nextLesson = lessons[currentIndex + 1];

  return (
    <div className="space-y-6">
      {/* Back Navigation */}
      <Link
        to={`/student/courses/${courseId}`}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600"
      >
        <ArrowLeft size={17} />
        Back to course
      </Link>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_320px]">
        {/* Main Lesson Area */}
        <div className="min-w-0 space-y-6">
          {/* Lesson Heading */}
          <div>
            <p className="text-sm font-medium text-blue-600">
              Full Stack Web Development
            </p>

            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
              {currentLesson.title}
            </h1>

            <div className="mt-3 flex items-center gap-4 text-sm text-slate-500">
              <span className="flex items-center gap-1.5">
                <Clock3 size={15} />
                {currentLesson.duration}
              </span>
              <span className="flex items-center gap-1.5">
                <BookOpen size={15} />
                Lesson {currentIndex + 1} of {lessons.length}
              </span>
            </div>
          </div>

          {/* Video Player Placeholder */}
          <div className="flex aspect-video items-center justify-center overflow-hidden rounded-2xl bg-slate-950">
            <div className="text-center text-white">
              <button
                type="button"
                aria-label="Video preview"
                className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/15 transition hover:bg-white/25"
              >
                <Play size={28} fill="white" />
              </button>
              <p className="mt-4 text-sm font-medium">
                Lesson video player
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Video integration will be added later
              </p>
            </div>
          </div>

          {/* Lesson Description */}
          <section className="rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              About this lesson
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              In this lesson, you will learn the core concepts and understand
              how they fit into the overall development process. Follow the
              examples and practice the concepts as you progress.
            </p>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <h3 className="font-semibold text-slate-800">
                What you will learn
              </h3>

              <ul className="mt-3 space-y-3 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-emerald-500" />
                  Understand the main concepts
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-emerald-500" />
                  Learn through practical examples
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-emerald-500" />
                  Apply the concepts in your project
                </li>
              </ul>
            </div>
          </section>

          {/* Lesson Navigation */}
          <div className="flex items-center justify-between gap-3">
            {previousLesson ? (
              <Link
                to={`/student/courses/${courseId}/lessons/${previousLesson.id}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                <ArrowLeft size={16} />
                Previous
              </Link>
            ) : (
              <span />
            )}

            {nextLesson && (
              <Link
                to={`/student/courses/${courseId}/lessons/${nextLesson.id}`}
                className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white hover:bg-blue-700"
              >
                Next lesson
                <ArrowRight size={16} />
              </Link>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">Course lessons</h2>
          <p className="mt-1 text-xs text-slate-500">
            Your current learning module
          </p>

          <div className="mt-5 space-y-2">
            {lessons.map((lesson, index) => {
              const isCurrent = lesson.id === Number(lessonId);

              return (
                <Link
                  key={lesson.id}
                  to={`/student/courses/${courseId}/lessons/${lesson.id}`}
                  className={`flex items-start gap-3 rounded-lg p-3 transition ${
                    isCurrent
                      ? "bg-blue-50"
                      : "hover:bg-slate-50"
                  }`}
                >
                  {lesson.completed ? (
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-emerald-500"
                    />
                  ) : (
                    <Circle
                      size={18}
                      className="mt-0.5 shrink-0 text-slate-300"
                    />
                  )}

                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-medium ${
                        isCurrent ? "text-blue-700" : "text-slate-700"
                      }`}
                    >
                      {index + 1}. {lesson.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {lesson.duration}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Resources */}
          <div className="mt-6 border-t border-slate-100 pt-5">
            <h3 className="font-semibold text-slate-900">Lesson resources</h3>

            <div className="mt-3 flex items-center gap-3 rounded-lg bg-slate-50 p-3">
              <FileText size={19} className="text-blue-600" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-700">
                  Lesson notes
                </p>
                <p className="text-xs text-slate-400">PDF document</p>
              </div>
              <Download size={16} className="text-slate-400" />
            </div>
          </div>
        </aside>
      </div>

      {/* Completion Action */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-semibold text-slate-900">
            Have you finished this lesson?
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Mark this lesson as completed to track your progress.
          </p>
        </div>

        <button
          onClick={() => setCompleted(!completed)}
          className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-medium transition ${
            completed
              ? "bg-emerald-50 text-emerald-700"
              : "bg-slate-900 text-white hover:bg-blue-700"
          }`}
        >
          <CheckCircle2 size={17} />
          {completed ? "Marked as completed" : "Mark as completed"}
        </button>
      </div>
    </div>
  );
}
