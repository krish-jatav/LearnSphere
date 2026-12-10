
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  Layers3,
  Users,
  CalendarDays,
  Clock3,
  MoreHorizontal,
  Eye,
  Pencil,
  Trash2,
  X,
  Filter,
} from "lucide-react";

const initialBatches = [
  {
    id: "BAT001",
    name: "Full Stack - Morning",
    course: "Full Stack Web Development",
    courseId: "CRS001",
    instructor: "Rahul Sharma",
    students: 28,
    capacity: 35,
    startDate: "2026-12-01",
    endDate: "2027-05-30",
    schedule: "Mon - Fri",
    time: "09:00 AM - 11:00 AM",
    status: "Active",
  },
  {
    id: "BAT002",
    name: "JavaScript - Evening",
    course: "JavaScript Fundamentals",
    courseId: "CRS002",
    instructor: "Priya Singh",
    students: 22,
    capacity: 30,
    startDate: "2026-12-05",
    endDate: "2027-03-05",
    schedule: "Mon - Sat",
    time: "06:00 PM - 08:00 PM",
    status: "Active",
  },
  {
    id: "BAT003",
    name: "React Weekend",
    course: "React Development",
    courseId: "",
    instructor: "Amit Verma",
    students: 18,
    capacity: 25,
    startDate: "2026-11-15",
    endDate: "2027-02-15",
    schedule: "Saturday - Sunday",
    time: "10:00 AM - 01:00 PM",
    status: "Upcoming",
  },
  {
    id: "BAT004",
    name: "Python Basics",
    course: "Python Programming",
    courseId: "",
    instructor: "Neha Gupta",
    students: 30,
    capacity: 30,
    startDate: "2026-08-01",
    endDate: "2026-11-30",
    schedule: "Mon - Fri",
    time: "11:00 AM - 01:00 PM",
    status: "Completed",
  },
];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700",
  Upcoming: "bg-blue-50 text-blue-700",
  Completed: "bg-slate-100 text-slate-600",
  Inactive: "bg-red-50 text-red-700",
};

export default function Batches() {
  const [batches, setBatches] = useState(initialBatches);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("instituteBatches") || "[]"
    );

    if (saved.length > 0) {
      const merged = [...initialBatches];

      saved.forEach((batch) => {
        const index = merged.findIndex((item) => item.id === batch.id);

        if (index >= 0) {
          merged[index] = batch;
        } else {
          merged.push(batch);
        }
      });

      setBatches(merged);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("instituteBatches", JSON.stringify(batches));
  }, [batches]);

  const filteredBatches = useMemo(() => {
    return batches.filter((batch) => {
      const query = search.toLowerCase();

      const matchesSearch =
        batch.name.toLowerCase().includes(query) ||
        batch.id.toLowerCase().includes(query) ||
        batch.course.toLowerCase().includes(query) ||
        batch.instructor.toLowerCase().includes(query);

      const matchesStatus =
        statusFilter === "All" || batch.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [batches, search, statusFilter]);

  const stats = [
    {
      label: "Total Batches",
      value: batches.length,
      icon: Layers3,
    },
    {
      label: "Active Batches",
      value: batches.filter((b) => b.status === "Active").length,
      icon: CalendarDays,
    },
    {
      label: "Total Students",
      value: batches.reduce((sum, b) => sum + Number(b.students || 0), 0),
      icon: Users,
    },
    {
      label: "Upcoming Batches",
      value: batches.filter((b) => b.status === "Upcoming").length,
      icon: Clock3,
    },
  ];

  const updateStatus = (id, status) => {
    setBatches((prev) =>
      prev.map((batch) =>
        batch.id === id ? { ...batch, status } : batch
      )
    );
    setOpenMenu(null);
  };

  const deleteBatch = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this batch?"
    );

    if (!confirmed) return;

    setBatches((prev) => prev.filter((batch) => batch.id !== id));
    setOpenMenu(null);
  };

  const formatDate = (date) => {
    if (!date) return "Not set";

    return new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Batches
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Organize courses, instructors and students into batches.
          </p>
        </div>

        <Link
          to="/institute/batches/create"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
        >
          <Plus size={17} />
          Create Batch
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
                <Icon size={19} className="text-slate-400" />
              </div>
              <h2 className="mt-4 text-2xl font-semibold text-slate-900">
                {stat.value}
              </h2>
            </div>
          );
        })}
      </div>

      {/* Filters */}
      <div className="rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search batch, course or instructor..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Filter size={16} className="text-slate-400" />
            {["All", "Active", "Upcoming", "Completed", "Inactive"].map(
              (status) => (
                <button
                  key={status}
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                    statusFilter === status
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {status}
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Batch table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <h2 className="font-semibold text-slate-900">All Batches</h2>
            <p className="mt-1 text-xs text-slate-500">
              {filteredBatches.length} batches found
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-medium uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Batch</th>
                <th className="px-5 py-4">Course & Instructor</th>
                <th className="px-5 py-4">Students</th>
                <th className="px-5 py-4">Schedule</th>
                <th className="px-5 py-4">Duration</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredBatches.map((batch) => (
                <tr key={batch.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-slate-800">
                      {batch.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {batch.id}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {batch.course}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {batch.instructor}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-800">
                      {batch.students}/{batch.capacity}
                    </p>
                    <div className="mt-2 h-1.5 w-24 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className="h-full rounded-full bg-blue-600"
                        style={{
                          width: `${
                            batch.capacity
                              ? Math.min(
                                  (batch.students / batch.capacity) * 100,
                                  100
                                )
                              : 0
                          }%`,
                        }}
                      />
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-700">
                      {batch.schedule}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {batch.time}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-xs text-slate-600">
                      {formatDate(batch.startDate)}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      to {formatDate(batch.endDate)}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[batch.status] ||
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {batch.status}
                    </span>
                  </td>

                  <td className="relative px-5 py-4 text-right">
                    <button
                      onClick={() =>
                        setOpenMenu(
                          openMenu === batch.id ? null : batch.id
                        )
                      }
                      className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                    >
                      <MoreHorizontal size={19} />
                    </button>

                    {openMenu === batch.id && (
                      <div className="absolute right-8 top-12 z-20 w-44 rounded-lg border border-slate-200 bg-white py-1 text-left shadow-lg">
                        <Link
                          to={`/institute/batches/${batch.id}`}
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                        >
                          <Eye size={15} />
                          View Details
                        </Link>

                        <Link
                          to={`/institute/batches/${batch.id}/edit`}
                          className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-600 hover:bg-slate-50"
                        >
                          <Pencil size={15} />
                          Edit Batch
                        </Link>

                        {batch.status !== "Inactive" ? (
                          <button
                            onClick={() =>
                              updateStatus(batch.id, "Inactive")
                            }
                            className="w-full px-4 py-2.5 text-left text-sm text-slate-600 hover:bg-slate-50"
                          >
                            Deactivate
                          </button>
                        ) : (
                          <button
                            onClick={() =>
                              updateStatus(batch.id, "Active")
                            }
                            className="w-full px-4 py-2.5 text-left text-sm text-slate-600 hover:bg-slate-50"
                          >
                            Activate
                          </button>
                        )}

                        <button
                          onClick={() => deleteBatch(batch.id)}
                          className="flex w-full items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={15} />
                          Delete Batch
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {filteredBatches.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-14 text-center">
                    <Layers3
                      size={30}
                      className="mx-auto mb-3 text-slate-300"
                    />
                    <p className="text-sm font-medium text-slate-700">
                      No batches found
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try changing your search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
