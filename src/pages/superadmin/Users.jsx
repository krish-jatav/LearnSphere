
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  ShieldCheck,
  MoreHorizontal,
  Eye,
  Ban,
  CheckCircle2,
  X,
  Mail,
  CalendarDays,
  Building2,
} from "lucide-react";

const initialUsers = [
  {
    id: "USR001",
    name: "Rahul Mehta",
    email: "rahul@techbridge.com",
    role: "Institute Admin",
    institute: "TechBridge Academy",
    joined: "12 Nov 2026",
    status: "Active",
  },
  {
    id: "USR002",
    name: "Priya Sharma",
    email: "priya@brightfuture.com",
    role: "Institute Admin",
    institute: "Bright Future Institute",
    joined: "18 Nov 2026",
    status: "Active",
  },
  {
    id: "USR003",
    name: "Aarav Sharma",
    email: "aarav@gmail.com",
    role: "Student",
    institute: "TechBridge Academy",
    joined: "20 Nov 2026",
    status: "Active",
  },
  {
    id: "USR004",
    name: "Ananya Rao",
    email: "ananya@techbridge.com",
    role: "Instructor",
    institute: "TechBridge Academy",
    joined: "22 Nov 2026",
    status: "Active",
  },
  {
    id: "USR005",
    name: "Vikram Singh",
    email: "vikram@gmail.com",
    role: "Student",
    institute: "Digital Learning Hub",
    joined: "03 Dec 2026",
    status: "Suspended",
  },
  {
    id: "USR006",
    name: "Neha Patel",
    email: "neha@nextgen.com",
    role: "Finance Admin",
    institute: "NextGen Skills",
    joined: "05 Dec 2026",
    status: "Active",
  },
  {
    id: "USR007",
    name: "Amit Verma",
    email: "amit@codecraft.com",
    role: "Instructor",
    institute: "CodeCraft Learning",
    joined: "07 Dec 2026",
    status: "Pending",
  },
  {
    id: "USR008",
    name: "Sneha Kapoor",
    email: "sneha@gmail.com",
    role: "Support Agent",
    institute: "Platform",
    joined: "08 Dec 2026",
    status: "Active",
  },
];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700",
  Pending: "bg-amber-50 text-amber-700",
  Suspended: "bg-red-50 text-red-700",
};

const roleStyles = {
  "Super Admin": "bg-purple-50 text-purple-700",
  "Institute Admin": "bg-blue-50 text-blue-700",
  Instructor: "bg-indigo-50 text-indigo-700",
  Student: "bg-slate-100 text-slate-700",
  "Finance Admin": "bg-amber-50 text-amber-700",
  "Support Agent": "bg-teal-50 text-teal-700",
};

export default function UsersPage() {
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem("superAdminUsers");
    return saved ? JSON.parse(saved) : initialUsers;
  });

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedUser, setSelectedUser] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    localStorage.setItem("superAdminUsers", JSON.stringify(users));
  }, [users]);

  const stats = [
    {
      label: "Total Users",
      value: users.length,
      icon: Users,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Active Users",
      value: users.filter((u) => u.status === "Active").length,
      icon: UserCheck,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Pending Users",
      value: users.filter((u) => u.status === "Pending").length,
      icon: ShieldCheck,
      color: "text-amber-600",
      bg: "bg-amber-50",
    },
    {
      label: "Suspended Users",
      value: users.filter((u) => u.status === "Suspended").length,
      icon: UserX,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const value = search.toLowerCase();

      const matchesSearch =
        user.name.toLowerCase().includes(value) ||
        user.email.toLowerCase().includes(value) ||
        user.id.toLowerCase().includes(value);

      const matchesRole =
        roleFilter === "All" || user.role === roleFilter;

      const matchesStatus =
        statusFilter === "All" || user.status === statusFilter;

      return matchesSearch && matchesRole && matchesStatus;
    });
  }, [users, search, roleFilter, statusFilter]);

  const updateStatus = (id, status) => {
    setUsers((previous) =>
      previous.map((user) =>
        user.id === id ? { ...user, status } : user
      )
    );
    setOpenMenu(null);
  };

  return (
    <div className="space-y-7">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">
            Platform Management / Users
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            User Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage user accounts and permissions across LearnSphere.
          </p>
        </div>

        <span className="w-fit rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500">
          Demo data
        </span>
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

      {/* User directory */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              All Platform Users
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Search and manage registered accounts.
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
                placeholder="Search users..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-56"
              />
            </div>

            <select
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none focus:border-blue-500"
            >
              <option value="All">All roles</option>
              <option value="Super Admin">Super Admin</option>
              <option value="Institute Admin">Institute Admin</option>
              <option value="Instructor">Instructor</option>
              <option value="Student">Student</option>
              <option value="Finance Admin">Finance Admin</option>
              <option value="Support Agent">Support Agent</option>
            </select>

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
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">User</th>
                <th className="px-5 py-4 font-medium">Role</th>
                <th className="px-5 py-4 font-medium">Institute</th>
                <th className="px-5 py-4 font-medium">Joined</th>
                <th className="px-5 py-4 font-medium">Status</th>
                <th className="px-5 py-4 text-right font-medium">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredUsers.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-700">
                        {user.name
                          .split(" ")
                          .map((word) => word[0])
                          .slice(0, 2)
                          .join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          {user.name}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {user.id} · {user.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                        roleStyles[user.role] || "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {user.institute}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {user.joined}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        statusStyles[user.status]
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() =>
                          setOpenMenu(openMenu === user.id ? null : user.id)
                        }
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <MoreHorizontal size={19} />
                      </button>

                      {openMenu === user.id && (
                        <div className="absolute right-0 z-20 mt-1 w-48 rounded-lg border border-slate-200 bg-white p-1 text-left shadow-lg">
                          <button
                            onClick={() => {
                              setSelectedUser(user);
                              setOpenMenu(null);
                            }}
                            className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                          >
                            <Eye size={15} /> View details
                          </button>

                          {user.status !== "Active" && (
                            <button
                              onClick={() => updateStatus(user.id, "Active")}
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-emerald-700 hover:bg-emerald-50"
                            >
                              <CheckCircle2 size={15} /> Activate account
                            </button>
                          )}

                          {user.status !== "Suspended" && (
                            <button
                              onClick={() =>
                                updateStatus(user.id, "Suspended")
                              }
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                            >
                              <Ban size={15} /> Suspend account
                            </button>
                          )}
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-5 py-12 text-center">
                    <Users size={28} className="mx-auto text-slate-300" />
                    <p className="mt-3 text-sm font-medium text-slate-700">
                      No users found
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Try another search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-200 px-5 py-4 text-sm text-slate-500">
          Showing {filteredUsers.length} of {users.length} users
        </div>
      </div>

      {/* User details modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <h2 className="font-semibold text-slate-900">
                  User Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedUser.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedUser(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-50 font-semibold text-blue-700">
                  {selectedUser.name
                    .split(" ")
                    .map((word) => word[0])
                    .slice(0, 2)
                    .join("")}
                </div>
                <div>
                  <p className="font-semibold text-slate-900">
                    {selectedUser.name}
                  </p>
                  <p className="text-sm text-slate-500">
                    {selectedUser.role}
                  </p>
                </div>
              </div>

              {[
                {
                  label: "Email address",
                  value: selectedUser.email,
                  icon: Mail,
                },
                {
                  label: "Institute",
                  value: selectedUser.institute,
                  icon: Building2,
                },
                {
                  label: "Joined date",
                  value: selectedUser.joined,
                  icon: CalendarDays,
                },
                {
                  label: "Account status",
                  value: selectedUser.status,
                  icon: CheckCircle2,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3 border-b border-slate-100 pb-3 last:border-0"
                  >
                    <Icon size={17} className="text-slate-400" />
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

            <div className="flex justify-end border-t border-slate-200 p-5">
              <button
                onClick={() => setSelectedUser(null)}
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
