
import {
  Code2,
  BriefcaseBusiness,
  Palette,
  ChartNoAxesCombined,
  Megaphone,
  Languages,
} from "lucide-react";

const categories = [
  { name: "Development", courses: "120+ courses", icon: Code2 },
  { name: "Business", courses: "85+ courses", icon: BriefcaseBusiness },
  { name: "Design", courses: "64+ courses", icon: Palette },
  { name: "Data & Analytics", courses: "48+ courses", icon: ChartNoAxesCombined },
  { name: "Marketing", courses: "52+ courses", icon: Megaphone },
  { name: "Languages", courses: "36+ courses", icon: Languages },
];

export default function CategorySection() {
  return (
    <section className="border-t border-slate-200 bg-slate-50 py-20">
      <div className="mx-auto max-w-8xl px-6 lg:px-8">

        <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Explore your interests
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Learn something new.
            </h2>

            <p className="mt-3 max-w-xl text-slate-500">
              Discover courses across different subjects and build skills
              that move you forward.
            </p>
          </div>

          <a
            href="/courses"
            className="text-sm font-medium text-slate-900 underline underline-offset-4"
          >
            View all categories
          </a>
        </div>

        <div className="grid grid-cols-1 gap-x-10 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <div
                key={category.name}
                className="group flex items-center gap-4 border-t border-slate-200 py-6 transition hover:border-blue-500"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white text-slate-600 transition group-hover:bg-blue-600 group-hover:text-white">
                  <Icon size={22} strokeWidth={1.7} />
                </div>

                <div className="flex-1">
                  <h3 className="font-medium text-slate-900">
                    {category.name}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {category.courses}
                  </p>
                </div>

                <span className="text-xl text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600">
                  →
                </span>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
