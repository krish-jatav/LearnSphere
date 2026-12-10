
import {
  Settings2,
  BookOpen,
  GraduationCap,
  ChartNoAxesCombined,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Settings2,
    title: "Set up your workspace",
    description:
      "Create your personal learning space or set up an institute workspace with instructors, students and batches.",
  },
  {
    number: "02",
    icon: BookOpen,
    title: "Create and organize courses",
    description:
      "Build structured courses using modules, lessons, videos, documents and other learning resources.",
  },
  {
    number: "03",
    icon: GraduationCap,
    title: "Learn and practice",
    description:
      "Enroll in courses, complete lessons, attempt quizzes and submit assignments.",
  },
  {
    number: "04",
    icon: ChartNoAxesCombined,
    title: "Measure your progress",
    description:
      "Track course completion, assessment results and learner performance through reports.",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-slate-50 px-6 py-24 md:px-12 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
              How it works
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
              From learning setup to
              <span className="text-slate-400"> measurable growth.</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-7 text-slate-500">
            A simple workflow that helps learners and education providers
            organize learning and understand progress.
          </p>
        </div>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.number} className="relative">
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-400">
                    STEP {step.number}
                  </span>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {step.description}
                </p>

                {index !== steps.length - 1 && (
                  <div className="absolute right-0 top-5 hidden translate-x-1/2 text-slate-300 lg:block">
                    <ArrowRight size={18} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-16 border-t border-slate-200 pt-7">
          <p className="text-sm text-slate-500">
            LearnSphere — Learn. Practice. Improve. Grow.
          </p>
        </div>
      </div>
    </section>
  );
}
