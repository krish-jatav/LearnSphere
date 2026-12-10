
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  MapPin,
  GraduationCap,
  BookOpen,
  Layers,
  CalendarDays,
  Save,
  X,
  BriefcaseBusiness,
} from "lucide-react";

const initialForm = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  gender: "",
  city: "",
  qualification: "",
  specialization: "",
  experience: "",
  joiningDate: new Date().toISOString().split("T")[0],
  courses: [],
  batches: [],
  status: "Active",
};

const courseOptions = [
  "Full Stack Development",
  "JavaScript Fundamentals",
  "React Development",
  "Node.js Development",
  "UI/UX Design Fundamentals",
  "SQL and Database",
];

const batchOptions = [
  "Batch A",
  "Batch B",
  "Batch C",
  "Batch D",
  "Batch E",
  "Batch F",
  "Batch G",
];

const inputClass =
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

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

function MultiSelect({ label, options, selected, onChange }) {
  const toggleOption = (value) => {
    if (selected.includes(value)) {
      onChange(selected.filter((item) => item !== value));
    } else {
      onChange([...selected, value]);
    }
  };

  return (
    <div>
      <p className="mb-2 text-sm font-medium text-slate-700">{label}</p>

      <div className="grid gap-2 sm:grid-cols-2">
        {options.map((option) => (
          <label
            key={option}
            className={`flex cursor-pointer items-center gap-3 rounded-lg border p-3 text-sm transition ${
              selected.includes(option)
                ? "border-indigo-300 bg-indigo-50 text-indigo-700"
                : "border-slate-200 text-slate-600 hover:bg-slate-50"
            }`}
          >
            <input
              type="checkbox"
              checked={selected.includes(option)}
              onChange={() => toggleOption(option)}
              className="h-4 w-4 accent-indigo-600"
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function CreateInstructor() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const updateField = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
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

    if (!formData.specialization.trim()) {
      newErrors.specialization = "Select a specialization";
    }

    if (!formData.joiningDate) {
      newErrors.joiningDate = "Joining date is required";
    }

    if (formData.courses.length === 0) {
      newErrors.courses = "Assign at least one course";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    const savedInstructors = JSON.parse(
      localStorage.getItem("instituteInstructors") || "[]"
    );

    const existingInstructor = savedInstructors.some(
      (item) =>
        item.email?.toLowerCase() === formData.email.trim().toLowerCase()
    );

    if (existingInstructor) {
      setErrors((previous) => ({
        ...previous,
        email: "An instructor with this email already exists",
      }));
      return;
    }

    const newInstructor = {
      id: `INS${Date.now()}`,
      name: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
      initials: `${formData.firstName[0]}${formData.lastName[0]}`.toUpperCase(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      gender: formData.gender,
      city: formData.city,
      qualification: formData.qualification,
      specialization: formData.specialization,
      experience: Number(formData.experience) || 0,
      courses: formData.courses,
      batches: formData.batches,
      students: 0,
      joiningDate: new Date(
        `${formData.joiningDate}T00:00:00`
      ).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
      status: formData.status,
      createdAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "instituteInstructors",
      JSON.stringify([...savedInstructors, newInstructor])
    );

    alert("Instructor added successfully!");
    navigate("/institute/instructors");
  };

  return (
    <div className="mx-auto max-w-8xl space-y-7 pb-10">
      {/* Header */}
      <div>
        <Link
          to="/institute/instructors"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to instructors
        </Link>

        <p className="mb-2 text-sm font-medium text-indigo-600">
          Institute Management
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Add new instructor
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Register a teaching professional and assign courses.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal details */}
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
                Enter the instructor's contact details.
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
                  placeholder="instructor@example.com"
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

            <FormField label="City">
              <div className="relative">
                <MapPin
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  name="city"
                  value={formData.city}
                  onChange={updateField}
                  placeholder="Enter city"
                  className={`${inputClass} pl-10`}
                />
              </div>
            </FormField>
          </div>
        </section>

        {/* Professional details */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:px-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <BriefcaseBusiness size={20} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Professional information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Add qualifications and teaching experience.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
            <FormField label="Highest qualification">
              <input
                name="qualification"
                value={formData.qualification}
                onChange={updateField}
                placeholder="e.g. M.Tech, B.Tech, MCA"
                className={inputClass}
              />
            </FormField>

            <FormField label="Specialization" required>
              <select
                name="specialization"
                value={formData.specialization}
                onChange={updateField}
                className={inputClass}
              >
                <option value="">Select specialization</option>
                <option>Frontend Development</option>
                <option>Backend Development</option>
                <option>Full Stack Development</option>
                <option>Database Management</option>
                <option>UI/UX Design</option>
                <option>Cloud Computing</option>
                <option>Data Science</option>
                <option>Other</option>
              </select>
              {errors.specialization && (
                <p className="mt-1 text-xs text-rose-500">
                  {errors.specialization}
                </p>
              )}
            </FormField>

            <FormField label="Teaching experience (years)">
              <input
                type="number"
                name="experience"
                min="0"
                value={formData.experience}
                onChange={updateField}
                placeholder="e.g. 3"
                className={inputClass}
              />
            </FormField>

            <FormField label="Joining date" required>
              <div className="relative">
                <CalendarDays
                  size={17}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="date"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={updateField}
                  className={`${inputClass} pl-10`}
                />
              </div>
              {errors.joiningDate && (
                <p className="mt-1 text-xs text-rose-500">
                  {errors.joiningDate}
                </p>
              )}
            </FormField>
          </div>
        </section>

        {/* Course assignments */}
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:px-7">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
              <GraduationCap size={20} />
            </div>
            <div>
              <h2 className="text-base font-semibold text-slate-900">
                Teaching assignments
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Select courses and batches assigned to this instructor.
              </p>
            </div>
          </div>

          <div className="space-y-7 p-5 sm:p-7">
            <div>
              <MultiSelect
                label="Assign courses *"
                options={courseOptions}
                selected={formData.courses}
                onChange={(courses) => {
                  setFormData((previous) => ({ ...previous, courses }));
                  setErrors((previous) => ({ ...previous, courses: "" }));
                }}
              />
              {errors.courses && (
                <p className="mt-2 text-xs text-rose-500">{errors.courses}</p>
              )}
            </div>

            <div className="border-t border-slate-100 pt-6">
              <MultiSelect
                label="Assign batches"
                options={batchOptions}
                selected={formData.batches}
                onChange={(batches) =>
                  setFormData((previous) => ({ ...previous, batches }))
                }
              />
            </div>
          </div>
        </section>

        {/* Account status */}
        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 className="text-base font-semibold text-slate-900">
            Instructor status
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Choose whether this instructor should be active in the institute.
          </p>

          <div className="mt-4 max-w-sm">
            <select
              name="status"
              value={formData.status}
              onChange={updateField}
              className={inputClass}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            to="/institute/instructors"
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
            Create instructor
          </button>
        </div>
      </form>
    </div>
  );
}
