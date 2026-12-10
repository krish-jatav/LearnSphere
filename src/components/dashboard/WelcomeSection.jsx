
import { ArrowRight, CalendarDays } from "lucide-react";
import { Link } from "react-router-dom";

export default function WelcomeSection() {
  return (
    <section className="mb-8">
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 flex items-center gap-2 text-xs font-medium text-slate-400">
            <CalendarDays size={14} />
            <span>Tuesday, December 9, 2026</span>
          </div>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
            Welcome back, Learner
            <span className="ml-2">👋</span>
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Keep building your skills. Every lesson brings you closer to your goals.
          </p>
        </div>

        <Link
          to="/student/courses"
          className="inline-flex w-fit items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
        >
          Continue learning
          <ArrowRight size={16} />
        </Link>
      </div>
    </section>
  );
}
