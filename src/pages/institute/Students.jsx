
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  Download,
  Users,
  UserCheck,
  UserX,
  GraduationCap,
  MoreHorizontal,
  Eye,
  Mail,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";

const initialStudents = [
  {
    id: "STU001",
    name: "Aarav Sharma",
    email: "aarav.sharma@gmail.com",
    phone: "+91 98765 43210",
    course: "Full Stack Development",
    batch: "Batch A",
    enrollmentDate: "02 Dec 2026",
    progress: 78,
    status: "Active",
  },
  {
    id: "STU002",
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    phone: "+91 98765 12340",
    course: "JavaScript Fundamentals",
    batch: "Batch B",
    enrollmentDate: "28 Nov 2026",
    progress: 92,
    status: "Active",
  },
  {
    id: "STU003",
    name: "Rahul Mehta",
    email: "rahul.mehta@gmail.com",
    phone: "+91 98765 45670",
    course: "React Development",
    batch: "Batch C",
    enrollmentDate: "20 Nov 2026",
    progress: 45,
    status: "Active",
  },
  {
    id: "STU004",
    name: "Sneha Patel",
    email: "sneha.patel@gmail.com",
    phone: "+91 98765 98760",
    course: "Full Stack Development",
    batch: "Batch A",
    enrollmentDate: "15 Nov 2026",
    progress: 65,
    status: "Active",
  },
  {
    id: "STU005",
    name: "Rohan Gupta",
    email: "rohan.gupta@gmail.com",
    phone: "+91 98765 22220",
    course: "JavaScript Fundamentals",
    batch: "Batch B",
    enrollmentDate: "10 Nov 2026",
    progress: 30,
    status: "Inactive",
  },
  {
    id: "STU006",
    name: "Ananya Singh",
    email: "ananya.singh@gmail.com",
    phone: "+91 98765 33330",
    course: "Node.js Development",
    batch: "Batch D",
    enrollmentDate: "05 Nov 2026",
    progress: 100,
    status: "Completed",
  },
];

const statCards = [
  {
    title: "Total Students",
    icon: Users,
    color: "bg-indigo-50 text-indigo-600",
    getValue: (students) => students.length,
  },
  {
    title: "Active Students",
    icon: UserCheck,
    color: "bg-emerald-50 text-emerald-600",
    getValue: (students) =>
      students.filter((student) => student.status === "Active").length,
  },
  {
    title: "Inactive Students",
    icon: UserX,
    color: "bg-amber-50 text-amber-600",
    getValue: (students) =>
      students.filter((student) => student.status === "Inactive").length,
  },
  {
    title: "Completed Students",
    icon: GraduationCap,
    color: "bg-violet-50 text-violet-600",
    getValue: (students) =>
      students.filter((student) => student.status === "Completed").length,
  },
];

export default function InstituteStudents() {
  const [students, setStudents] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("instituteStudents") || "null"
      );
      return saved || initialStudents;
    } catch {
      return initialStudents;
    }
  });

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [course, setCourse] = useState("All");
  const [openMenu, setOpenMenu] = useState(null);

  const courses = [...new Set(students.map((student) => student.course))];

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(searchText) ||
        student.email.toLowerCase().includes(searchText) ||
        student.id.toLowerCase().includes(searchText);

      const matchesStatus =
        status === "All" || student.status === status;

      const matchesCourse =
        course === "All" || student.course === course;

      return matchesSearch && matchesStatus && matchesCourse;
    });
  }, [students, search, status, course]);

  const updateStatus = (studentId, newStatus) => {
    const updated = students.map((student) =>
      student.id === studentId
        ? { ...student, status: newStatus }
        : student
    );

    setStudents(updated);
    localStorage.setItem("instituteStudents", JSON.stringify(updated));
    setOpenMenu(null);
  };

  const exportCSV = () => {
    const headers = [
      "Student ID",
      "Name",
      "Email",
      "Phone",
      "Course",
      "Batch",
      "Enrollment Date",
      "Progress",
      "Status",
    ];

    const rows = filteredStudents.map((student) => [
      student.id,
      student.name,
      student.email,
      student.phone,
      student.course,
      student.batch,
      student.enrollmentDate,
      `${student.progress}%`,
      student.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "institute-students.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const statusStyles = {
    Active: "bg-emerald-50 text-emerald-700",
    Inactive: "bg-amber-50 text-amber-700",
    Completed: "bg-blue-50 text-blue-700",
  };

  return (
    <div className="space-y-7 pb-10">
      {/* Page heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-indigo-600">
            Institute Management
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Students
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage student records, enrollments and learning activity.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Download size={17} />
            Export
          </button>

          <Link
            to="/institute/students/create"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Plus size={17} />
            Add student
          </Link>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{item.title}</p>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.color}`}
                >
                  <Icon size={19} />
                </div>
              </div>

              <h2 className="mt-4 text-2xl font-semibold text-slate-900">
                {item.getValue(students)}
              </h2>
            </div>
          );
        })}
      </section>

      {/* Student directory */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Student directory
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View and manage all students enrolled in your institute.
            </p>
          </div>

          <span className="text-sm text-slate-500">
            {filteredStudents.length} students found
          </span>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name, email or student ID..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="relative">
              <SlidersHorizontal
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value)}
                className="appearance-none rounded-lg border border-slate-200 bg-white py-2.5 pl-9 pr-9 text-sm text-slate-600 outline-none focus:border-indigo-500"
              >
                <option value="All">All statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Completed">Completed</option>
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            <select
              value={course}
              onChange={(e) => setCourse(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-indigo-500"
            >
              <option value="All">All courses</option>
              {courses.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Course / Batch</th>
                <th className="px-5 py-4">Enrollment date</th>
                <th className="px-5 py-4">Progress</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  className="transition hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
                        {student.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {student.name}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                          <Mail size={12} />
                          {student.email}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {student.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {student.course}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {student.batch}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {student.enrollmentDate}
                  </td>

                  <td className="px-5 py-4">
                    <div className="w-32">
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-xs font-medium text-slate-700">
                          {student.progress}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-indigo-500"
                          style={{
                            width: `${Math.min(
                              100,
                              Math.max(0, Number(student.progress) || 0)
                            )}%`,
                          }}
                        />
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        statusStyles[student.status] ||
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="relative inline-flex items-center gap-2">
                      <Link
                        to={`/institute/students/${student.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                      >
                        <Eye size={14} />
                        View
                      </Link>

                      <button
                        onClick={() =>
                          setOpenMenu(
                            openMenu === student.id ? null : student.id
                          )
                        }
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {openMenu === student.id && (
                        <div className="absolute right-0 top-10 z-10 w-40 rounded-lg border border-slate-200 bg-white p-1 text-left shadow-lg">
                          {["Active", "Inactive", "Completed"]
                            .filter((value) => value !== student.status)
                            .map((value) => (
                              <button
                                key={value}
                                onClick={() =>
                                  updateStatus(student.id, value)
                                }
                                className="block w-full rounded-md px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50"
                              >
                                Mark {value}
                              </button>
                            ))}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-5 py-16 text-center">
                    <Users
                      size={30}
                      className="mx-auto mb-3 text-slate-300"
                    />
                    <p className="text-sm font-medium text-slate-700">
                      No students found
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      Try changing your search or filters.
                    </p>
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
