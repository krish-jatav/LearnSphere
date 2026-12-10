
import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  BookOpen,
  CalendarDays,
  Clock3,
  Search,
  Mail,
  Phone,
  Eye,
  MoreHorizontal,
} from "lucide-react";

const demoBatches = [
  {
    id: "BATCH001",
    name: "Batch A",
    course: "Full Stack Web Development",
    students: 32,
    capacity: 40,
    startDate: "01 Dec 2026",
    endDate: "30 Mar 2027",
    schedule: ["Monday", "Wednesday", "Friday"],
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
    schedule: ["Tuesday", "Thursday"],
    time: "02:00 PM – 03:30 PM",
    instructor: "You",
    status: "Active",
  },
];

const demoStudents = [
  {
    id: "STU001",
    name: "Aarav Sharma",
    email: "aarav.sharma@gmail.com",
    phone: "+91 98765 43210",
    progress: 78,
    status: "Active",
  },
  {
    id: "STU002",
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    phone: "+91 98765 12340",
    progress: 92,
    status: "Active",
  },
  {
    id: "STU003",
    name: "Rahul Mehta",
    email: "rahul.mehta@gmail.com",
    phone: "+91 98765 23450",
    progress: 56,
    status: "Active",
  },
  {
    id: "STU004",
    name: "Ananya Singh",
    email: "ananya.singh@gmail.com",
    phone: "+91 98765 34560",
    progress: 34,
    status: "Inactive",
  },
];

export default function BatchDetails() {
  const { batchId } = useParams();
  const [search, setSearch] = useState("");

  const savedBatches = JSON.parse(
    localStorage.getItem("instructorBatches") || "[]"
  );

  const batch = [...demoBatches, ...savedBatches].find(
    (item) => item.id === batchId
  );

  const allStudents = JSON.parse(
    localStorage.getItem("instructorStudents") || "[]"
  );

  const students = useMemo(() => {
    const batchStudents = allStudents.filter(
      (student) => student.batch === batch?.name ||
        student.batch === batch?.id
    );

    const records = batchStudents.length ? batchStudents : demoStudents;

    return records.filter((student) => {
      const query = search.toLowerCase();

      return (
        (student.name || "").toLowerCase().includes(query) ||
        (student.email || "").toLowerCase().includes(query) ||
        (student.id || "").toLowerCase().includes(query)
      );
    });
  }, [allStudents, batch, search]);

  if (!batch) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <h2 className="text-lg font-semibold text-slate-900">
          Batch not found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          This batch may have been removed or does not exist.
        </p>
        <Link
          to="/instructor/batches"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to batches
        </Link>
      </div>
    );
  }

  const statusStyles = {
    Active: "bg-emerald-50 text-emerald-700",
    Completed: "bg-blue-50 text-blue-700",
    Draft: "bg-slate-100 text-slate-600",
  };

  return (
    <div className="mx-auto max-w-8xl space-y-7 pb-10">
      {/* Header */}
      <div>
        <Link
          to="/instructor/batches"
          className="mb-5 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to batches
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-sm font-medium text-indigo-600">
              BATCH MANAGEMENT / {batch.id}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                {batch.name}
              </h1>
              <span
                className={`rounded-full px-3 py-1 text-xs font-medium ${
                  statusStyles[batch.status] || "bg-slate-100 text-slate-600"
                }`}
              >
                {batch.status}
              </span>
            </div>
            <p className="mt-2 text-sm text-slate-500">{batch.course}</p>
          </div>
        </div>
      </div>

      {/* Overview cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Enrolled students</p>
            <Users size={19} className="text-slate-400" />
          </div>
          <h2 className="mt-4 text-2xl font-semibold text-slate-900">
            {batch.students}
            <span className="ml-1 text-sm font-normal text-slate-400">
              / {batch.capacity}
            </span>
          </h2>
          <p className="mt-1 text-xs text-slate-400">Batch capacity</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Course</p>
            <BookOpen size={19} className="text-slate-400" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">
            {batch.course}
          </h2>
          <p className="mt-1 text-xs text-slate-400">Assigned course</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Start date</p>
            <CalendarDays size={19} className="text-slate-400" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            {batch.startDate}
          </h2>
          <p className="mt-1 text-xs text-slate-400">Batch commencement</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">Class timing</p>
            <Clock3 size={19} className="text-slate-400" />
          </div>
          <h2 className="mt-4 text-base font-semibold text-slate-900">
            {batch.time}
          </h2>
          <p className="mt-1 text-xs text-slate-400">Regular class hours</p>
        </div>
      </div>

      {/* Batch information */}
      <div className="grid gap-6 lg:grid-cols-3">
        <section className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-2">
          <h2 className="font-semibold text-slate-900">Batch information</h2>
          <p className="mt-1 text-sm text-slate-500">
            Overview of this learning group.
          </p>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs text-slate-400">Batch ID</p>
              <p className="mt-1 text-sm font-medium text-slate-800">
                {batch.id}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Instructor</p>
              <p className="mt-1 text-sm font-medium text-slate-800">
                {batch.instructor}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Start date</p>
              <p className="mt-1 text-sm font-medium text-slate-800">
                {batch.startDate}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">End date</p>
              <p className="mt-1 text-sm font-medium text-slate-800">
                {batch.endDate}
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className="text-xs text-slate-400">Class days</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {batch.schedule?.map((day) => (
                  <span
                    key={day}
                    className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-700"
                  >
                    {day}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-semibold text-slate-900">Enrollment capacity</h2>
          <p className="mt-1 text-sm text-slate-500">
            Current student enrollment.
          </p>

          <div className="mt-7">
            <div className="flex items-end justify-between">
              <h3 className="text-3xl font-semibold text-slate-900">
                {batch.students}
              </h3>
              <p className="text-sm text-slate-500">
                of {batch.capacity} seats
              </p>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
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

            <p className="mt-3 text-xs text-slate-500">
              {Math.max(batch.capacity - batch.students, 0)} seats available
            </p>
          </div>
        </section>
      </div>

      {/* Students table */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              Enrolled students
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {students.length} matching student records
            </p>
          </div>

          <div className="relative">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search students..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-indigo-500 sm:w-72"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Contact</th>
                <th className="px-5 py-4">Progress</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {students.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
                        {student.initials ||
                          student.name?.split(" ").map((part) => part[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          {student.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {student.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm text-slate-700">
                      <Mail size={13} className="mr-1 inline text-slate-400" />
                      {student.email}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      <Phone size={12} className="mr-1 inline" />
                      {student.phone || "Not provided"}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-indigo-600"
                          style={{ width: `${student.progress || 0}%` }}
                        />
                      </div>
                      <span className="text-xs text-slate-600">
                        {student.progress || 0}%
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                      {student.status || "Active"}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <Link
                      to={`/instructor/students/${student.id}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                      <Eye size={14} />
                      View profile
                    </Link>
                  </td>
                </tr>
              ))}

              {students.length === 0 && (
                <tr>
                  <td colSpan="5" className="px-5 py-12 text-center text-sm text-slate-500">
                    No students found in this batch.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
