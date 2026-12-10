
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  MapPin,
  BookOpen,
  Layers,
  CalendarDays,
  Save,
  UserPlus,
} from "lucide-react";
import { initialStudents } from "../../data/students";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  gender: "",
  dateOfBirth: "",
  location: "",
  course: "",
  batch: "",
  enrollmentDate: "",
  status: "Active",
};

export default function CreateStudent() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
    if (!formData.course) newErrors.course = "Please select a course";
    if (!formData.batch) newErrors.batch = "Please select a batch";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

const existingStudents = JSON.parse(
  localStorage.getItem("instructorStudents") ||
    JSON.stringify(initialStudents)
);

    const student = {
      id: `STU${Date.now()}`,
      ...formData,
      name: `${formData.firstName} ${formData.lastName}`,
      initials: `${formData.firstName[0]}${formData.lastName[0]}`.toUpperCase(),
      progress: 0,
      completedLessons: 0,
      lastActive: "Not active yet",
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "instructorStudents",
      JSON.stringify([...existingStudents, student])
    );

    alert("Student added successfully!");
    navigate("/instructor/students");
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-50";

  const labelClass = "text-sm font-medium text-slate-700";

  return (
    <div className="mx-auto max-w-8xl space-y-7 pb-10">
      {/* Header */}
      <div>
        <Link
          to="/instructor/students"
          className="mb-5 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
        >
          <ArrowLeft size={16} />
          Back to students
        </Link>

        <div>
          <p className="mb-2 text-sm font-medium text-indigo-600">
            STUDENT MANAGEMENT
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Add new student
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create a student record and assign a course and batch.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal information */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <UserRound size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Personal information
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Enter the student's basic details.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <label className={labelClass}>First name *</label>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter first name"
                className={inputClass}
              />
              {errors.firstName && (
                <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Last name *</label>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter last name"
                className={inputClass}
              />
              {errors.lastName && (
                <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Gender</label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Select gender</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
                <option>Prefer not to say</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Date of birth</label>
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Location</label>
              <div className="relative">
                <MapPin
                  size={16}
                  className="absolute left-3 top-1/2 mt-1.5 text-slate-400"
                />
                <input
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="City, Country"
                  className={`${inputClass} pl-9`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Contact information */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <Mail size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Contact information
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Student's email and contact number.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <label className={labelClass}>Email address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student@example.com"
                className={inputClass}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-red-500">{errors.email}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Phone number *</label>
              <div className="relative">
                <Phone
                  size={16}
                  className="absolute left-3 top-1/2 mt-1.5 text-slate-400"
                />
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 98765 43210"
                  className={`${inputClass} pl-9`}
                />
              </div>
              {errors.phone && (
                <p className="mt-1 text-xs text-red-500">{errors.phone}</p>
              )}
            </div>
          </div>
        </section>

        {/* Course assignment */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:p-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <BookOpen size={19} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Course and batch assignment
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Select the learning program for this student.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-6">
            <div>
              <label className={labelClass}>Select course *</label>
              <select
                name="course"
                value={formData.course}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Choose a course</option>
                <option>Full Stack Web Development</option>
                <option>JavaScript Fundamentals</option>
                <option>React for Beginners</option>
                <option>Advanced Node.js</option>
              </select>
              {errors.course && (
                <p className="mt-1 text-xs text-red-500">{errors.course}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Select batch *</label>
              <div className="relative">
                <Layers
                  size={16}
                  className="absolute left-3 top-1/2 mt-1.5 text-slate-400"
                />
                <select
                  name="batch"
                  value={formData.batch}
                  onChange={handleChange}
                  className={`${inputClass} pl-9`}
                >
                  <option value="">Choose a batch</option>
                  <option>Batch A</option>
                  <option>Batch B</option>
                  <option>Batch C</option>
                </select>
              </div>
              {errors.batch && (
                <p className="mt-1 text-xs text-red-500">{errors.batch}</p>
              )}
            </div>

            <div>
              <label className={labelClass}>Enrollment date</label>
              <div className="relative">
                <CalendarDays
                  size={16}
                  className="absolute left-3 top-1/2 mt-1.5 text-slate-400"
                />
                <input
                  type="date"
                  name="enrollmentDate"
                  value={formData.enrollmentDate}
                  onChange={handleChange}
                  className={`${inputClass} pl-9`}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Student status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </div>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            to="/instructor/students"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
          >
            <UserPlus size={16} />
            Create student
          </button>
        </div>
      </form>
    </div>
  );
}
