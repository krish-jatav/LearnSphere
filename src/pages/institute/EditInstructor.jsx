
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  User,
  BriefcaseBusiness,
  GraduationCap,
  BookOpen,
  Save,
  X,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
} from "lucide-react";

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
  "w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-700 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100";

const demoInstructors = [
  {
    id: "INS001",
    name: "Rahul Sharma",
    email: "rahul.sharma@example.com",
    phone: "+91 98765 12345",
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

function Field({ label, required, children }) {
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
  const toggle = (value) => {
    onChange(
      selected.includes(value)
        ? selected.filter((item) => item !== value)
        : [...selected, value]
    );
  };

  return (
    <div>
      <p className="mb-3 text-sm font-medium text-slate-700">{label}</p>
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
              onChange={() => toggle(option)}
              className="h-4 w-4 accent-indigo-600"
            />
            {option}
          </label>
        ))}
      </div>
    </div>
  );
}

export default function EditInstructor() {
  const { instructorId } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "",
    qualification: "",
    specialization: "",
    experience: "",
    joiningDate: "",
    courses: [],
    batches: [],
    status: "Active",
  });

  useEffect(() => {
    const saved = JSON.parse(
      localStorage.getItem("instituteInstructors") || "[]"
    );

    const instructor =
      saved.find((item) => item.id === instructorId) ||
      demoInstructors.find((item) => item.id === instructorId);

    if (!instructor) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    const nameParts = (instructor.name || "").split(" ");

    const parsedDate = instructor.joiningDate
      ? new Date(instructor.joiningDate)
      : null;

    const formattedDate =
      parsedDate && !Number.isNaN(parsedDate.getTime())
        ? parsedDate.toISOString().split("T")[0]
        : "";

    setFormData({
      firstName: nameParts[0] || "",
      lastName: nameParts.slice(1).join(" ") || "",
      email: instructor.email || "",
      phone: instructor.phone || "",
      city: instructor.city || "",
      qualification: instructor.qualification || "",
      specialization: instructor.specialization || "",
      experience: instructor.experience || "",
      joiningDate: formattedDate,
      courses: instructor.courses || [],
      batches: instructor.batches || [],
      status: instructor.status || "Active",
    });

    setLoading(false);
  }, [instructorId]);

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

  const handleSubmit = (e) => {
    e.preventDefault();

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
      newErrors.specialization = "Specialization is required";
    }

    if (!formData.courses.length) {
      newErrors.courses = "Assign at least one course";
    }

    if (Object.keys(newErrors).length) {
      setErrors(newErrors);
      return;
    }

    const saved = JSON.parse(
      localStorage.getItem("instituteInstructors") || "[]"
    );

    const duplicateEmail = saved.some(
      (item) =>
        item.id !== instructorId &&
        item.email?.toLowerCase() === formData.email.trim().toLowerCase()
    );

    if (duplicateEmail) {
      setErrors({
        email: "This email is already assigned to another instructor",
      });
      return;
    }

    const existingInstructor =
      saved.find((item) => item.id === instructorId) ||
      demoInstructors.find((item) => item.id === instructorId);

    const updatedInstructor = {
      ...existingInstructor,
      id: instructorId,
      name: `${formData.firstName.trim()} ${formData.lastName.trim()}`,
      initials: `${formData.firstName[0]}${formData.lastName[0]}`.toUpperCase(),
      email: formData.email.trim().toLowerCase(),
      phone: formData.phone.trim(),
      city: formData.city,
      qualification: formData.qualification,
      specialization: formData.specialization,
      experience: Number(formData.experience) || 0,
      joiningDate: formData.joiningDate
        ? new Date(
            `${formData.joiningDate}T00:00:00`
          ).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })
        : "",
      courses: formData.courses,
      batches: formData.batches,
      status: formData.status,
    };

    const updatedList = saved.some((item) => item.id === instructorId)
      ? saved.map((item) =>
          item.id === instructorId ? updatedInstructor : item
        )
      : [...saved, updatedInstructor];

    localStorage.setItem(
      "instituteInstructors",
      JSON.stringify(updatedList)
    );

    alert("Instructor details updated successfully!");
    navigate(`/institute/instructors/${instructorId}`);
  };

  if (loading) {
    return <div className="p-10 text-center text-sm text-slate-500">Loading instructor...</div>;
  }

  if (notFound) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <h2 className="text-lg font-semibold text-slate-900">
          Instructor not found
        </h2>
        <Link
          to="/institute/instructors"
          className="mt-4 inline-block text-sm font-medium text-indigo-600"
        >
          Back to instructors
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-7 pb-10">
      <div>
        <Link
          to={`/institute/instructors/${instructorId}`}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-indigo-600"
        >
          <ArrowLeft size={16} />
          Back to instructor profile
        </Link>

        <p className="mb-2 text-sm font-medium text-indigo-600">
          Institute Management
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Edit instructor
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Update profile details and teaching assignments.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:px-7">
            <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
              <User size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Personal information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Update contact and personal details.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
            <Field label="First name" required>
              <input
                name="firstName"
                value={formData.firstName}
                onChange={updateField}
                className={inputClass}
              />
              {errors.firstName && (
                <p className="mt-1 text-xs text-rose-500">{errors.firstName}</p>
              )}
            </Field>

            <Field label="Last name" required>
              <input
                name="lastName"
                value={formData.lastName}
                onChange={updateField}
                className={inputClass}
              />
              {errors.lastName && (
                <p className="mt-1 text-xs text-rose-500">{errors.lastName}</p>
              )}
            </Field>

            <Field label="Email address" required>
              <div className="relative">
                <Mail size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={updateField}
                  className={`${inputClass} pl-10`}
                />
              </div>
              {errors.email && (
                <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
              )}
            </Field>

            <Field label="Phone number" required>
              <div className="relative">
                <Phone size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  name="phone"
                  value={formData.phone}
                  onChange={updateField}
                  className={`${inputClass} pl-10`}
                />
              </div>
              {errors.phone && (
                <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>
              )}
            </Field>

            <Field label="City">
              <div className="relative">
                <MapPin size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  name="city"
                  value={formData.city}
                  onChange={updateField}
                  className={`${inputClass} pl-10`}
                />
              </div>
            </Field>

            <Field label="Joining date">
              <div className="relative">
                <CalendarDays size={17} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="date"
                  name="joiningDate"
                  value={formData.joiningDate}
                  onChange={updateField}
                  className={`${inputClass} pl-10`}
                />
              </div>
            </Field>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:px-7">
            <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
              <BriefcaseBusiness size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Professional information
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Update qualifications and teaching experience.
              </p>
            </div>
          </div>

          <div className="grid gap-5 p-5 sm:grid-cols-2 sm:p-7">
            <Field label="Highest qualification">
              <input
                name="qualification"
                value={formData.qualification}
                onChange={updateField}
                placeholder="e.g. M.Tech, MCA"
                className={inputClass}
              />
            </Field>

            <Field label="Specialization" required>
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
            </Field>

            <Field label="Experience (years)">
              <input
                type="number"
                min="0"
                name="experience"
                value={formData.experience}
                onChange={updateField}
                className={inputClass}
              />
            </Field>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white">
          <div className="flex items-center gap-3 border-b border-slate-100 p-5 sm:px-7">
            <div className="rounded-lg bg-indigo-50 p-2.5 text-indigo-600">
              <GraduationCap size={20} />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Teaching assignments
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage courses and batches assigned to this instructor.
              </p>
            </div>
          </div>

          <div className="space-y-7 p-5 sm:p-7">
            <div>
              <MultiSelect
                label="Assigned courses"
                options={courseOptions}
                selected={formData.courses}
                onChange={(courses) =>
                  setFormData((previous) => ({ ...previous, courses }))
                }
              />
              {errors.courses && (
                <p className="mt-2 text-xs text-rose-500">{errors.courses}</p>
              )}
            </div>

            <div className="border-t border-slate-100 pt-6">
              <MultiSelect
                label="Assigned batches"
                options={batchOptions}
                selected={formData.batches}
                onChange={(batches) =>
                  setFormData((previous) => ({ ...previous, batches }))
                }
              />
            </div>
          </div>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
          <h2 className="font-semibold text-slate-900">Account status</h2>
          <p className="mt-1 text-sm text-slate-500">
            Control the instructor's active status.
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

        <div className="flex flex-col-reverse justify-end gap-3 sm:flex-row">
          <Link
            to={`/institute/instructors/${instructorId}`}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
          >
            <X size={16} />
            Cancel
          </Link>

          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
          >
            <Save size={16} />
            Save changes
          </button>
        </div>
      </form>
    </div>
  );
}
