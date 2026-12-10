
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  Phone,
  CalendarDays,
  BookOpen,
  Clock3,
  Award,
  ClipboardCheck,
  Download,
  MoreHorizontal,
} from "lucide-react";

import { initialStudents } from "../../data/students";

const studentRecords = {
  STU001: {
    id: "STU001",
    name: "Aarav Sharma",
    email: "aarav.sharma@gmail.com",
    phone: "+91 98765 43210",
    location: "Bangalore, India",
    joined: "02 December 2026",
    batch: "Batch A",
    status: "Active",
    course: "Full Stack Web Development",
    progress: 78,
    completedLessons: 39,
    totalLessons: 50,
    studyHours: 42,
    averageScore: 86,
    attendance: 92,
    lastActive: "Today, 10:30 AM",
  },
  STU002: {
    id: "STU002",
    name: "Priya Verma",
    email: "priya.verma@gmail.com",
    phone: "+91 98765 12340",
    location: "Pune, India",
    joined: "28 November 2026",
    batch: "Batch B",
    status: "Active",
    course: "JavaScript Fundamentals",
    progress: 92,
    completedLessons: 46,
    totalLessons: 50,
    studyHours: 56,
    averageScore: 94,
    attendance: 98,
    lastActive: "Today, 09:15 AM",
  },
  STU003: {
    id: "STU003",
    name: "Rahul Mehta",
    email: "rahul.mehta@gmail.com",
    phone: "+91 98765 23451",
    location: "Ahmedabad, India",
    joined: "24 November 2026",
    batch: "Batch C",
    status: "Active",
    course: "React for Beginners",
    progress: 45,
    completedLessons: 18,
    totalLessons: 40,
    studyHours: 21,
    averageScore: 72,
    attendance: 80,
    lastActive: "Yesterday",
  },
  STU004: {
    id: "STU004",
    name: "Sneha Patel",
    email: "sneha.patel@gmail.com",
    phone: "+91 98765 34562",
    location: "Surat, India",
    joined: "19 November 2026",
    batch: "Batch A",
    status: "Completed",
    course: "Full Stack Web Development",
    progress: 100,
    completedLessons: 50,
    totalLessons: 50,
    studyHours: 68,
    averageScore: 91,
    attendance: 96,
    lastActive: "05 December 2026",
  },
  STU005: {
    id: "STU005",
    name: "Aditya Singh",
    email: "aditya.singh@gmail.com",
    phone: "+91 98765 45673",
    location: "Bhopal, India",
    joined: "15 November 2026",
    batch: "Batch B",
    status: "Inactive",
    course: "JavaScript Fundamentals",
    progress: 18,
    completedLessons: 9,
    totalLessons: 50,
    studyHours: 8,
    averageScore: 60,
    attendance: 45,
    lastActive: "20 November 2026",
  },
};

const activities = [
  {
    title: "Completed a lesson",
    detail: "React Components and Props",
    time: "Today, 10:30 AM",
    icon: BookOpen,
  },
  {
    title: "Submitted an assignment",
    detail: "Build a responsive navigation bar",
    time: "Yesterday, 04:15 PM",
    icon: ClipboardCheck,
  },
  {
    title: "Completed a quiz",
    detail: "JavaScript Fundamentals · Score: 18/20",
    time: "07 Dec 2026",
    icon: Award,
  },
];

export default function StudentDetails() {
  const { studentId } = useParams();

  const students = JSON.parse(
  localStorage.getItem("instructorStudents") ||
    JSON.stringify(initialStudents)
);

const student = students.find(
  (item) => item.id === studentId
);

const completedLessons = student.completedLessons || 0;
const totalLessons = student.totalLessons || 0;
const studyHours = student.studyHours || 0;
const averageScore = student.averageScore || 0;
const attendance = student.attendance || 0;

  if (!student) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <h2 className="text-lg font-semibold text-slate-900">
          Student not found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          This student profile is not available.
        </p>
        <Link
          to="/instructor/students"
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm text-white"
        >
          <ArrowLeft size={16} />
          Back to students
        </Link>
      </div>
    );
  }

  const metrics = [
    {
      label: "Study hours",
      value: `${student.studyHours} hrs`,
      icon: Clock3,
    },
    {
      label: "Average score",
      value: `${student.averageScore}%`,
      icon: Award,
    },
    {
      label: "Attendance",
      value: `${student.attendance}%`,
      icon: CalendarDays,
    },
    {
      label: "Lessons completed",
      value: `${student.completedLessons}/${student.totalLessons}`,
      icon: BookOpen,
    },
  ];

  return (
    <div className="mx-auto max-w-8xl space-y-7 pb-10">
      {/* Breadcrumb */}
      <Link
        to="/instructor/students"
        className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft size={16} />
        Back to students
      </Link>

      {/* Student profile header */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xl font-semibold text-indigo-700">
              {student.name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                  {student.name}
                </h1>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                    student.status === "Active"
                      ? "bg-emerald-50 text-emerald-700"
                      : student.status === "Completed"
                        ? "bg-blue-50 text-blue-700"
                        : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {student.status}
                </span>
              </div>

              <p className="mt-1 text-sm text-slate-500">
                Student ID: {student.id}
              </p>

              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500">
                <span className="inline-flex items-center gap-2">
                  <Mail size={15} />
                  {student.email}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Phone size={15} />
                  {student.phone}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href={`mailto:${student.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              <Mail size={16} />
              Send email
            </a>
            <button
              onClick={() => alert("More student actions will be added later.")}
              className="rounded-lg border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
              title="More actions"
            >
              <MoreHorizontal size={19} />
            </button>
          </div>
        </div>
      </section>

      {/* Learning metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{metric.label}</p>
                <Icon size={19} className="text-slate-400" />
              </div>
              <p className="mt-4 text-2xl font-semibold text-slate-900">
                {metric.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Course progress */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Learning progress
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Current course completion
                </p>
              </div>
              <span className="text-xl font-semibold text-indigo-600">
                {student.progress}%
              </span>
            </div>

            <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-indigo-600"
                style={{ width: `${student.progress}%` }}
              />
            </div>

            <div className="mt-3 flex justify-between text-xs text-slate-500">
              <span>{student.completedLessons} lessons completed</span>
              <span>{student.totalLessons} total lessons</span>
            </div>

            <div className="mt-6 rounded-lg border border-slate-100 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Enrolled course
              </p>
              <div className="mt-3 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-medium text-slate-800">
                    {student.course}
                  </h3>
                  <p className="mt-1 text-sm text-slate-500">
                    {student.batch}
                  </p>
                </div>
                <BookOpen size={20} className="shrink-0 text-indigo-600" />
              </div>
            </div>
          </section>

          {/* Recent activity */}
          <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6">
            <h2 className="font-semibold text-slate-900">Recent activity</h2>
            <p className="mt-1 text-sm text-slate-500">
              Latest learning actions by this student
            </p>

            <div className="mt-5 divide-y divide-slate-100">
              {activities.map((activity) => {
                const Icon = activity.icon;

                return (
                  <div
                    key={activity.title}
                    className="flex items-start gap-3 py-4 first:pt-0 last:pb-0"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                      <Icon size={17} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-slate-800">
                        {activity.title}
                      </p>
                      <p className="mt-1 text-sm text-slate-500">
                        {activity.detail}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">
              Student information
            </h2>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs text-slate-400">Email address</p>
                <p className="mt-1 break-all text-sm text-slate-700">
                  {student.email}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Phone number</p>
                <p className="mt-1 text-sm text-slate-700">
                  {student.phone}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Location</p>
                <p className="mt-1 text-sm text-slate-700">
                  {student.location}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Enrollment date</p>
                <p className="mt-1 text-sm text-slate-700">
                  {student.joined}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Assigned batch</p>
                <p className="mt-1 text-sm text-slate-700">
                  {student.batch}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-400">Last active</p>
                <p className="mt-1 text-sm text-slate-700">
                  {student.lastActive}
                </p>
              </div>
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">Instructor note</h2>
            <p className="mt-2 text-sm leading-6 text-slate-500">
              Keep track of this student's learning progress and provide
              feedback when needed.
            </p>
            <button
              onClick={() => alert("Notes feature will be implemented later.")}
              className="mt-4 w-full rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Add a note
            </button>
          </section>
        </div>
      </div>

      <p className="text-xs text-slate-400">
        Demo student profile · Live learning data and assessment records will
        be connected through the backend.
      </p>
    </div>
  );
}
