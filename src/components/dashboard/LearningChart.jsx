
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Clock3 } from "lucide-react";

const weeklyData = [
  { day: "Mon", hours: 1.5 },
  { day: "Tue", hours: 2.5 },
  { day: "Wed", hours: 1.8 },
  { day: "Thu", hours: 3.2 },
  { day: "Fri", hours: 2.1 },
  { day: "Sat", hours: 4.0 },
  { day: "Sun", hours: 1.2 },
];

export default function LearningChart() {
  return (
    <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 md:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight text-slate-900">
            Learning activity
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Track the time you spend learning each day.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2">
          <Clock3 size={16} className="text-slate-500" />
          <span className="text-sm font-medium text-slate-700">
            This week
          </span>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
        <div>
          <p className="text-xs text-slate-500">Total learning time</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">16.3 hrs</p>
        </div>

        <div>
          <p className="text-xs text-slate-500">Daily average</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">2.3 hrs</p>
        </div>

        <div className="col-span-2 sm:col-span-1">
          <p className="text-xs text-slate-500">Most active day</p>
          <p className="mt-1 text-2xl font-semibold text-slate-900">Saturday</p>
        </div>
      </div>

      <div className="mt-8 h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={weeklyData}
            margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e2e8f0"
            />

            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              dy={10}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#94a3b8", fontSize: 12 }}
              tickFormatter={(value) => `${value}h`}
              domain={[0, 5]}
            />

            <Tooltip
              cursor={{ fill: "#f8fafc" }}
              formatter={(value) => [`${value} hours`, "Learning time"]}
              contentStyle={{
                borderRadius: "12px",
                border: "1px solid #e2e8f0",
                boxShadow: "0 4px 12px rgba(15, 23, 42, 0.06)",
              }}
            />

            <Bar
              dataKey="hours"
              fill="#2563eb"
              radius={[6, 6, 0, 0]}
              maxBarSize={42}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <p className="mt-3 text-xs text-slate-400">
        Illustrative weekly data. Actual activity will come from learning records.
      </p>
    </section>
  );
}
