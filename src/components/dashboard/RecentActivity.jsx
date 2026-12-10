
import {
  BookOpen,
  ClipboardCheck,
  Trophy,
  FileText,
  ArrowRight,
  Clock3,
} from "lucide-react";
import { Link } from "react-router-dom";

const activities = [
  {
    id: 1,
    title: "Completed a lesson",
    description: "Building REST APIs",
    course: "Full Stack Web Development",
    time: "Today, 10:30 AM",
    icon: BookOpen,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    id: 2,
    title: "Quiz submitted",
    description: "JavaScript Fundamentals",
    course: "Full Stack Web Development",
    time: "Yesterday, 4:15 PM",
    icon: ClipboardCheck,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    id: 3,
    title: "Course milestone reached",
    description: "50% course completed",
    course: "Data Analytics Fundamentals",
    time: "Yesterday, 11:20 AM",
    icon: Trophy,
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    id: 4,
    title: "Learning material viewed",
    description: "Introduction to Design Systems",
    course: "UI/UX Design Essentials",
    time: "Dec 7, 2026",
    icon: FileText,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
];

export default function RecentActivity() {
  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
      {/* Section Header */}
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            Recent activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Keep track of your latest learning activities.
          </p>
        </div>

        <Link
          to="/student/learning"
          className="flex shrink-0 items-center gap-1 text-sm font-medium text-slate-700 transition hover:text-blue-600"
        >
          View all <ArrowRight size={16} />
        </Link>
      </div>

      {/* Activity List */}
      <div className="mt-6 divide-y divide-slate-100">
        {activities.map((activity) => {
          const Icon = activity.icon;

          return (
            <div
              key={activity.id}
              className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${activity.iconBg}`}
              >
                <Icon size={19} className={activity.iconColor} />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-semibold text-slate-800">
                  {activity.title}
                </h3>

                <p className="mt-1 text-sm text-slate-600">
                  {activity.description}
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {activity.course}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 text-xs text-slate-400">
                <Clock3 size={13} />
                <span>{activity.time}</span>
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-5 text-xs text-slate-400">
        Illustrative activity records. Real activity will come from the backend.
      </p>
    </section>
  );
}
