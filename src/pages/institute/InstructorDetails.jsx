
import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  BookOpen,
  Users,
  GraduationCap,
  BriefcaseBusiness,
  Clock3,
  Pencil,
  MoreHorizontal,
  CheckCircle2,
  UserRound,
} from "lucide-react";

const demoInstructors = [
  {
    id: "INS001",
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    phone: "+91 98765 12345",
    initials: "RS",
    specialization: "Full Stack Development",
    qualification: "M.Tech Computer Science",
    experience: 6,
    city: "Bangalore",
    courses: ["Full Stack Development", "React Development"],
    batches: ["Batch A", "Batch B"],
    students: 64,
    joiningDate: "12 Jan 2025",
    status: "Active",
  },
  {
    id: "INS002",
    name: "Priya Singh",
    email: "priya.singh@example.com",
    phone: "+91 98765 23456",
    initials: "PS",
    specialization: "UI/UX Design",
    qualification: "B.Des Interaction Design",
    experience: 4,
    city: "Pune",
    courses: ["UI/UX Design Fundamentals"],
    batches: ["Batch C"],
    students: 32,
    joiningDate: "18 Mar 2025",
    status: "Active",
  },
  {
    id: "INS003",
    name: "Amit Verma",
    email: "amit.verma@example.com",
    phone: "+91 98765 34567",
    initials: "AV",
    specialization: "Backend Development",
    qualification: "MCA",
    experience: 5,
    city: "Bhopal",
    courses: ["Node.js Development", "SQL and Database"],
    batches: ["Batch D", "Batch E"],
    students: 48,
    joiningDate: "05 Jun 2025",
    status: "Active",
  },
];

export default function InstructorDetails() {
  const { instructorId } = useParams();

  const instructor = useMemo(() => {
    const saved = JSON.parse(
      localStorage.getItem("instituteInstructors") || "[]"
    );

    return (
      saved.find((item) => item.id === instructorId) ||
      demoInstructors.find((item) => item.id === instructorId)
    );
  }, [instructorId]);

  if (!instructor) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <UserRound size={36} className="mx-auto text-slate-300" />
        <h2 className="mt-4 text-lg font-semibold text-slate-900">
          Instructor not found
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          This instructor may have been removed or the link is incorrect.
        </p>
        <Link
          to="/institute/instructors"
          className="mt-5 inline-flex text-sm font-medium text-indigo-600 hover:text-indigo-700"
        >
          Back to instructors
        </Link>
      </div>
    );
  }

  const stats = [
    {
      label: "Assigned courses",
      value: instructor.courses?.length || 0,
      icon: BookOpen,
    },
    {
      label: "Assigned batches",
      value: instructor.batches?.length || 0,
      icon: GraduationCap,
    },
    {
      label: "Total students",
      value: instructor.students || 0,
      icon: Users,
    },
    {
      label: "Experience",
      value: `${instructor.experience || 0} years`,
      icon: BriefcaseBusiness,
    },
  ];

  return (
    <div className="mx-auto max-w-8xl space-y-6 pb-10">
      {/* Breadcrumb */}
      <div>
        <Link
          to="/institute/instructors"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to instructors
        </Link>
      </div>

      {/* Profile header */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-indigo-100 text-xl font-semibold text-indigo-700">
              {instructor.initials ||
                instructor.name
                  ?.split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                  {instructor.name}
                </h1>

                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    instructor.status === "Active"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {instructor.status}
                </span>
              </div>

              <p className="mt-1 text-sm text-slate-500">
                {instructor.specialization || "Instructor"}
              </p>

              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <Mail size={15} />
                  {instructor.email}
                </span>
                <span className="flex items-center gap-2">
                  <Phone size={15} />
                  {instructor.phone || "Not provided"}
                </span>
                {instructor.city && (
                  <span className="flex items-center gap-2">
                    <MapPin size={15} />
                    {instructor.city}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to={`/institute/instructors/${instructor.id}/edit`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Pencil size={16} />
              Edit profile
            </Link>

            <button
              type="button"
              title="More actions"
              className="rounded-lg border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
            >
              <MoreHorizontal size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <div className="rounded-lg bg-indigo-50 p-2 text-indigo-600">
                  <Icon size={18} />
                </div>
              </div>
              <p className="mt-4 text-2xl font-semibold text-slate-900">
                {stat.value}
              </p>
            </div>
          );
        })}
      </section>

      {/* Main content */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-1">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">
              Professional information
            </h2>

            <div className="mt-5 space-y-5">
              <InfoRow
                icon={GraduationCap}
                label="Qualification"
                value={instructor.qualification || "Not provided"}
              />
              <InfoRow
                icon={BriefcaseBusiness}
                label="Specialization"
                value={instructor.specialization || "Not provided"}
              />
              <InfoRow
                icon={Clock3}
                label="Experience"
                value={`${instructor.experience || 0} years`}
              />
              <InfoRow
                icon={CalendarDays}
                label="Joining date"
                value={instructor.joiningDate || "Not provided"}
              />
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">
              Contact information
            </h2>

            <div className="mt-5 space-y-5">
              <InfoRow
                icon={Mail}
                label="Email address"
                value={instructor.email}
              />
              <InfoRow
                icon={Phone}
                label="Phone number"
                value={instructor.phone || "Not provided"}
              />
              <InfoRow
                icon={MapPin}
                label="Location"
                value={instructor.city || "Not provided"}
              />
            </div>
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-6 lg:col-span-2">
          <section className="rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Assigned courses
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Courses handled by this instructor.
                </p>
              </div>
              <BookOpen size={20} className="text-slate-400" />
            </div>

            <div className="divide-y divide-slate-100">
              {instructor.courses?.length > 0 ? (
                instructor.courses.map((course, index) => (
                  <div
                    key={`${course}-${index}`}
                    className="flex items-center gap-3 p-5"
                  >
                    <div className="rounded-lg bg-indigo-50 p-3 text-indigo-600">
                      <BookOpen size={19} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-slate-800">
                        {course}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Assigned course
                      </p>
                    </div>
                    <CheckCircle2 size={18} className="text-emerald-500" />
                  </div>
                ))
              ) : (
                <EmptyState message="No courses assigned yet." />
              )}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Assigned batches
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Batches managed by this instructor.
                </p>
              </div>
              <Users size={20} className="text-slate-400" />
            </div>

            <div className="divide-y divide-slate-100">
              {instructor.batches?.length > 0 ? (
                instructor.batches.map((batch, index) => (
                  <div
                    key={`${batch}-${index}`}
                    className="flex items-center gap-3 p-5"
                  >
                    <div className="rounded-lg bg-emerald-50 p-3 text-emerald-600">
                      <Users size={19} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-800">
                        {batch}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Assigned batch
                      </p>
                    </div>
                    <span className="text-xs font-medium text-emerald-700">
                      Assigned
                    </span>
                  </div>
                ))
              ) : (
                <EmptyState message="No batches assigned yet." />
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="rounded-lg bg-slate-50 p-2 text-slate-500">
        <Icon size={17} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500">{label}</p>
        <p className="mt-1 break-words text-sm font-medium text-slate-800">
          {value}
        </p>
      </div>
    </div>
  );
}

function EmptyState({ message }) {
  return (
    <div className="p-8 text-center text-sm text-slate-500">{message}</div>
  );
}
