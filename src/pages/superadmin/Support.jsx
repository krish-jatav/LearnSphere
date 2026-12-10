
import { useMemo, useState } from "react";
import {
  Search,
  MessageSquare,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Eye,
  X,
  Send,
  Filter,
  Building2,
  CalendarDays,
  User,
} from "lucide-react";

const initialTickets = [
  {
    id: "TKT-1001",
    subject: "Unable to add students to a batch",
    institute: "Bright Future Academy",
    instituteId: "INS001",
    requester: "Amit Sharma",
    email: "amit@brightfuture.com",
    category: "Technical Issue",
    priority: "High",
    status: "Open",
    createdAt: "10 Dec 2026",
    description:
      "We are unable to add new students to our Full Stack Development batch. The system displays an error when we submit the enrollment form.",
    assignedTo: "Support Team",
    replies: [],
  },
  {
    id: "TKT-1002",
    subject: "Subscription payment confirmation",
    institute: "Tech Skills Institute",
    instituteId: "INS002",
    requester: "Neha Verma",
    email: "neha@techskills.com",
    category: "Billing",
    priority: "Medium",
    status: "In Progress",
    createdAt: "09 Dec 2026",
    description:
      "The subscription payment was deducted, but the dashboard still shows our plan as pending. Please verify the transaction.",
    assignedTo: "Billing Team",
    replies: [],
  },
  {
    id: "TKT-1003",
    subject: "Request to update institute branding",
    institute: "NextGen Learning",
    instituteId: "INS003",
    requester: "Rahul Mehta",
    email: "rahul@nextgen.com",
    category: "Account",
    priority: "Low",
    status: "Resolved",
    createdAt: "08 Dec 2026",
    description:
      "We want to update our institute logo and primary brand color in the workspace.",
    assignedTo: "Support Team",
    replies: [],
  },
  {
    id: "TKT-1004",
    subject: "Assessment results are not loading",
    institute: "CodeCraft Academy",
    instituteId: "INS004",
    requester: "Priya Singh",
    email: "priya@codecraft.com",
    category: "Technical Issue",
    priority: "Urgent",
    status: "Open",
    createdAt: "08 Dec 2026",
    description:
      "Students are unable to view their assessment results. This is affecting an active assessment for multiple batches.",
    assignedTo: "Technical Team",
    replies: [],
  },
  {
    id: "TKT-1005",
    subject: "Need help with instructor permissions",
    institute: "Future Edge Institute",
    instituteId: "INS005",
    requester: "Karan Patel",
    email: "karan@futureedge.com",
    category: "Account",
    priority: "Medium",
    status: "In Progress",
    createdAt: "07 Dec 2026",
    description:
      "Our instructors cannot access the course management section. Please help us review their permissions.",
    assignedTo: "Support Team",
    replies: [],
  },
  {
    id: "TKT-1006",
    subject: "Request for invoice copy",
    institute: "Bright Future Academy",
    instituteId: "INS001",
    requester: "Amit Sharma",
    email: "amit@brightfuture.com",
    category: "Billing",
    priority: "Low",
    status: "Closed",
    createdAt: "05 Dec 2026",
    description:
      "Please provide a copy of our latest subscription invoice.",
    assignedTo: "Billing Team",
    replies: [],
  },
];

const readTickets = () => {
  try {
    const saved = localStorage.getItem("superAdminSupportTickets");
    return saved ? JSON.parse(saved) : initialTickets;
  } catch {
    return initialTickets;
  }
};

function StatusBadge({ status }) {
  const styles = {
    Open: "bg-blue-50 text-blue-700",
    "In Progress": "bg-amber-50 text-amber-700",
    Resolved: "bg-emerald-50 text-emerald-700",
    Closed: "bg-slate-100 text-slate-600",
  };

  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium ${
        styles[status] || "bg-slate-100 text-slate-600"
      }`}
    >
      {status}
    </span>
  );
}

function PriorityBadge({ priority }) {
  const styles = {
    Urgent: "text-rose-700 bg-rose-50",
    High: "text-orange-700 bg-orange-50",
    Medium: "text-amber-700 bg-amber-50",
    Low: "text-slate-600 bg-slate-100",
  };

  return (
    <span
      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
        styles[priority] || "bg-slate-100 text-slate-600"
      }`}
    >
      {priority}
    </span>
  );
}

function StatCard({ title, value, description, icon: Icon, color }) {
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
        <div className={`rounded-lg p-2.5 ${color}`}>
          <Icon size={19} />
        </div>
      </div>
    </div>
  );
}

function DetailItem({ label, value, icon: Icon }) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-xs text-slate-500">
        {Icon && <Icon size={13} />}
        {label}
      </p>
      <p className="mt-1 break-words text-sm font-medium text-slate-800">
        {value || "—"}
      </p>
    </div>
  );
}

export default function SuperAdminSupport() {
  const [tickets, setTickets] = useState(readTickets);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [reply, setReply] = useState("");
  const [updatedStatus, setUpdatedStatus] = useState("");
  const [updatedPriority, setUpdatedPriority] = useState("");

  const saveTickets = (updated) => {
    setTickets(updated);
    localStorage.setItem("superAdminSupportTickets", JSON.stringify(updated));
  };

  const stats = useMemo(() => ({
    total: tickets.length,
    open: tickets.filter((t) => t.status === "Open").length,
    inProgress: tickets.filter((t) => t.status === "In Progress").length,
    resolved: tickets.filter(
      (t) => t.status === "Resolved" || t.status === "Closed"
    ).length,
    urgent: tickets.filter(
      (t) => t.priority === "Urgent" && t.status !== "Resolved" && t.status !== "Closed"
    ).length,
  }), [tickets]);

  const filteredTickets = useMemo(() => {
    const term = search.toLowerCase().trim();

    return tickets.filter((ticket) => {
      const matchesSearch =
        ticket.id.toLowerCase().includes(term) ||
        ticket.subject.toLowerCase().includes(term) ||
        ticket.institute.toLowerCase().includes(term) ||
        ticket.requester.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || ticket.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || ticket.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    });
  }, [tickets, search, statusFilter, priorityFilter]);

  const openTicket = (ticket) => {
    setSelectedTicket(ticket);
    setUpdatedStatus(ticket.status);
    setUpdatedPriority(ticket.priority);
    setReply("");
  };

  const saveTicketChanges = () => {
    if (!selectedTicket) return;

    const updated = tickets.map((ticket) =>
      ticket.id === selectedTicket.id
        ? {
            ...ticket,
            status: updatedStatus,
            priority: updatedPriority,
          }
        : ticket
    );

    saveTickets(updated);

    const refreshed = updated.find((t) => t.id === selectedTicket.id);
    setSelectedTicket(refreshed);
  };

  const sendReply = () => {
    if (!reply.trim() || !selectedTicket) return;

    const updated = tickets.map((ticket) =>
      ticket.id === selectedTicket.id
        ? {
            ...ticket,
            replies: [
              ...(ticket.replies || []),
              {
                message: reply.trim(),
                sender: "Platform Support",
                date: new Date().toLocaleString("en-IN"),
              },
            ],
          }
        : ticket
    );

    saveTickets(updated);
    setSelectedTicket(updated.find((t) => t.id === selectedTicket.id));
    setReply("");
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <p className="text-sm text-slate-500">
          Platform / Support / Tickets
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
          Support Management
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Manage support requests and help institutes resolve their issues.
        </p>
      </div>

      {/* Demo Notice */}
      <div className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-3">
        <p className="text-sm text-blue-800">
          <span className="font-semibold">Demo support workspace:</span> Ticket
          records and replies are stored in this browser. Email delivery and
          real-time ticket updates are not connected.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Tickets"
          value={stats.total}
          description="All support requests"
          icon={MessageSquare}
          color="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Open Tickets"
          value={stats.open}
          description="Waiting for support"
          icon={AlertCircle}
          color="bg-rose-50 text-rose-600"
        />
        <StatCard
          title="In Progress"
          value={stats.inProgress}
          description="Currently being handled"
          icon={Clock3}
          color="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Resolved / Closed"
          value={stats.resolved}
          description="Completed support requests"
          icon={CheckCircle2}
          color="bg-emerald-50 text-emerald-600"
        />
      </div>

      {/* Urgent Tickets */}
      {stats.urgent > 0 && (
        <div className="flex items-center gap-3 rounded-lg border border-rose-200 bg-rose-50 p-4">
          <AlertCircle size={19} className="text-rose-600" />
          <div>
            <p className="text-sm font-semibold text-rose-800">
              {stats.urgent} urgent ticket{stats.urgent > 1 ? "s" : ""} need
              attention
            </p>
            <p className="mt-1 text-xs text-rose-700">
              Review urgent requests and prioritize their resolution.
            </p>
          </div>
        </div>
      )}

      {/* Tickets Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">Support Tickets</h2>
            <p className="mt-1 text-xs text-slate-500">
              {filteredTickets.length} tickets found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search tickets..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-56"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
              <option value="Closed">Closed</option>
            </select>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All priorities</option>
              <option value="Urgent">Urgent</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3 font-medium">Ticket</th>
                <th className="px-5 py-3 font-medium">Institute</th>
                <th className="px-5 py-3 font-medium">Requester</th>
                <th className="px-5 py-3 font-medium">Category</th>
                <th className="px-5 py-3 font-medium">Priority</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Created</th>
                <th className="px-5 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredTickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="text-sm font-semibold text-slate-900">
                      {ticket.id}
                    </p>
                    <p className="mt-1 max-w-[220px] truncate text-xs text-slate-500">
                      {ticket.subject}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-800">
                      {ticket.institute}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {ticket.instituteId}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {ticket.requester}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {ticket.category}
                  </td>

                  <td className="px-5 py-4">
                    <PriorityBadge priority={ticket.priority} />
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={ticket.status} />
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {ticket.createdAt}
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => openTicket(ticket)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                    >
                      <Eye size={14} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredTickets.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    No support tickets found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ticket Details Modal */}
      {selectedTicket && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
          onClick={() => setSelectedTicket(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <p className="text-xs text-slate-500">
                  Ticket ID: {selectedTicket.id}
                </p>
                <h2 className="mt-1 font-semibold text-slate-900">
                  {selectedTicket.subject}
                </h2>
              </div>

              <button
                onClick={() => setSelectedTicket(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-6 p-5">
              {/* Requester Information */}
              <div className="grid gap-4 sm:grid-cols-2">
                <DetailItem
                  label="Institute"
                  value={selectedTicket.institute}
                  icon={Building2}
                />
                <DetailItem
                  label="Institute ID"
                  value={selectedTicket.instituteId}
                />
                <DetailItem
                  label="Requester"
                  value={selectedTicket.requester}
                  icon={User}
                />
                <DetailItem
                  label="Email"
                  value={selectedTicket.email}
                  icon={MessageSquare}
                />
                <DetailItem
                  label="Category"
                  value={selectedTicket.category}
                />
                <DetailItem
                  label="Created Date"
                  value={selectedTicket.createdAt}
                  icon={CalendarDays}
                />
              </div>

              {/* Description */}
              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  Issue Description
                </h3>
                <p className="mt-2 rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-600">
                  {selectedTicket.description}
                </p>
              </div>

              {/* Status and Priority */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Ticket Status
                  </label>
                  <select
                    value={updatedStatus}
                    onChange={(e) => setUpdatedStatus(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option>Open</option>
                    <option>In Progress</option>
                    <option>Resolved</option>
                    <option>Closed</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Priority
                  </label>
                  <select
                    value={updatedPriority}
                    onChange={(e) => setUpdatedPriority(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option>Urgent</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  onClick={saveTicketChanges}
                  className="rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800"
                >
                  Update Ticket
                </button>
              </div>

              {/* Conversation */}
              <div className="border-t border-slate-100 pt-5">
                <h3 className="text-sm font-semibold text-slate-800">
                  Support Conversation
                </h3>

                <div className="mt-3 space-y-3">
                  {(selectedTicket.replies || []).map((item, index) => (
                    <div
                      key={`${selectedTicket.id}-${index}`}
                      className="rounded-lg bg-slate-50 p-3"
                    >
                      <div className="flex flex-wrap justify-between gap-2">
                        <p className="text-xs font-semibold text-slate-800">
                          {item.sender}
                        </p>
                        <p className="text-xs text-slate-400">{item.date}</p>
                      </div>
                      <p className="mt-2 text-sm leading-5 text-slate-600">
                        {item.message}
                      </p>
                    </div>
                  ))}

                  {(!selectedTicket.replies ||
                    selectedTicket.replies.length === 0) && (
                    <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
                      No replies have been added to this ticket yet.
                    </p>
                  )}
                </div>

                <div className="mt-4">
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Add Support Reply
                  </label>
                  <textarea
                    value={reply}
                    onChange={(e) => setReply(e.target.value)}
                    rows={3}
                    placeholder="Write a response to this ticket..."
                    className="w-full resize-none rounded-lg border border-slate-200 px-3 py-3 text-sm outline-none focus:border-blue-500"
                  />
                  <div className="mt-3 flex justify-end">
                    <button
                      onClick={sendReply}
                      disabled={!reply.trim()}
                      className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Send size={15} />
                      Add Reply
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
