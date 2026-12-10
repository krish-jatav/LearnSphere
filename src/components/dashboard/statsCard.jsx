
import {
  BookOpen,
  Clock3,
  Trophy,
  Flame,
  ArrowUpRight,
} from "lucide-react";

const stats = [
  {
    title: "Enrolled Courses",
    value: "06",
    description: "Courses you're learning",
    icon: BookOpen,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    trend: "+2 this month",
  },
  {
    title: "Learning Hours",
    value: "24.5",
    description: "Total time invested",
    icon: Clock3,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
    trend: "+4.5 hrs this week",
  },
  {
    title: "Completed Courses",
    value: "02",
    description: "Successfully completed",
    icon: Trophy,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
    trend: "Keep it up!",
  },
  {
    title: "Learning Streak",
    value: "05",
    description: "Consecutive learning days",
    icon: Flame,
    iconBg: "bg-rose-50",
    iconColor: "text-rose-600",
    trend: "Personal best: 12 days",
  },
];

export default function StatsCard() {
  return (
    <section className="mt-8">
      {/* <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            Your learning overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            A quick look at your learning activity.
          </p>
        </div>
      </div> */}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="group rounded-2xl border border-slate-200/80 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-200/50"
            >
              <div className="flex items-start justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.iconBg}`}
                >
                  <Icon size={21} className={stat.iconColor} strokeWidth={1.8} />
                </div>

                <ArrowUpRight
                  size={18}
                  className="text-slate-300 transition-colors group-hover:text-slate-600"
                />
              </div>

              <div className="mt-5">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <h3 className="mt-1 text-3xl font-semibold tracking-tight text-slate-900">
                  {stat.value}
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>

              {/* <div className="mt-5 border-t border-slate-100 pt-3">
                <p className="text-xs font-medium text-slate-500">
                  {stat.trend}
                </p>
              </div> */}
            </div>
          );
        })}
      </div>
    </section>
  );
}
