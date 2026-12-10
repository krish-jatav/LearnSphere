
import { useMemo, useState } from "react";
import {
  Search,
  ShieldCheck,
  Building2,
  Users,
  CreditCard,
  Settings,
  MessageSquare,
  Eye,
  X,
  CalendarDays,
  Activity,
  Download,
} from "lucide-react";

const initialLogs = [
  {
    id: "LOG001",
    actor: "Super Admin",
    actorEmail: "admin@learnsphere.com",
    action: "Institute Activated",
    category: "Institute",
    target: "Bright Future Academy",
    targetId: "INS001",
    date: "10 Dec 2026",
    time: "10:42 AM",
    ip: "192.168.1.10",
    description: "Institute account was activated from the institute management page.",
    result: "Success",
  },
  {
    id: "LOG002",
    actor: "Super Admin",
    actorEmail: "admin@learnsphere.com",
    action: "Subscription Plan Changed",
    category: "Subscription",
    target: "Tech Skills Institute",
    targetId: "SUB002",
    date: "10 Dec 2026",
    time: "10:15 AM",
    ip: "192.168.1.10",
    description: "Subscription plan was changed from Starter to Enterprise.",
    result: "Success",
  },
  {
    id: "LOG003",
    actor: "Support Admin",
    actorEmail: "support@learnsphere.com",
    action: "Ticket Status Updated",
    category: "Support",
    target: "Ticket TKT-1001",
    targetId: "TKT-1001",
    date: "09 Dec 2026",
    time: "04:30 PM",
    ip: "192.168.1.15",
    description: "Support ticket status was changed from Open to In Progress.",
    result: "Success",
  },
  {
    id: "LOG004",
    actor: "Super Admin",
    actorEmail: "admin@learnsphere.com",
    action: "User Suspended",
    category: "User",
    target: "Rahul Mehta",
    targetId: "USR004",
    date: "09 Dec 2026",
    time: "02:20 PM",
    ip: "192.168.1.10",
    description: "User account was suspended by a platform administrator.",
    result: "Success",
  },
  {
    id: "LOG005",
    actor: "Finance Admin",
    actorEmail: "finance@learnsphere.com",
    action: "Payment Reviewed",
    category: "Payment",
    target: "PAY-2026-004",
    targetId: "PAY-2026-004",
    date: "08 Dec 2026",
    time: "11:05 AM",
    ip: "192.168.1.22",
    description: "A failed payment transaction was reviewed.",
    result: "Success",
  },
  {
    id: "LOG006",
    actor: "Super Admin",
    actorEmail: "admin@learnsphere.com",
    action: "Platform Settings Updated",
    category: "Settings",
    target: "Platform Configuration",
    targetId: "SETTINGS",
    date: "08 Dec 2026",
    time: "09:45 AM",
    ip: "192.168.1.10",
    description: "Platform notification preferences were updated.",
    result: "Success",
  },
  {
    id: "LOG007",
    actor: "Super Admin",
    actorEmail: "admin@learnsphere.com",
    action: "Institute Suspended",
    category: "Institute",
    target: "NextGen Learning",
    targetId: "INS003",
    date: "07 Dec 2026",
    time: "03:10 PM",
    ip: "192.168.1.10",
    description: "Institute access was temporarily suspended.",
    result: "Success",
  },
];

const readLogs = () => {
  try {
    const saved = localStorage.getItem("superAdminAuditLogs");
    return saved ? JSON.parse(saved) : initialLogs;
  } catch {
    return initialLogs;
  }
};

const categoryIcons = {
  Institute: Building2,
  User: Users,
  Subscription: CreditCard,
  Payment: CreditCard,
  Support: MessageSquare,
  Settings,
};

function CategoryBadge({ category }) {
  const styles = {
    Institute: "bg-blue-50 text-blue-700",
    User: "bg-violet-50 text-violet-700",
    Subscription: "bg-indigo-50 text-indigo-700",
    Payment: "bg-emerald-50 text-emerald-700",
    Support: "bg-amber-50 text-amber-700",
    Settings: "bg-slate-100 text-slate-700",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        styles[category] || "bg-slate-100 text-slate-600"
      }`}
    >
      {category}
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-semibold text-slate-900">
            {value}
          </h3>
          <p className="mt-2 text-xs text-slate-500">{description}</p>
        </div>
        <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
          <Icon size={19} />
        </div>
      </div>
    </div>
  );
}

export default function SuperAdminAuditLogs() {
  const [logs] = useState(readLogs);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [selectedLog, setSelectedLog] = useState(null);

  const filteredLogs = useMemo(() => {
    const term = search.toLowerCase().trim();

    return logs.filter((log) => {
      const matchesSearch =
        log.id.toLowerCase().includes(term) ||
        log.actor.toLowerCase().includes(term) ||
        log.action.toLowerCase().includes(term) ||
        log.target.toLowerCase().includes(term) ||
        log.targetId.toLowerCase().includes(term);

      const matchesCategory =
        categoryFilter === "All" || log.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [logs, search, categoryFilter]);

  const exportCSV = () => {
    const headers = [
      "Log ID",
      "Actor",
      "Actor Email",
      "Action",
      "Category",
      "Target",
      "Target ID",
      "Date",
      "Time",
      "IP Address",
      "Result",
    ];

    const rows = filteredLogs.map((log) => [
      log.id,
      log.actor,
      log.actorEmail,
      log.action,
      log.category,
      log.target,
      log.targetId,
      log.date,
      log.time,
      log.ip,
      log.result,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "learnsphere-audit-logs.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">
            Platform / Security / Audit Logs
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Audit Logs
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review administrative actions and platform activity history.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <Download size={16} />
          Export Logs
        </button>
      </div>

      {/* Demo Notice */}
      <div className="flex items-start gap-3 rounded-lg border border-blue-100 bg-blue-50 p-4">
        <ShieldCheck size={19} className="mt-0.5 text-blue-600" />
        <div>
          <p className="text-sm font-medium text-blue-900">
            Audit log prototype
          </p>
          <p className="mt-1 text-xs leading-5 text-blue-700">
            These are sample records. In production, audit events should be
            generated by the backend, timestamped by the server, and protected
            against unauthorized modification or deletion.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Activities"
          value={logs.length}
          description="Recorded sample events"
          icon={Activity}
        />
        <StatCard
          title="Admin Actions"
          value={logs.filter((log) =>
            log.actor.toLowerCase().includes("admin")
          ).length}
          description="Actions by admin accounts"
          icon={ShieldCheck}
        />
        <StatCard
          title="Activity Categories"
          value={new Set(logs.map((log) => log.category)).size}
          description="Different event categories"
          icon={CalendarDays}
        />
      </div>

      {/* Logs Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Activity History
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Showing {filteredLogs.length} records
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search activity..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All categories</option>
              <option value="Institute">Institute</option>
              <option value="User">User</option>
              <option value="Subscription">Subscription</option>
              <option value="Payment">Payment</option>
              <option value="Support">Support</option>
              <option value="Settings">Settings</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 font-medium">Activity</th>
                <th className="px-5 py-3 font-medium">Performed By</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Target</th>
                <th className="px-5 py-3 font-medium">Date & Time</th>
                <th className="px-5 py-3 font-medium">Result</th>
                <th className="px-5 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredLogs.map((log) => {
                const Icon = categoryIcons[log.category] || Activity;

                return (
                  <tr key={log.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="rounded-lg bg-slate-100 p-2 text-slate-600">
                          <Icon size={16} />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-900">
                            {log.action}
                          </p>
                          <p className="mt-1 text-xs text-slate-400">
                            {log.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-800">
                        {log.actor}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {log.actorEmail}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <CategoryBadge category={log.category} />
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">{log.target}</p>
                      <p className="mt-1 text-xs text-slate-400">
                        {log.targetId}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <p className="text-sm text-slate-700">{log.date}</p>
                      <p className="mt-1 text-xs text-slate-400">{log.time}</p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                        {log.result}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        onClick={() => setSelectedLog(log)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                      >
                        <Eye size={14} />
                        Details
                      </button>
                    </td>
                  </tr>
                );
              })}

              {filteredLogs.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    No activity records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Details Modal */}
      {selectedLog && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
          onClick={() => setSelectedLog(null)}
        >
          <div
            className="w-full max-w-xl rounded-xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <p className="text-xs text-slate-500">
                  Activity ID: {selectedLog.id}
                </p>
                <h2 className="mt-1 font-semibold text-slate-900">
                  Activity Details
                </h2>
              </div>
              <button
                onClick={() => setSelectedLog(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div>
                <p className="text-xs text-slate-500">Action performed</p>
                <p className="mt-1 font-semibold text-slate-900">
                  {selectedLog.action}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-slate-500">Performed by</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {selectedLog.actor}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedLog.actorEmail}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Category</p>
                  <div className="mt-2">
                    <CategoryBadge category={selectedLog.category} />
                  </div>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Target</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {selectedLog.target}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    {selectedLog.targetId}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Date and time</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {selectedLog.date} · {selectedLog.time}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">IP address</p>
                  <p className="mt-1 text-sm font-medium text-slate-800">
                    {selectedLog.ip}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-slate-500">Result</p>
                  <p className="mt-1 text-sm font-medium text-emerald-700">
                    {selectedLog.result}
                  </p>
                </div>
              </div>

              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-medium text-slate-500">
                  Description
                </p>
                <p className="mt-2 text-sm leading-6 text-slate-700">
                  {selectedLog.description}
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-200 p-4">
              <button
                onClick={() => setSelectedLog(null)}
                className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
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
