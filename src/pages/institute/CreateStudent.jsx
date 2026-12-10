
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  UserPlus,
  User,
  Mail,
  Phone,
  MapPin,
  BookOpen,
  Layers,
  CalendarDays,
  Save,
  X,
} from "lucide-react";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  gender: "",
  dateOfBirth: "",
  address: "",
  city: "",
  course: "",
  batch: "",
  enrollmentDate: new Date().toISOString().split("T")[0],
  status: "Active",
};

const courseOptions = [
  "Full Stack Development",
  "JavaScript Fundamentals",
  "React Development",
  "Node.js Development",
];

const batchOptions = {
  "Full Stack Development": ["Batch A"],
  "JavaScript Fundamentals": ["Batch B"],
  "React Development": ["Batch C"],
  "Node.js Development": ["Batch D"],
};

function FormField({ label, required, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-slate-700">
        {label} {required && <span className="text-rose-500">*</span>}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

export default function CreateInstituteStudent() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const availableBatches = batchOptions[formData.course] || [];

  const updateField = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
      ...(name === "course" ? { batch: "" } : {}),
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
      ...(name === "course" ? { batch: "" } : {}),
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.course) {
      newErrors.course = "Please select a course";
    }

    if (!formData.batch) {
      newErrors.batch = "Please select a batch";
    }

    if (!formData.enrollmentDate) {
      newErrors.enrollmentDate = "Enrollment date is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const savedStudents = JSON.parse(
      localStorage.getItem("instituteStudents") || "[]"
    );

    const allStudents = [
      ...savedStudents,
      ...(savedStudents.length === 0
        ? []
        : []),
    ];

    const existingStudent = allStudents.some(
      (student) =>
        student.email?.toLowerCase() === formData.email.toLowerCase()
    );

    if (existingStudent) {
      setErrors((previous) => ({
        ...previous,
        email: "A student with this email already exists",
      }));
      return;
    }

    const newStudent = {
      id: `STU${Date.now()}`,
      name: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
      initials: `${formData.firstName[0]}${formData.lastName[0]}`.toUpperCase(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      gender: formData.gender,
      dateOfBirth: formData.dateOfBirth,
      address: formData.address,
      location: formData.city,
      course: formData.course,
      batch: formData.batch,
      enrollmentDate: new Date(
        `${formData.enrollmentDate}T00:00:00`
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      progress: 0,
      status: formData.status,
      createdAt: new Date().toISOString(),
    };

    const updatedStudents = [...savedStudents, newStudent];

    localStorage.setItem(
      "instituteStudents",
      JSON.stringify(updatedStudents)
    );

    alert("Student added successfully!");
    navigate("/institute/students");
  };

  return (
    <div className="mx-auto max-w-8xl space-y-7 pb-10">
      {/* Header */}
      <div>
        <Link
          to="/institute/students"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to students
        </Link>

        <div>
          <p className="mb-2 text-sm font-medium text-indigo-600">
            Institute Management
          </p>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Add new student
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Register a student and assign their learning program.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal information */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:px-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <User size={20} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Personal information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Enter the student's basic details.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
            <FormField label="First name" required>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={updateField}
                placeholder="Enter first name"
                className={inputClass}
              />
              {errors.firstName && (
                <p className="mt-1 text-xs text-rose-500">{errors.firstName}</p>
              )}
            </FormField>

            <FormField label="Last name" required>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={updateField}
                placeholder="Enter last name"
                className={inputClass}
              />
              {errors.lastName && (
                <p className="mt-1 text-xs text-rose-500">{errors.lastName}</p>
              )}
            </FormField>

            <FormField label="Email address" required>
              <div className="relative">
                <Mail
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={updateField}
                  placeholder="student@example.com"
                  className={`${inputClass} pl-10`}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
              )}
            </FormField>

            <FormField label="Phone number" required>
              <div className="relative">
                <Phone
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={updateField}
                  placeholder="+91 98765 43210"
                  className={`${inputClass} pl-10`}
                />
              </div>
              {errors.phone && (
                <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>
              )}
            </FormField>

            <FormField label="Gender">
              <select
                name="gender"
                value={formData.gender}
                onChange={updateField}
                className={inputClass}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
                <option value="Prefer not to say">Prefer not to say</option>
              </select>
            </FormField>

            <FormField label="Date of birth">
              <input
                type="date"
                name="dateOfBirth"
                value={formData.dateOfBirth}
                onChange={updateField}
                className={inputClass}
              />
            </FormField>
          </div>
        </section>

        {/* Address */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:px-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <MapPin size={20} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Address details
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Add the student's location information.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
            <div className="sm:col-span-2">
              <FormField label="Address">
                <input
                  name="address"
                  value={formData.address}
                  onChange={updateField}
                  placeholder="House number, street and area"
                  className={inputClass}
                />
              </FormField>
            </div>

            <FormField label="City">
              <input
                name="city"
                value={formData.city}
                onChange={updateField}
                placeholder="Enter city"
                className={inputClass}
              />
            </FormField>
          </div>
        </section>

        {/* Enrollment */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:px-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              {/* <GraduationCap size={20} /> */}
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Course enrollment
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Assign a course and batch to the student.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
            <FormField label="Select course" required>
              <div className="relative">
                <BookOpen
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  name="course"
                  value={formData.course}
                  onChange={updateField}
                  className={`${inputClass} pl-10`}
                >
                  <option value="">Choose a course</option>
                  {courseOptions.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              {errors.course && (
                <p className="mt-1 text-xs text-rose-500">{errors.course}</p>
              )}
            </FormField>

            <FormField label="Select batch" required>
              <div className="relative">
                <Layers
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  name="batch"
                  value={formData.batch}
                  onChange={updateField}
                  disabled={!formData.course}
                  className={`${inputClass} pl-10 disabled:cursor-not-allowed disabled:bg-slate-50`}
                >
                  <option value="">Choose a batch</option>
                  {availableBatches.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>
              {errors.batch && (
                <p className="mt-1 text-xs text-rose-500">{errors.batch}</p>
              )}
            </FormField>

            <FormField label="Enrollment date" required>
              <div className="relative">
                <CalendarDays
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="date"
                  name="enrollmentDate"
                  value={formData.enrollmentDate}
                  onChange={updateField}
                  className={`${inputClass} pl-10`}
                />
              </div>
              {errors.enrollmentDate && (
                <p className="mt-1 text-xs text-rose-500">
                  {errors.enrollmentDate}
                </p>
              )}
            </FormField>

            <FormField label="Student status">
              <select
                name="status"
                value={formData.status}
                onChange={updateField}
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
              </select>
            </FormField>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            to="/institute/students"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            <X size={16} />
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Save size={16} />
            Create student
          </button>
        </div>
      </form>
    </div>
  );
}
