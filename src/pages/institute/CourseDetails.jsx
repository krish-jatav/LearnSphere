

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BookOpen,
  Users,
  Clock3,
  GraduationCap,
  CalendarDays,
  FileText,
  Target,
  UserRound,
  Pencil,
  Layers3,
  Globe,
  CheckCircle2,
} from "lucide-react";

const demoCourses = [
  {
    id: "CRS001",
    title: "Full Stack Web Development",
    category: "Development",
    instructor: "Rahul Sharma",
    duration: "6 Months",
    students: 45,
    batches: 2,
    lessons: 48,
    level: "Intermediate",
    status: "Published",
    updatedAt: "08 Dec 2026",
    description:
      "Learn modern web development by building practical applications using frontend and backend technologies.",
    objectives: [
      "Understand HTML, CSS and JavaScript fundamentals",
      "Build responsive interfaces using React",
      "Develop REST APIs using Node.js and Express",
      "Work with MongoDB databases",
      "Build and deploy full-stack applications",
    ],
  },
  {
    id: "CRS002",
    title: "JavaScript Fundamentals",
    category: "Programming",
    instructor: "Priya Singh",
    duration: "3 Months",
    students: 32,
    batches: 1,
    lessons: 30,
    level: "Beginner",
    status: "Published",
    updatedAt: "05 Dec 2026",
    description:
      "Build a strong foundation in JavaScript programming, from basic concepts to modern ES6 features.",
    objectives: [
      "Understand variables and data types",
      "Work with functions and arrays",
      "Understand DOM manipulation",
      "Use modern JavaScript features",
    ],
  },
];

export default function CourseDetails() {
  const { courseId } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    const savedCourses = JSON.parse(
      localStorage.getItem("instituteCourses") || "[]"
    );

    const allCourses = [...demoCourses];

    savedCourses.forEach((savedCourse) => {
      const existingIndex = allCourses.findIndex(
        (item) => item.id === savedCourse.id
      );

      if (existingIndex >= 0) {
        allCourses[existingIndex] = savedCourse;
      } else {
        allCourses.push(savedCourse);
      }
    });

    const selectedCourse = allCourses.find(
      (item) => item.id === courseId
    );

    setCourse(selectedCourse || null);
  }, [courseId]);

  if (!course) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <BookOpen size={42} className="mb-4 text-slate-300" />
        <h2 className="text-xl font-semibold text-slate-800">
          Course not found
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          This course may have been removed or does not exist.
        </p>
        <Link
          to="/institute/courses"
          className="mt-5 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  const objectives = course.objectives || [];
  const instructorName = course.instructor || "Not assigned";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <Link
          to="/institute/courses"
          className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to Courses
        </Link>

        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                {course.category || "Uncategorized"}
              </span>

              <span
                className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                  course.status === "Published"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {course.status || "Draft"}
              </span>
            </div>

            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              {course.title}
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">
              {course.subtitle || course.description || "No course description available."}
            </p>

            <p className="mt-3 text-xs text-slate-400">
              Course ID: {course.id}
            </p>
          </div>

          <Link
            to={`/institute/courses/${course.id}/edit`}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Pencil size={15} />
            Edit Course
          </Link>
        </div>
      </div>

      {/* Overview statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Enrolled Students",
            value: course.students ?? 0,
            icon: Users,
          },
          {
            label: "Assigned Batches",
            value: course.batches ?? 0,
            icon: Layers3,
          },
          {
            label: "Total Lessons",
            value: course.lessons ?? 0,
            icon: BookOpen,
          },
          {
            label: "Course Duration",
            value: course.duration || "Not set",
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
        {/* Main content */}
        <div className="space-y-6 xl:col-span-2">
          {/* Course description */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                <FileText size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Course Description
                </h2>
                <p className="text-xs text-slate-500">
                  Overview of the learning program
                </p>
              </div>
            </div>

            <p className="text-sm leading-7 text-slate-600">
              {course.description || "No description has been added yet."}
            </p>
          </section>

          {/* Learning objectives */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-emerald-50 p-2.5 text-emerald-600">
                <Target size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Learning Objectives
                </h2>
                <p className="text-xs text-slate-500">
                  What students will learn
                </p>
              </div>
            </div>

            {objectives.length > 0 ? (
              <div className="space-y-4">
                {objectives.map((objective, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle2
                      size={18}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />
                    <p className="text-sm text-slate-600">{objective}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-400">
                No learning objectives have been added yet.
              </p>
            )}
          </section>

          {/* Enrollment overview */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-violet-50 p-2.5 text-violet-600">
                <Users size={19} />
              </div>
              <div>
                <h2 className="font-semibold text-slate-900">
                  Enrollment Overview
                </h2>
                <p className="text-xs text-slate-500">
                  Current course enrollment summary
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Total Students</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">
                  {course.students ?? 0}
                </p>
              </div>
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Total Batches</p>
                <p className="mt-2 text-xl font-semibold text-slate-900">
                  {course.batches ?? 0}
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs text-slate-400">
              Detailed enrollment records will appear here when batch and
              student assignments are connected.
            </p>
          </section>
        </div>

        {/* Sidebar information */}
        <div className="space-y-6">
          {/* Instructor */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-slate-900">
              Assigned Instructor
            </h2>

            <div className="mt-5 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                <UserRound size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {instructorName}
                </p>
                <p className="text-xs text-slate-500">
                  Course Instructor
                </p>
              </div>
            </div>

            {course.instructorId && (
              <Link
                to={`/institute/instructors/${course.instructorId}`}
                className="mt-5 block text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                View instructor profile
              </Link>
            )}
          </section>

          {/* Course information */}
          <section className="rounded-xl border border-slate-200 bg-white p-6">
            <h2 className="font-semibold text-slate-900">
              Course Information
            </h2>

            <div className="mt-5 space-y-5">
              <div className="flex items-center gap-3">
                <GraduationCap size={17} className="text-slate-400" />
                <div>
                  <p className="text-xs text-slate-500">Difficulty Level</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {course.level || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <Globe size={17} className="text-slate-400" />
                <div>
                  <p className="text-xs text-slate-500">Language</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {course.language || "Not specified"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <CalendarDays size={17} className="text-slate-400" />
                <div>
                  <p className="text-xs text-slate-500">Last Updated</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {course.updatedAt || "Not available"}
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
