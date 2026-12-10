
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  Users,
  Layers,
  CalendarDays,
  Clock3,
  Eye,
  SlidersHorizontal,
  MoreHorizontal,
  BookOpen,
} from "lucide-react";

const initialBatches = [
  {
    id: "BATCH001",
    name: "Batch A",
    course: "Full Stack Web Development",
    students: 32,
    capacity: 40,
    startDate: "01 Dec 2026",
    endDate: "30 Mar 2027",
    schedule: "Mon, Wed, Fri",
    time: "10:00 AM – 11:30 AM",
    instructor: "You",
    status: "Active",
  },
  {
    id: "BATCH002",
    name: "Batch B",
    course: "JavaScript Fundamentals",
    students: 28,
    capacity: 35,
    startDate: "15 Nov 2026",
    endDate: "15 Jan 2027",
    schedule: "Tue, Thu",
    time: "02:00 PM – 03:30 PM",
    instructor: "You",
    status: "Active",
  },
  {
    id: "BATCH003",
    name: "Batch C",
    course: "React for Beginners",
    students: 24,
    capacity: 30,
    startDate: "01 Oct 2026",
    endDate: "30 Nov 2026",
    schedule: "Mon, Wed, Fri",
    time: "04:00 PM – 05:30 PM",
    instructor: "You",
    status: "Completed",
  },
  {
    id: "BATCH004",
    name: "Batch D",
    course: "Advanced Node.js",
    students: 0,
    capacity: 25,
    startDate: "Not started",
    endDate: "Not decided",
    schedule: "Not scheduled",
    time: "—",
    instructor: "You",
    status: "Draft",
  },
];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700",
  Completed: "bg-blue-50 text-blue-700",
  Draft: "bg-slate-100 text-slate-600",
  Upcoming: "bg-amber-50 text-amber-700",
};

export default function Batches() {
  const [batches] = useState(() => {
  const saved = localStorage.getItem("instructorBatches");

  return saved
    ? [...initialBatches, ...JSON.parse(saved)]
    : initialBatches;
});
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  const filteredBatches = useMemo(() => {
    return batches.filter((batch) => {
      const query = search.toLowerCase();

      const matchesSearch =
        batch.name.toLowerCase().includes(query) ||
        batch.id.toLowerCase().includes(query) ||
        batch.course.toLowerCase().includes(query);

      const matchesStatus =
        status === "All" || batch.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [batches, search, status]);

  const totalStudents = batches.reduce(
    (total, batch) => total + batch.students,
    0
  );

  const stats = [
    {
      label: "Total batches",
      value: batches.length,
      note: "All created batches",
      icon: Layers,
    },
    {
      label: "Active batches",
      value: batches.filter((b) => b.status === "Active").length,
      note: "Currently running",
      icon: Users,
    },
    {
      label: "Total students",
      value: totalStudents,
      note: "Across all batches",
      icon: BookOpen,
    },
    {
      label: "Completed batches",
      value: batches.filter((b) => b.status === "Completed").length,
      note: "Successfully completed",
      icon: CalendarDays,
    },
  ];

  return (
    <div className="mx-auto max-w-8xl space-y-7 pb-10">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-medium text-indigo-600">
            ACADEMIC MANAGEMENT
          </p>

          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            My Batches
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Organize learning groups, manage enrollments and track batch schedules.
          </p>
        </div>

        <Link
          to="/instructor/batches/create"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
        >
          <Plus size={17} />
          Create batch
        </Link>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                  <Icon size={18} />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-semibold text-slate-900">
                {stat.value}
              </h2>

              <p className="mt-1 text-xs text-slate-400">{stat.note}</p>
            </div>
          );
        })}
      </div>

      {/* Batch table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              All batches
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredBatches.length} batch records found
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search batch or course..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-indigo-500 sm:w-72"
              />
            </div>

            <div className="relative">
              <SlidersHorizontal
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="w-full appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-8 text-sm text-slate-600 outline-none focus:border-indigo-500 sm:w-36"
              >
                <option value="All">All status</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
                <option value="Draft">Draft</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1100px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-medium uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Batch details</th>
                <th className="px-5 py-4">Course</th>
                <th className="px-5 py-4">Students</th>
                <th className="px-5 py-4">Schedule</th>
                <th className="px-5 py-4">Duration</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredBatches.map((batch) => (
                <tr key={batch.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-800">
                      {batch.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {batch.id}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="max-w-64 truncate text-sm text-slate-700">
                      {batch.course}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Instructor: {batch.instructor}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Users size={15} className="text-slate-400" />
                      <span className="text-sm text-slate-700">
                        {batch.students}/{batch.capacity}
                      </span>
                    </div>

                    <div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-indigo-600"
                        style={{
                          width: `${Math.min(
                            (batch.students / batch.capacity) * 100,
                            100
                          )}%`,
                        }}
                      />
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="whitespace-nowrap text-sm text-slate-700">
                      {batch.schedule}
                    </p>
                    <p className="mt-1 whitespace-nowrap text-xs text-slate-500">
                      <Clock3 size={12} className="mr-1 inline" />
                      {batch.time}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="whitespace-nowrap text-sm text-slate-700">
                      {batch.startDate}
                    </p>
                    <p className="mt-1 whitespace-nowrap text-xs text-slate-500">
                      to {batch.endDate}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[batch.status]
                      }`}
                    >
                      {batch.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <Link
                      to={`/instructor/batches/${batch.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                      <Eye size={14} />
                      View batch
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredBatches.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-14 text-center">
                    <Layers size={26} className="mx-auto text-slate-300" />
                    <p className="mt-3 text-sm font-medium text-slate-700">
                      No batches found
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try another search term or status filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-5 py-4">
          <p className="text-xs text-slate-400">
            Demo records · Batch data will connect to the API later.
          </p>
        </div>
      </section>
    </div>
  );
}
