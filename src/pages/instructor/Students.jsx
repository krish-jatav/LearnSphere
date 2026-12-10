
import { useEffect, useMemo, useState } from "react";
import { initialStudents } from "../../data/students";
import { Link } from "react-router-dom";
import {
  Search,
  Users,
  UserCheck,
  Clock3,
  BookOpen,
  Eye,
  Download,
  SlidersHorizontal,
} from "lucide-react";

const stats = [
  { label: "Total students", value: "246", note: "All enrolled students", icon: Users },
  { label: "Active students", value: "198", note: "Currently learning", icon: UserCheck },
  { label: "New enrollments", value: "32", note: "This month", icon: Clock3 },
  { label: "Completed courses", value: "84", note: "Across all courses", icon: BookOpen },
];

export default function Students() {
  // 1. Initialize students first
  const [students, setStudents] = useState(() => {
    try {
      const savedStudents = localStorage.getItem("instructorStudents");

      return savedStudents
        ? JSON.parse(savedStudents)
        : initialStudents;
    } catch {
      return initialStudents;
    }
  });

  // 2. Search and filter states
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");

  // 3. Save student data
  useEffect(() => {
    localStorage.setItem(
      "instructorStudents",
      JSON.stringify(students)
    );
  }, [students]);

  // 4. Filter students
  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const query = search.toLowerCase();

      const matchesSearch =
        (student.name || "").toLowerCase().includes(query) ||
        (student.email || "").toLowerCase().includes(query) ||
        (student.phone || "").includes(query) ||
        (student.id || "").toLowerCase().includes(query) ||
        (student.course || "").toLowerCase().includes(query) ||
        (student.batch || "").toLowerCase().includes(query);

      const matchesStatus =
        status === "All" || student.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [students, search, status]);

  const statusStyles = {
    Active: "bg-emerald-50 text-emerald-700",
    Completed: "bg-blue-50 text-blue-700",
    Inactive: "bg-slate-100 text-slate-600",
  };

  return (
    <div className="mx-auto max-w-8xl space-y-7 pb-10">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-sm font-medium text-indigo-600">
            PEOPLE MANAGEMENT
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Students
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage student profiles, enrollments and learning activity.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() =>
              alert("Export will be available after backend integration.")
            }
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Download size={16} />
            Export students
          </button>

          <Link
            to="/instructor/students/create"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
          >
            Add student
          </Link>
        </div>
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

      {/* Student list */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">All students</h2>
            <p className="mt-1 text-sm text-slate-500">
              {filteredStudents.length} student records found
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
                placeholder="Search name, email, ID..."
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
                <option value="Inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1250px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-medium uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Student details</th>
                <th className="px-5 py-4">Contact</th>
                <th className="px-5 py-4">Course / Batch</th>
                <th className="px-5 py-4">Enrolled on</th>
                <th className="px-5 py-4">Progress</th>
                <th className="px-5 py-4">Last active</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
                        {student.initials}
                      </div>
                      <div>
                        <p className="whitespace-nowrap text-sm font-medium text-slate-800">
                          {student.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {student.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-700">{student.email}</p>
                    <p className="mt-1 text-xs text-slate-500">{student.phone}</p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="max-w-52 truncate text-sm text-slate-700">
                      {student.course || "Not assigned"}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {student.batch || "Not assigned"}
                    </p>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-sm text-slate-500">
                    {student.enrollmentDate || "—"}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-indigo-600"
                          style={{
                            width: `${student.progress || 0}%`,
                          }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-600">
                        {student.progress || 0}%
                      </span>
                    </div>
                  </td>

                  <td className="whitespace-nowrap px-5 py-4 text-xs text-slate-500">
                    {student.lastActive || "Not active yet"}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[student.status] ||
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {student.status || "Inactive"}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <Link
                      to={`/instructor/students/${student.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                      <Eye size={14} />
                      View profile
                    </Link>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="8" className="px-5 py-14 text-center">
                    <Users size={26} className="mx-auto text-slate-300" />
                    <p className="mt-3 text-sm font-medium text-slate-700">
                      No students found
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
            Demo records · Data will come from the student API later.
          </p>
        </div>
      </section>
    </div>
  );
}
