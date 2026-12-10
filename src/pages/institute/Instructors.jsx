
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  Plus,
  Download,
  GraduationCap,
  UserCheck,
  UserX,
  BookOpen,
  Mail,
  Phone,
  MoreHorizontal,
  Eye,
  SlidersHorizontal,
  ChevronDown,
} from "lucide-react";

const initialInstructors = [
  {
    id: "INS001",
    name: "Rahul Sharma",
    email: "rahul.sharma@gmail.com",
    phone: "+91 98765 11111",
    specialization: "Frontend Development",
    courses: ["React Development", "JavaScript Fundamentals"],
    batches: ["Batch A", "Batch B"],
    students: 86,
    joiningDate: "10 Jan 2025",
    status: "Active",
  },
  {
    id: "INS002",
    name: "Priya Singh",
    email: "priya.singh@gmail.com",
    phone: "+91 98765 22222",
    specialization: "Full Stack Development",
    courses: ["Full Stack Development"],
    batches: ["Batch C"],
    students: 42,
    joiningDate: "15 Mar 2025",
    status: "Active",
  },
  {
    id: "INS003",
    name: "Amit Verma",
    email: "amit.verma@gmail.com",
    phone: "+91 98765 33333",
    specialization: "Backend Development",
    courses: ["Node.js Development", "API Development"],
    batches: ["Batch D", "Batch E"],
    students: 64,
    joiningDate: "02 Jun 2025",
    status: "Active",
  },
  {
    id: "INS004",
    name: "Neha Gupta",
    email: "neha.gupta@gmail.com",
    phone: "+91 98765 44444",
    specialization: "UI/UX Design",
    courses: ["UI/UX Design Fundamentals"],
    batches: ["Batch F"],
    students: 28,
    joiningDate: "20 Aug 2025",
    status: "Inactive",
  },
  {
    id: "INS005",
    name: "Karan Patel",
    email: "karan.patel@gmail.com",
    phone: "+91 98765 55555",
    specialization: "Database Management",
    courses: ["SQL and Database"],
    batches: ["Batch G"],
    students: 36,
    joiningDate: "05 Feb 2026",
    status: "Active",
  },
];

const statCards = [
  {
    title: "Total Instructors",
    icon: GraduationCap,
    color: "bg-indigo-50 text-indigo-600",
    getValue: (data) => data.length,
  },
  {
    title: "Active Instructors",
    icon: UserCheck,
    color: "bg-emerald-50 text-emerald-600",
    getValue: (data) =>
      data.filter((item) => item.status === "Active").length,
  },
  {
    title: "Inactive Instructors",
    icon: UserX,
    color: "bg-amber-50 text-amber-600",
    getValue: (data) =>
      data.filter((item) => item.status === "Inactive").length,
  },
  {
    title: "Assigned Students",
    icon: BookOpen,
    color: "bg-violet-50 text-violet-600",
    getValue: (data) =>
      data.reduce((total, item) => total + (Number(item.students) || 0), 0),
  },
];

export default function InstituteInstructors() {
  const [instructors, setInstructors] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("instituteInstructors") || "null"
      );
      return saved || initialInstructors;
    } catch {
      return initialInstructors;
    }
  });

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [specialization, setSpecialization] = useState("All");
  const [openMenu, setOpenMenu] = useState(null);

  const specializations = [
    ...new Set(instructors.map((item) => item.specialization).filter(Boolean)),
  ];

  const filteredInstructors = useMemo(() => {
    return instructors.filter((instructor) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        instructor.name.toLowerCase().includes(searchText) ||
        instructor.email.toLowerCase().includes(searchText) ||
        instructor.id.toLowerCase().includes(searchText) ||
        instructor.specialization.toLowerCase().includes(searchText);

      const matchesStatus =
        status === "All" || instructor.status === status;

      const matchesSpecialization =
        specialization === "All" ||
        instructor.specialization === specialization;

      return matchesSearch && matchesStatus && matchesSpecialization;
    });
  }, [instructors, search, status, specialization]);

  const updateStatus = (id, newStatus) => {
    const updated = instructors.map((item) =>
      item.id === id ? { ...item, status: newStatus } : item
    );

    setInstructors(updated);
    localStorage.setItem("instituteInstructors", JSON.stringify(updated));
    setOpenMenu(null);
  };

  const exportCSV = () => {
    const headers = [
      "Instructor ID",
      "Name",
      "Email",
      "Phone",
      "Specialization",
      "Courses",
      "Batches",
      "Students",
      "Joining Date",
      "Status",
    ];

    const rows = filteredInstructors.map((item) => [
      item.id,
      item.name,
      item.email,
      item.phone,
      item.specialization,
      (item.courses || []).join("; "),
      (item.batches || []).join("; "),
      item.students,
      item.joiningDate,
      item.status,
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
    link.download = "institute-instructors.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const statusStyles = {
    Active: "bg-emerald-50 text-emerald-700",
    Inactive: "bg-amber-50 text-amber-700",
  };

  return (
    <div className="space-y-7 pb-10">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-indigo-600">
            Institute Management
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Instructors
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage teaching staff, course assignments and instructor activity.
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
            to="/institute/instructors/create"
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Plus size={17} />
            Add instructor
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
                {item.getValue(instructors)}
              </h2>
            </div>
          );
        })}
      </section>

      {/* Instructor directory */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Instructor directory
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View instructor profiles and their teaching assignments.
            </p>
          </div>

          <span className="text-sm text-slate-500">
            {filteredInstructors.length} instructors found
          </span>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-3 border-b border-slate-100 p-5 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search instructor by name, email or ID..."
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
              </select>
              <ChevronDown
                size={15}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>

            <select
              value={specialization}
              onChange={(e) => setSpecialization(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-indigo-500"
            >
              <option value="All">All specializations</option>
              {specializations.map((item) => (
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
                <th className="px-5 py-4">Instructor</th>
                <th className="px-5 py-4">Specialization</th>
                <th className="px-5 py-4">Assigned courses</th>
                <th className="px-5 py-4">Batches</th>
                <th className="px-5 py-4">Students</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredInstructors.map((instructor) => (
                <tr
                  key={instructor.id}
                  className="transition hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-sm font-semibold text-indigo-700">
                        {instructor.name
                          .split(" ")
                          .map((part) => part[0])
                          .join("")
                          .slice(0, 2)}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {instructor.name}
                        </p>
                        <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                          <Mail size={12} />
                          {instructor.email}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          {instructor.id}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {instructor.specialization}
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex flex-wrap gap-1.5">
                      {(instructor.courses || []).map((item) => (
                        <span
                          key={item}
                          className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {(instructor.batches || []).join(", ") || "—"}
                  </td>

                  <td className="px-5 py-4 text-sm font-medium text-slate-700">
                    {instructor.students}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${
                        statusStyles[instructor.status] ||
                        "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {instructor.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="relative inline-flex items-center gap-2">
                      <Link
                        to={`/institute/instructors/${instructor.id}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                      >
                        <Eye size={14} />
                        View
                      </Link>

                      <button
                        onClick={() =>
                          setOpenMenu(
                            openMenu === instructor.id
                              ? null
                              : instructor.id
                          )
                        }
                        className="rounded-lg p-2 text-slate-400 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {openMenu === instructor.id && (
                        <div className="absolute right-0 top-10 z-10 w-40 rounded-lg border border-slate-200 bg-white p-1 text-left shadow-lg">
                          {["Active", "Inactive"]
                            .filter((value) => value !== instructor.status)
                            .map((value) => (
                              <button
                                key={value}
                                onClick={() =>
                                  updateStatus(instructor.id, value)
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

              {filteredInstructors.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-16 text-center">
                    <GraduationCap
                      size={30}
                      className="mx-auto mb-3 text-slate-300"
                    />
                    <p className="text-sm font-medium text-slate-700">
                      No instructors found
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
