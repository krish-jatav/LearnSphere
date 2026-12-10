
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  Users,
  BookOpen,
  CreditCard,
  Mail,
  CalendarDays,
  MapPin,
  Phone,
  CheckCircle2,
  Clock3,
  Ban,
  ShieldCheck,
  ShieldBan,
} from "lucide-react";

const demoInstitutes = [
  {
    id: "INS001",
    name: "TechBridge Academy",
    email: "admin@techbridge.com",
    contact: "Rahul Mehta",
    plan: "Enterprise",
    students: 1240,
    registered: "12 Nov 2026",
    status: "Active",
  },
  {
    id: "INS002",
    name: "Bright Future Institute",
    email: "contact@brightfuture.com",
    contact: "Priya Sharma",
    plan: "Professional",
    students: 680,
    registered: "18 Nov 2026",
    status: "Active",
  },
  {
    id: "INS003",
    name: "CodeCraft Learning",
    email: "hello@codecraft.com",
    contact: "Amit Verma",
    plan: "Starter",
    students: 210,
    registered: "25 Nov 2026",
    status: "Pending",
  },
];

const activities = [
  {
    title: "Institute registered",
    description: "Institute account was created on LearnSphere.",
    date: "Registration",
  },
  {
    title: "Admin account created",
    description: "Primary institute administrator was added.",
    date: "Account setup",
  },
  {
    title: "Workspace initialized",
    description: "Institute workspace was created.",
    date: "Workspace",
  },
];

export default function InstituteDetails() {
  const { instituteId } = useParams();

  const [institutes, setInstitutes] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");

  useEffect(() => {
    const saved = localStorage.getItem("superAdminInstitutes");
    setInstitutes(saved ? JSON.parse(saved) : demoInstitutes);
  }, []);

  const institute = institutes.find(
    (item) => item.id === instituteId
  );

  const updateStatus = (status) => {
    const updated = institutes.map((item) =>
      item.id === instituteId ? { ...item, status } : item
    );

    setInstitutes(updated);
    localStorage.setItem("superAdminInstitutes", JSON.stringify(updated));
  };

  if (!institute) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
        <Building2 size={35} className="mx-auto text-slate-300" />
        <h2 className="mt-4 font-semibold text-slate-900">
          Institute not found
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          The institute record may not exist in your demo data.
        </p>
        <Link
          to="/superadmin/institutes"
          className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft size={16} /> Back to institutes
        </Link>
      </div>
    );
  }

  const statusConfig = {
    Active: {
      icon: CheckCircle2,
      className: "bg-emerald-50 text-emerald-700",
    },
    Pending: {
      icon: Clock3,
      className: "bg-amber-50 text-amber-700",
    },
    Suspended: {
      icon: Ban,
      className: "bg-red-50 text-red-700",
    },
  };

  const StatusIcon = statusConfig[institute.status]?.icon || Clock3;

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "subscription", label: "Subscription" },
    { id: "activity", label: "Activity" },
  ];

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Link
        to="/superadmin/institutes"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-slate-900"
      >
        <ArrowLeft size={16} />
        Back to institutes
      </Link>

      {/* Institute header */}
      <div className="rounded-xl border border-slate-200 bg-white p-5 md:p-6">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg font-semibold text-blue-700">
              {institute.name
                .split(" ")
                .slice(0, 2)
                .map((word) => word[0])
                .join("")}
            </div>

            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-xl font-semibold text-slate-900">
                  {institute.name}
                </h1>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                    statusConfig[institute.status]?.className ||
                    "bg-slate-100 text-slate-600"
                  }`}
                >
                  <StatusIcon size={13} />
                  {institute.status}
                </span>
              </div>

              <p className="mt-1 text-sm text-slate-500">
                {institute.id} · Registered {institute.registered}
              </p>
              <p className="mt-2 text-sm text-slate-600">
                {institute.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {institute.status !== "Active" && (
              <button
                onClick={() => updateStatus("Active")}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-emerald-700"
              >
                <ShieldCheck size={16} />
                Activate
              </button>
            )}

            {institute.status !== "Suspended" && (
              <button
                onClick={() => updateStatus("Suspended")}
                className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <ShieldBan size={16} />
                Suspend
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            label: "Total Students",
            value: institute.students.toLocaleString("en-IN"),
            icon: Users,
          },
          {
            label: "Subscription Plan",
            value: institute.plan,
            icon: CreditCard,
          },
          {
            label: "Institute Status",
            value: institute.status,
            icon: CheckCircle2,
          },
          {
            label: "Institute ID",
            value: institute.id,
            icon: Building2,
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
                <Icon size={18} className="text-slate-400" />
              </div>
              <p className="mt-4 text-xl font-semibold text-slate-900">
                {item.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200">
        <div className="flex gap-6 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`whitespace-nowrap border-b-2 px-1 pb-3 text-sm font-medium transition ${
                activeTab === tab.id
                  ? "border-blue-600 text-blue-600"
                  : "border-transparent text-slate-500 hover:text-slate-800"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "overview" && (
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-white p-5 xl:col-span-2">
            <h2 className="font-semibold text-slate-900">
              Institute Information
            </h2>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {[
                {
                  label: "Institute Name",
                  value: institute.name,
                  icon: Building2,
                },
                {
                  label: "Email Address",
                  value: institute.email,
                  icon: Mail,
                },
                {
                  label: "Primary Admin",
                  value: institute.contact,
                  icon: Users,
                },
                {
                  label: "Registration Date",
                  value: institute.registered,
                  icon: CalendarDays,
                },
                {
                  label: "Subscription Plan",
                  value: institute.plan,
                  icon: CreditCard,
                },
                {
                  label: "Registered Students",
                  value: institute.students.toLocaleString("en-IN"),
                  icon: BookOpen,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.label} className="flex gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-50">
                      <Icon size={17} className="text-slate-500" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500">{item.label}</p>
                      <p className="mt-1 text-sm font-medium text-slate-800">
                        {item.value}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-900">
              Primary Contact
            </h2>

            <div className="mt-5 space-y-4">
              <div>
                <p className="text-xs text-slate-500">Contact Person</p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {institute.contact}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Email</p>
                <p className="mt-1 break-all text-sm font-medium text-slate-800">
                  {institute.email}
                </p>
              </div>

              <div>
                <p className="text-xs text-slate-500">Account ID</p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {institute.id}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "subscription" && (
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-blue-50 p-3">
              <CreditCard size={21} className="text-blue-600" />
            </div>
            <div>
              <h2 className="font-semibold text-slate-900">
                Subscription Details
              </h2>
              <p className="text-sm text-slate-500">
                Current plan assigned to this institute.
              </p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 border-t border-slate-100 pt-5 sm:grid-cols-3">
            <div>
              <p className="text-sm text-slate-500">Current Plan</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                {institute.plan}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Subscription Status</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                {institute.status === "Active" ? "Active" : "Not Active"}
              </p>
            </div>
            <div>
              <p className="text-sm text-slate-500">Student Count</p>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                {institute.students.toLocaleString("en-IN")}
              </p>
            </div>
          </div>

          <p className="mt-6 rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
            Billing dates, invoices, and payment history will be connected
            when the subscription and payment modules are implemented.
          </p>
        </div>
      )}

      {activeTab === "activity" && (
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <h2 className="font-semibold text-slate-900">
            Institute Activity
          </h2>

          <div className="mt-6 space-y-6">
            {activities.map((activity, index) => (
              <div key={activity.title} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-50">
                    <CheckCircle2 size={17} className="text-blue-600" />
                  </div>
                  {index !== activities.length - 1 && (
                    <div className="mt-2 h-8 w-px bg-slate-200" />
                  )}
                </div>

                <div className="pb-2">
                  <p className="text-sm font-medium text-slate-800">
                    {activity.title}
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {activity.description}
                  </p>
                  <p className="mt-2 text-xs text-slate-400">
                    {activity.date}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-4 text-xs text-slate-400">
            Illustrative activity entries. Actual audit events will come
            from the backend.
          </p>
        </div>
      )}
    </div>
  );
}
