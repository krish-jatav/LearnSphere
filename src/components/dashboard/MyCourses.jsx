
import {
  ArrowRight,
  BookOpen,
  Code2,
  Palette,
  ChartNoAxesCombined,
} from "lucide-react";
import { Link } from "react-router-dom";

const courses = [
  {
    id: 1,
    title: "Full Stack Web Development",
    category: "Development",
    description: "Learn frontend and backend development.",
    completed: 12,
    total: 20,
    progress: 60,
    nextLesson: "Building REST APIs",
    icon: Code2,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    barColor: "bg-blue-600",
  },
  {
    id: 2,
    title: "Data Analytics Fundamentals",
    category: "Data & Analytics",
    description: "Understand data analysis and visualization.",
    completed: 8,
    total: 16,
    progress: 50,
    nextLesson: "Introduction to SQL",
    icon: ChartNoAxesCombined,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    barColor: "bg-violet-600",
  },
  {
    id: 3,
    title: "UI/UX Design Essentials",
    category: "Design",
    description: "Explore design principles and user experience.",
    completed: 15,
    total: 18,
    progress: 83,
    nextLesson: "Creating Design Systems",
    icon: Palette,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    barColor: "bg-amber-500",
  },
];

export default function MyCourses() {
  return (
    <section className="mt-10">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            Continue learning
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Pick up where you left off.
          </p>
        </div>

        <Link
          to="/student/courses"
          className="flex items-center gap-1 text-sm font-medium text-slate-700 transition hover:text-blue-600"
        >
          View all <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {courses.map((course) => {
          const Icon = course.icon;

          return (
            <div
              key={course.id}
              className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/50"
            >
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${course.iconBg}`}
                >
                  <Icon size={23} className={course.iconColor} />
                </div>

                <div className="min-w-0 flex-1">
                  <span className="text-xs font-medium text-slate-500">
                    {course.category}
                  </span>
                  <h3 className="mt-1 text-base font-semibold text-slate-900">
                    {course.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {course.description}
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">
                    Course progress
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {course.progress}%
                  </span>
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${course.barColor}`}
                    style={{ width: `${course.progress}%` }}
                  />
                </div>

                <div className="mt-2 flex items-center justify-between text-xs text-slate-500">
                  <span>
                    {course.completed} of {course.total} lessons completed
                  </span>
                  <span>
                    {course.total - course.completed} remaining
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                <div className="min-w-0">
                  <p className="text-xs text-slate-400">Up next</p>
                  <p className="mt-1 truncate text-sm font-medium text-slate-700">
                    {course.nextLesson}
                  </p>
                </div>

                <Link
                  to="/student/learning"
                  className="ml-3 inline-flex shrink-0 items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
                >
                  Continue <ArrowRight size={15} />
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Demo courses and progress. These will later come from your enrolled-course API.
      </p>
    </section>
  );
}
