
import {
  ArrowUpRight,
  GraduationCap,
  Building2,
  BookOpen,
  Users,
  ChartNoAxesCombined,
  Layers3,
} from "lucide-react";

const audiences = [
  {
    title: "For Individual Learners",
    description:
      "Take control of your learning journey. Explore subjects, set goals, complete lessons and measure your progress in one place.",
    icon: GraduationCap,
    features: [
      "Personal learning dashboard",
      "Courses, notes and learning goals",
      "Quizzes and progress tracking",
    ],
    link: "/register?type=individual",
    label: "Start learning",
    number: "01",
  },
  {
    title: "For Institutes & Training Providers",
    description:
      "Manage your entire learning operation from one workspace. Organize batches, instructors, students and course performance.",
    icon: Building2,
    features: [
      "Dedicated institute workspace",
      "Student, instructor and batch management",
      "Performance reports and analytics",
    ],
    link: "/register?type=institute",
    label: "Create your workspace",
    number: "02",
  },
];

export default function AudienceSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-24">
      <div className="mx-auto max-w-8xl px-6 lg:px-8">

        {/* Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
            One platform. Different journeys.
          </p>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Learning works better when everything connects.
          </h2>

          <p className="mt-5 text-base leading-8 text-slate-500">
            Whether you are developing your own skills or managing
            an educational institution, LearnSphere brings your
            learning activities together.
          </p>
        </div>

        {/* Audience Cards */}
        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          {audiences.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/50 sm:p-9"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <span className="text-sm font-medium text-slate-300">
                    {item.number}
                  </span>
                </div>

                <h3 className="mt-8 text-2xl font-semibold tracking-tight text-slate-900">
                  {item.title}
                </h3>

                <p className="mt-4 max-w-lg text-sm leading-7 text-slate-500">
                  {item.description}
                </p>

                <div className="mt-7 space-y-4">
                  {item.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                      <span className="text-sm text-slate-600">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="mt-9 border-t border-slate-100 pt-6">
                  <a
                    href={item.link}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition group-hover:text-blue-600"
                  >
                    {item.label}
                    <ArrowUpRight
                      size={17}
                      className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Shared Platform Capabilities */}
        <div className="mt-16 grid gap-8 border-t border-slate-200 pt-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: BookOpen, title: "Course management" },
            { icon: Layers3, title: "Structured learning" },
            { icon: Users, title: "Learner management" },
            { icon: ChartNoAxesCombined, title: "Progress analytics" },
          ].map((item) => {
            const Icon = item.icon;

            return (
              <div key={item.title} className="flex items-center gap-3">
                <Icon size={20} className="text-blue-600" />
                <span className="text-sm font-medium text-slate-700">
                  {item.title}
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
