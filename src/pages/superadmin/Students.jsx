
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  BookOpen,
  MoreHorizontal,
  Eye,
  Ban,
  CheckCircle2,
  X,
  Mail,
  CalendarDays,
  Building2,
  Download,
  GraduationCap,
} from "lucide-react";

const initialStudents = [
  {
    id: "STU001",
    name: "Aarav Sharma",
    email: "aarav@gmail.com",
    phone: "+91 98765 43210",
    institute: "TechBridge Academy",
    course: "Full Stack Web Development",
    progress: 78,
    joined: "20 Nov 2026",
    lastActive: "Today, 10:30 AM",
    status: "Active",
  },
  {
    id: "STU002",
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "+91 98765 12340",
    institute: "Bright Future Institute",
    course: "JavaScript Fundamentals",
    progress: 92,
    joined: "22 Nov 2026",
    lastActive: "Today, 09:15 AM",
    status: "Active",
  },
  {
    id: "STU003",
    name: "Rohan Patel",
    email: "rohan@gmail.com",
    phone: "+91 98765 11111",
    institute: "TechBridge Academy",
    course: "React Development",
    progress: 45,
    joined: "25 Nov 2026",
    lastActive: "Yesterday",
    status: "Active",
  },
  {
    id: "STU004",
    name: "Sneha Kapoor",
    email: "sneha@gmail.com",
    phone: "+91 98765 22222",
    institute: "CodeCraft Learning",
    course: "Python Programming",
    progress: 0,
    joined: "28 Nov 2026",
    lastActive: "Not active yet",
    status: "Pending",
  },
  {
    id: "STU005",
    name: "Vikram Singh",
    email: "vikram@gmail.com",
    phone: "+91 98765 33333",
    institute: "Digital Learning Hub",
    course: "UI/UX Design",
    progress: 31,
    joined: "03 Dec 2026",
    lastActive: "05 Dec 2026",
    status: "Suspended",
  },
  {
    id: "STU006",
    name: "Ananya Rao",
    email: "ananya@gmail.com",
    phone: "+91 98765 44444",
    institute: "NextGen Skills",
    course: "Data Analytics",
    progress: 64,
    joined: "05 Dec 2026",
    lastActive: "Today, 08:45 AM",
    status: "Active",
  },
  {
    id: "STU007",
    name: "Karan Malhotra",
    email: "karan@gmail.com",
    phone: "+91 98765 55555",
    institute: "Bright Future Institute",
    course: "Java Programming",
    progress: 88,
    joined: "06 Dec 2026",
    lastActive: "Today, 11:00 AM",
    status: "Active",
  },
];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Suspended: "bg-red-50 text-red-700",
};

export default function Students() {
  const [students, setStudents] = useState(() => {
    const saved = localStorage.getItem("superAdminStudents");
    return saved ? JSON.parse(saved) : initialStudents;
  });

  const [search, setSearch] = useState("");
  const [instituteFilter, setInstituteFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    localStorage.setItem("superAdminStudents", JSON.stringify(students));
  }, [students]);

  const institutes = useMemo(
    () => [...new Set(students.map((student) => student.institute))],
    [students]
  );

  const stats = [
    {
      label: "Total Students",
      value: students.length,
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Active Students",
      value: students.filter((s) => s.status === "Active").length,
      icon: UserCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Pending Students",
      value: students.filter((s) => s.status === "Pending").length,
      icon: GraduationCap,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Suspended Students",
      value: students.filter((s) => s.status === "Suspended").length,
      icon: UserX,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const value = search.toLowerCase();

      const matchesSearch =
        student.name.toLowerCase().includes(value) ||
        student.email.toLowerCase().includes(value) ||
        student.id.toLowerCase().includes(value);

      const matchesInstitute =
        instituteFilter === "All" ||
        student.institute === instituteFilter;

      const matchesStatus =
        statusFilter === "All" || student.status === statusFilter;

      return matchesSearch && matchesInstitute && matchesStatus;
    });
  }, [students, search, instituteFilter, statusFilter]);

  const updateStatus = (id, status) => {
    setStudents((previous) =>
      previous.map((student) =>
        student.id === id ? { ...student, status } : student
      )
    );
    setOpenMenu(null);
  };

  const exportCSV = () => {
    const headers = [
      "Student ID",
      "Name",
      "Email",
      "Phone",
      "Institute",
      "Course",
      "Progress",
      "Joined",
      "Status",
    ];

    const rows = filteredStudents.map((student) => [
      student.id,
      student.name,
      student.email,
      student.phone,
      student.institute,
      student.course,
      `${student.progress}%`,
      student.joined,
      student.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value).replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "learnsphere-students.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-7">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">
            Platform Management / Students
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Student Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor and manage students across all LearnSphere institutes.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      <p className="text-xs text-slate-400">
        Demo records for frontend testing. Not live platform data.
      </p>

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
                <div className={`rounded-lg p-2 ${stat.bg}`}>
                  <Icon size={18} className={stat.color} />
                </div>
              </div>
              <p className="mt-4 text-2xl font-semibold text-slate-900">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Student directory */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              All Students
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Platform-wide student directory.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search students..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-56"
              />
            </div>

            <select
              value={instituteFilter}
              onChange={(e) => setInstituteFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All institutes</option>
              {institutes.map((institute) => (
                <option key={institute} value={institute}>
                  {institute}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Student</th>
                <th className="px-5 py-4 font-medium">Institute</th>
                <th className="px-5 py-4 font-medium">Course</th>
                <th className="px-5 py-4 font-medium">Progress</th>
                <th className="px-5 py-4 font-medium">Last Active</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-sm font-semibold text-blue-700">
                        {student.name
                          .split(" ")
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          {student.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {student.id} · {student.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {student.institute}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {student.course}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-blue-600"
                          style={{ width: `${student.progress}%` }}
                        />
                      </div>
                      <span className="text-xs font-medium text-slate-600">
                        {student.progress}%
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-500">
                    {student.lastActive}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[student.status]}`}
                    >
                      {student.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() =>
                          setOpenMenu(
                            openMenu === student.id ? null : student.id
                          )
                        }
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {openMenu === student.id && (
                        <div className="absolute right-0 z-20 mt-1 w-48 rounded-lg border border-slate-200 bg-white p-1 text-left shadow-lg">
                          <button
                            onClick={() => {
                              setSelectedStudent(student);
                              setOpenMenu(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={15} />
                            View details
                          </button>

                          {student.status !== "Active" && (
                            <button
                              onClick={() =>
                                updateStatus(student.id, "Active")
                              }
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-emerald-700 hover:bg-emerald-50"
                            >
                              <CheckCircle2 size={15} />
                              Activate student
                            </button>
                          )}

                          {student.status !== "Suspended" && (
                            <button
                              onClick={() =>
                                updateStatus(student.id, "Suspended")
                              }
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                              <Ban size={15} />
                              Suspend student
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center">
                    <Users size={28} className="mx-auto text-slate-300" />
                    <p className="mt-3 text-sm font-medium text-slate-700">
                      No students found
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-4 text-sm text-slate-500">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      </div>

      {/* Student details modal */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Student Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedStudent.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-700">
                  {selectedStudent.name
                    .split(" ")
                    .map((word) => word[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    {selectedStudent.name}
                  </p>
                  <p className="text-sm text-slate-500">
                    {selectedStudent.email}
                  </p>
                </div>
              </div>

              {[
                ["Phone", selectedStudent.phone, Mail],
                ["Institute", selectedStudent.institute, Building2],
                ["Course", selectedStudent.course, BookOpen],
                ["Enrollment date", selectedStudent.joined, CalendarDays],
                ["Learning progress", `${selectedStudent.progress}%`, GraduationCap],
                ["Last active", selectedStudent.lastActive, CheckCircle2],
                ["Account status", selectedStudent.status, UserCheck],
              ].map(([label, value, Icon]) => (
                <div
                  key={label}
                  className="flex items-center gap-3 border-b border-slate-100 pb-3 last:border-0"
                >
                  <Icon size={17} className="text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500">{label}</p>
                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end border-t border-slate-200 p-5">
              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
