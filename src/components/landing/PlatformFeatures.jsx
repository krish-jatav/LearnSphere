
import {
  BookOpen,
  GraduationCap,
  ClipboardCheck,
  ChartNoAxesCombined,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    number: "01",
    icon: BookOpen,
    title: "Course & Content Management",
    description:
      "Create structured courses with modules, lessons, videos, documents and learning resources.",
    tags: ["Courses", "Modules", "Lessons"],
  },
  {
    number: "02",
    icon: GraduationCap,
    title: "Learning & Enrollment",
    description:
      "Manage course enrollment, track lesson completion, set learning goals and maintain personal notes.",
    tags: ["Enrollment", "Goals", "Progress"],
  },
  {
    number: "03",
    icon: ClipboardCheck,
    title: "Assessments & Feedback",
    description:
      "Create quizzes and assignments, review submissions, track scores and provide learner feedback.",
    tags: ["Quizzes", "Assignments", "Feedback"],
  },
  {
    number: "04",
    icon: ChartNoAxesCombined,
    title: "Progress & Reporting",
    description:
      "Understand learner performance with course progress, completion rates and batch-level reports.",
    tags: ["Analytics", "Reports", "Performance"],
  },
];

export default function PlatformFeatures() {
  return (
    <section className="bg-white px-6 py-24 ">
      <div className="mx-auto max-w-8xl">
        {/* Section heading */}
        <div className="mb-14 max-w-2xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
            Platform capabilities
          </p>

          <h2 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 md:text-5xl">
            Everything you need to
            <span className="text-slate-400"> manage learning.</span>
          </h2>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-500">
            From organizing course content to measuring learner progress,
            LearnSphere brings the complete learning process into one place.
          </p>
        </div>

        {/* Feature list */}
        <div className="grid gap-x-12 md:grid-cols-2">
          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.number}
                className="group border-t border-slate-200 py-8"
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-400">
                    {feature.number}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-blue-600 group-hover:text-white">
                    <Icon size={21} strokeWidth={1.7} />
                  </div>
                </div>

                <h3 className="text-xl font-semibold tracking-tight text-slate-900">
                  {feature.title}
                </h3>

                <p className="mt-3 max-w-md text-sm leading-7 text-slate-500">
                  {feature.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {feature.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom link */}
        <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-7">
          <p className="text-sm text-slate-500">
            One platform. A complete learning workflow.
          </p>

          <a
            href="/features"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition-colors hover:text-blue-600"
          >
            Explore features
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
