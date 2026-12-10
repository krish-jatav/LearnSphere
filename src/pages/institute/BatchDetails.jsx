
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Pencil,
  Users,
  BookOpen,
  CalendarDays,
  Clock3,
  UserRound,
  Layers3,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
} from "lucide-react";

const demoBatches = [
  {
    id: "BAT001",
    name: "Full Stack - Morning",
    course: "Full Stack Web Development",
    courseId: "CRS001",
    instructor: "Rahul Sharma",
    instructorId: "",
    students: 28,
    capacity: 35,
    startDate: "2026-12-01",
    endDate: "2027-05-30",
    schedule: "Monday, Tuesday, Wednesday, Thursday, Friday",
    time: "09:00 AM - 11:00 AM",
    status: "Active",
    description: "Morning batch for full-stack web development students.",
  },
  {
    id: "BAT002",
    name: "JavaScript - Evening",
    course: "JavaScript Fundamentals",
    courseId: "CRS002",
    instructor: "Priya Singh",
    instructorId: "",
    students: 22,
    capacity: 30,
    startDate: "2026-12-05",
    endDate: "2027-03-05",
    schedule: "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday",
    time: "06:00 PM - 08:00 PM",
    status: "Active",
    description: "Evening batch for JavaScript learners.",
  },
];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700",
  Upcoming: "bg-blue-50 text-blue-700",
  Completed: "bg-slate-100 text-slate-600",
  Inactive: "bg-red-50 text-red-700",
};

const formatDate = (date) => {
  if (!date) return "Not set";

  const parsed = new Date(
    /^\d{4}-\d{2}-\d{2}$/.test(date) ? `${date}T00:00:00` : date
  );

  if (Number.isNaN(parsed.getTime())) return date;

  return parsed.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function BatchDetails() {
  const { batchId } = useParams();

  const [batch, setBatch] = useState(null);
  const [students, setStudents] = useState([]);
  const [instructor, setInstructor] = useState(null);

  useEffect(() => {
    const savedBatches = JSON.parse(
      localStorage.getItem("instituteBatches") || "[]"
    );

    const savedStudents = JSON.parse(
      localStorage.getItem("instituteStudents") || "[]"
    );

    const savedInstructors = JSON.parse(
      localStorage.getItem("instituteInstructors") || "[]"
    );

    const allBatches = [...demoBatches];

    savedBatches.forEach((saved) => {
      const index = allBatches.findIndex(
        (item) => item.id === saved.id
      );

      if (index >= 0) {
        allBatches[index] = saved;
      } else {
        allBatches.push(saved);
      }
    });

    const selectedBatch = allBatches.find(
      (item) => item.id === batchId
    );

    setBatch(selectedBatch || null);

    if (selectedBatch) {
      const assignedStudents = savedStudents.filter(
        (student) =>
          student.batch === selectedBatch.name ||
          student.batch === selectedBatch.id ||
          student.batchId === selectedBatch.id
      );

      setStudents(assignedStudents);

      const selectedInstructor = savedInstructors.find(
        (item) => item.id === selectedBatch.instructorId
      );

      setInstructor(selectedInstructor || null);
    }
  }, [batchId]);

  if (!batch) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <Layers3 size={40} className="mb-4 text-slate-300" />
        <h2 className="text-xl font-semibold text-slate-800">
          Batch not found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          This batch does not exist or may have been removed.
        </p>
        <Link
          to="/institute/batches"
          className="mt-5 rounded-lg bg-slate-900 px-5 py-2.5 text-sm text-white"
        >
          Back to Batches
        </Link>
      </div>
    );
  }

  const capacity = Number(batch.capacity || 0);
  const enrolled = Number(batch.students ?? students.length);
  const availableSeats = Math.max(capacity - enrolled, 0);
  const enrollmentPercentage = capacity
    ? Math.min((enrolled / capacity) * 100, 100)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          to="/institute/batches"
          className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to Batches
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                {batch.id}
              </span>

              <span
                className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                  statusStyles[batch.status] ||
                  "bg-slate-100 text-slate-600"
                }`}
              >
                {batch.status}
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              {batch.name}
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Manage batch details, schedule and student enrollment.
            </p>
          </div>

          <Link
            to={`/institute/batches/${batch.id}/edit`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Pencil size={15} />
            Edit Batch
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Enrolled Students",
            value: enrolled,
            icon: Users,
          },
          {
            label: "Total Capacity",
            value: capacity,
            icon: Layers3,
          },
          {
            label: "Available Seats",
            value: availableSeats,
            icon: GraduationCap,
          },
          {
            label: "Course Duration",
            value: batch.duration || "Not set",
            icon: Clock3,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{item.label}</p>
                <Icon size={19} className="text-slate-400" />
              </div>
              <h3 className="mt-4 text-2xl font-semibold text-slate-900">
                {item.value}
              </h3>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Main section */}
        <div className="space-y-6 xl:col-span-2">
          {/* Batch overview */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                <Layers3 size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Batch Overview
                </h2>
                <p className="text-xs text-slate-500">
                  General information about this batch
                </p>
              </div>
            </div>

            <p className="text-sm leading-7 text-slate-600">
              {batch.description || "No batch description has been added."}
            </p>

            <div className="mt-6 grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-2">
              <div>
                <p className="text-xs text-slate-400">Assigned Course</p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {batch.course}
                </p>
                {batch.courseId && (
                  <Link
                    to={`/institute/courses/${batch.courseId}`}
                    className="mt-2 inline-block text-xs font-medium text-blue-600 hover:text-blue-700"
                  >
                    View Course
                  </Link>
                )}
              </div>

              <div>
                <p className="text-xs text-slate-400">Instructor</p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {batch.instructor || "Not assigned"}
                </p>
                {batch.instructorId && (
                  <Link
                    to={`/institute/instructors/${batch.instructorId}`}
                    className="mt-2 inline-block text-xs font-medium text-blue-600 hover:text-blue-700"
                  >
                    View Instructor
                  </Link>
                )}
              </div>
            </div>
          </section>

          {/* Schedule */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-violet-50 p-2.5 text-violet-600">
                <CalendarDays size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Batch Schedule
                </h2>
                <p className="text-xs text-slate-500">
                  Class timing and duration
                </p>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Start Date</p>
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  {formatDate(batch.startDate)}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-slate-500">End Date</p>
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  {formatDate(batch.endDate)}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Class Days</p>
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  {batch.schedule || "Not scheduled"}
                </p>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Class Timing</p>
                <p className="mt-2 text-sm font-semibold text-slate-800">
                  {batch.time || "Not scheduled"}
                </p>
              </div>
            </div>
          </section>

          {/* Student directory */}
          <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
            <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Enrolled Students
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {students.length} matching student records
                </p>
              </div>

              <Link
                to="/institute/students"
                className="text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                Student Directory
              </Link>
            </div>

            {students.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] text-left">
                  <thead className="bg-slate-50">
                    <tr className="text-xs uppercase text-slate-500">
                      <th className="px-5 py-3">Student</th>
                      <th className="px-5 py-3">Email</th>
                      <th className="px-5 py-3">Progress</th>
                      <th className="px-5 py-3">Status</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {students.map((student) => (
                      <tr key={student.id} className="hover:bg-slate-50">
                        <td className="px-5 py-4">
                          <Link
                            to={`/institute/students/${student.id}`}
                            className="text-sm font-medium text-slate-800 hover:text-blue-600"
                          >
                            {student.name}
                          </Link>
                          <p className="mt-1 text-xs text-slate-400">
                            {student.id}
                          </p>
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-500">
                          {student.email || "Not provided"}
                        </td>

                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <div className="h-1.5 w-20 overflow-hidden rounded-full bg-slate-100">
                              <div
                                className="h-full rounded-full bg-blue-600"
                                style={{
                                  width: `${Math.min(
                                    Number(student.progress || 0),
                                    100
                                  )}%`,
                                }}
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
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="px-5 py-12 text-center">
                <Users
                  size={32}
                  className="mx-auto mb-3 text-slate-300"
                />
                <p className="text-sm font-medium text-slate-700">
                  No enrolled student records found
                </p>
                <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-400">
                  Students will appear here after their institute student
                  records are assigned to this batch.
                </p>
              </div>
            )}
          </section>
        </div>

        {/* Right information */}
        <div className="space-y-6">
          {/* Instructor card */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-slate-900">
              Instructor Information
            </h2>

            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                <UserRound size={20} />
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {instructor?.name || batch.instructor || "Not assigned"}
                </p>
                <p className="text-xs text-slate-500">
                  Assigned Instructor
                </p>
              </div>
            </div>

            {instructor && (
              <div className="mt-5 space-y-4 border-t border-slate-100 pt-5">
                {instructor.email && (
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Mail size={16} className="text-slate-400" />
                    <span className="break-all">{instructor.email}</span>
                  </div>
                )}

                {instructor.phone && (
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <Phone size={16} className="text-slate-400" />
                    {instructor.phone}
                  </div>
                )}

                {instructor.specialization && (
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <GraduationCap size={16} className="text-slate-400" />
                    {instructor.specialization}
                  </div>
                )}

                {instructor.city && (
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <MapPin size={16} className="text-slate-400" />
                    {instructor.city}
                  </div>
                )}

                <Link
                  to={`/institute/instructors/${instructor.id}`}
                  className="block pt-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  View Instructor Profile
                </Link>
              </div>
            )}
          </section>

          {/* Capacity */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-slate-900">
              Enrollment Capacity
            </h2>

            <div className="mt-5 flex items-end justify-between">
              <div>
                <p className="text-3xl font-semibold text-slate-900">
                  {enrolled}
                  <span className="text-base font-normal text-slate-400">
                    {" "}/ {capacity}
                  </span>
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Students enrolled
                </p>
              </div>

              <p className="text-sm font-semibold text-slate-700">
                {Math.round(enrollmentPercentage)}%
              </p>
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-blue-600 transition-all"
                style={{ width: `${enrollmentPercentage}%` }}
              />
            </div>

            <div className="mt-4 flex justify-between text-xs text-slate-500">
              <span>Available seats</span>
              <span className="font-medium text-slate-700">
                {availableSeats}
              </span>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
