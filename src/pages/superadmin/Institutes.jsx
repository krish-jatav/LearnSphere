
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Building2,
  CheckCircle2,
  Clock3,
  Ban,
  MoreHorizontal,
  Eye,
  ShieldCheck,
  ShieldBan,
  X,
  Users,
} from "lucide-react";

const initialInstitutes = [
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
  {
    id: "INS004",
    name: "NextGen Skills",
    email: "admin@nextgenskills.com",
    contact: "Neha Patel",
    plan: "Professional",
    students: 450,
    registered: "29 Nov 2026",
    status: "Active",
  },
  {
    id: "INS005",
    name: "Digital Learning Hub",
    email: "info@digitalhub.com",
    contact: "Vikram Singh",
    plan: "Starter",
    students: 95,
    registered: "03 Dec 2026",
    status: "Suspended",
  },
  {
    id: "INS006",
    name: "FuturePath Academy",
    email: "support@futurepath.com",
    contact: "Ananya Rao",
    plan: "Enterprise",
    students: 890,
    registered: "06 Dec 2026",
    status: "Pending",
  },
];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Suspended: "bg-red-50 text-red-700",
};

export default function Institutes() {
  const [institutes, setInstitutes] = useState(() => {
    const saved = localStorage.getItem("superAdminInstitutes");
    return saved ? JSON.parse(saved) : initialInstitutes;
  });

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [planFilter, setPlanFilter] = useState("All");
  const [selectedInstitute, setSelectedInstitute] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "superAdminInstitutes",
      JSON.stringify(institutes)
    );
  }, [institutes]);

  const stats = [
    {
      label: "Total Institutes",
      value: institutes.length,
      icon: Building2,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Active Institutes",
      value: institutes.filter((item) => item.status === "Active").length,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Pending Verification",
      value: institutes.filter((item) => item.status === "Pending").length,
      icon: Clock3,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Suspended",
      value: institutes.filter((item) => item.status === "Suspended").length,
      icon: Ban,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  const filteredInstitutes = useMemo(() => {
    return institutes.filter((institute) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        institute.name.toLowerCase().includes(searchValue) ||
        institute.email.toLowerCase().includes(searchValue) ||
        institute.id.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "All" || institute.status === statusFilter;

      const matchesPlan =
        planFilter === "All" || institute.plan === planFilter;

      return matchesSearch && matchesStatus && matchesPlan;
    });
  }, [institutes, search, statusFilter, planFilter]);

  const updateStatus = (id, status) => {
    setInstitutes((previous) =>
      previous.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
    setOpenMenu(null);
  };

  return (
    <div className="space-y-7">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-slate-500">
            Platform Management / Institutes
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Institute Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review registrations and manage institute access.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500">
          <span className="h-2 w-2 rounded-full bg-blue-500" />
          Demo data
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm text-slate-500">{stat.label}</p>
                <div className={`rounded-lg p-2 ${stat.bg}`}>
                  <Icon size={18} className={stat.color} />
                </div>
              </div>
              <p className="mt-4 text-2xl font-semibold text-slate-900">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Directory */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Registered Institutes
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Manage institute registrations and subscriptions.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search institutes..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-60"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Suspended">Suspended</option>
            </select>

            <select
              value={planFilter}
              onChange={(e) => setPlanFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All plans</option>
              <option value="Starter">Starter</option>
              <option value="Professional">Professional</option>
              <option value="Enterprise">Enterprise</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Institute</th>
                <th className="px-5 py-4 font-medium">Admin Contact</th>
                <th className="px-5 py-4 font-medium">Plan</th>
                <th className="px-5 py-4 font-medium">Students</th>
                <th className="px-5 py-4 font-medium">Registered</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredInstitutes.map((institute) => (
                <tr
                  key={institute.id}
                  className="transition hover:bg-slate-50/70"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-sm font-semibold text-blue-700">
                        {institute.name
                          .split(" ")
                          .slice(0, 2)
                          .map((word) => word[0])
                          .join("")}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">
                          {institute.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {institute.id} · {institute.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-700">
                      {institute.contact}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      Institute Admin
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                      {institute.plan}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-slate-700">
                      <Users size={15} className="text-slate-400" />
                      {institute.students.toLocaleString("en-IN")}
                    </div>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {institute.registered}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[institute.status]}`}
                    >
                      {institute.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() =>
                          setOpenMenu(
                            openMenu === institute.id ? null : institute.id
                          )
                        }
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {openMenu === institute.id && (
                        <div className="absolute right-0 z-20 mt-1 w-48 rounded-lg border border-slate-200 bg-white p-1 text-left shadow-lg">
                          <button
                            onClick={() => {
                              setSelectedInstitute(institute);
                              setOpenMenu(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={15} /> View details
                          </button>

                          {institute.status !== "Active" && (
                            <button
                              onClick={() =>
                                updateStatus(institute.id, "Active")
                              }
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-emerald-700 hover:bg-emerald-50"
                            >
                              <ShieldCheck size={15} />
                              Activate institute
                            </button>
                          )}

                          {institute.status !== "Suspended" && (
                            <button
                              onClick={() =>
                                updateStatus(institute.id, "Suspended")
                              }
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                              <ShieldBan size={15} />
                              Suspend institute
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredInstitutes.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-5 py-12 text-center">
                    <Building2
                      size={28}
                      className="mx-auto text-slate-300"
                    />
                    <p className="mt-3 text-sm font-medium text-slate-700">
                      No institutes found
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-4 text-sm text-slate-500">
          Showing {filteredInstitutes.length} of {institutes.length} institutes
        </div>
      </div>

      {/* Institute details modal */}
      {selectedInstitute && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Institute Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedInstitute.id}
                </p>
              </div>
              <button
                onClick={() => setSelectedInstitute(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Institute name", selectedInstitute.name],
                ["Email address", selectedInstitute.email],
                ["Admin contact", selectedInstitute.contact],
                ["Subscription plan", selectedInstitute.plan],
                ["Total students", selectedInstitute.students],
                ["Registration date", selectedInstitute.registered],
                ["Current status", selectedInstitute.status],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3 last:border-0"
                >
                  <span className="text-sm text-slate-500">{label}</span>
                  <span className="text-right text-sm font-medium text-slate-800">
                    {value}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex justify-end border-t border-slate-200 p-5">
              <button
                onClick={() => setSelectedInstitute(null)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
