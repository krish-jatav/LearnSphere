
import { useMemo, useState } from "react";
import {
  Bell,
  Plus,
  Search,
  X,
  Pencil,
  Trash2,
  Send,
  Clock3,
  Users,
  Megaphone,
  CalendarDays,
  CheckCircle2,
  FileEdit,
} from "lucide-react";

const initialNotifications = [
  {
    id: "NOT001",
    title: "Scheduled platform maintenance",
    message: "LearnSphere will undergo scheduled maintenance. Some services may be temporarily unavailable.",
    audience: "Everyone",
    priority: "High",
    status: "Published",
    date: "10 Dec 2026",
    createdAt: "10 Dec 2026",
  },
  {
    id: "NOT002",
    title: "New assessment features",
    message: "New assessment management improvements are now available for instructors.",
    audience: "Instructors",
    priority: "Normal",
    status: "Published",
    date: "08 Dec 2026",
    createdAt: "08 Dec 2026",
  },
  {
    id: "NOT003",
    title: "Subscription renewal reminder",
    message: "Please review your institute subscription before the renewal date.",
    audience: "Institute Admins",
    priority: "Normal",
    status: "Draft",
    date: "12 Dec 2026",
    createdAt: "09 Dec 2026",
  },
];

const emptyForm = {
  title: "",
  message: "",
  audience: "Everyone",
  priority: "Normal",
  status: "Draft",
  date: "",
};

const loadNotifications = () => {
  try {
    const saved = localStorage.getItem("superAdminNotifications");
    return saved ? JSON.parse(saved) : initialNotifications;
  } catch {
    return initialNotifications;
  }
};

export default function Notifications() {
  const [notifications, setNotifications] = useState(loadNotifications);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [audienceFilter, setAudienceFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const saveNotifications = (updated) => {
    setNotifications(updated);
    localStorage.setItem("superAdminNotifications", JSON.stringify(updated));
  };

  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      const matchesSearch = `${item.title} ${item.message}`
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      const matchesAudience =
        audienceFilter === "All" || item.audience === audienceFilter;

      return matchesSearch && matchesStatus && matchesAudience;
    });
  }, [notifications, search, statusFilter, audienceFilter]);

  const stats = [
    {
      label: "Total notifications",
      value: notifications.length,
      icon: <Bell size={19} />,
    },
    {
      label: "Published",
      value: notifications.filter((item) => item.status === "Published").length,
      icon: <CheckCircle2 size={19} />,
    },
    {
      label: "Drafts",
      value: notifications.filter((item) => item.status === "Draft").length,
      icon: <FileEdit size={19} />,
    },
    {
      label: "Scheduled",
      value: notifications.filter((item) => item.status === "Scheduled").length,
      icon: <Clock3 size={19} />,
    },
  ];

  const openCreate = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowModal(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      message: item.message,
      audience: item.audience,
      priority: item.priority,
      status: item.status,
      date: item.date || "",
    });
    setShowModal(true);
  };

  const handleSave = (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.message.trim()) return;

    const updatedItem = {
      ...form,
      title: form.title.trim(),
      message: form.message.trim(),
      id: editingId || `NOT${Date.now()}`,
      createdAt: editingId
        ? notifications.find((item) => item.id === editingId)?.createdAt
        : new Date().toLocaleDateString("en-IN"),
    };

    const updated = editingId
      ? notifications.map((item) =>
          item.id === editingId ? updatedItem : item
        )
      : [updatedItem, ...notifications];

    saveNotifications(updated);
    setShowModal(false);
  };

  const deleteNotification = (id) => {
    if (!window.confirm("Delete this notification?")) return;
    saveNotifications(notifications.filter((item) => item.id !== id));
  };

  const publishNotification = (item) => {
    saveNotifications(
      notifications.map((notification) =>
        notification.id === item.id
          ? { ...notification, status: "Published" }
          : notification
      )
    );
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Megaphone size={17} />
            Platform communication
          </div>
          <h1 className="mt-2 text-2xl font-semibold text-slate-900">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Create and manage announcements across LearnSphere.
          </p>
        </div>

        <button
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
        >
          <Plus size={17} />
          Create notification
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5"
          >
            <div>
              <p className="text-sm text-slate-500">{stat.label}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {stat.value}
              </p>
            </div>
            <div className="rounded-lg bg-slate-100 p-3 text-slate-600">
              {stat.icon}
            </div>
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-3 border-b border-slate-100 p-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search notifications..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-slate-400"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none"
          >
            <option>All</option>
            <option>Published</option>
            <option>Draft</option>
            <option>Scheduled</option>
          </select>

          <select
            value={audienceFilter}
            onChange={(event) => setAudienceFilter(event.target.value)}
            className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none"
          >
            <option>All</option>
            <option>Everyone</option>
            <option>Institute Admins</option>
            <option>Instructors</option>
            <option>Students</option>
            <option>Finance Admins</option>
            <option>Support Agents</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-slate-50 text-xs text-slate-500">
              <tr>
                <th className="px-5 py-3 font-medium">Notification</th>
                <th className="px-4 py-3 font-medium">Audience</th>
                <th className="px-4 py-3 font-medium">Priority</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-5 py-3 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredNotifications.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">{item.title}</p>
                    <p className="mt-1 max-w-md truncate text-xs text-slate-500">
                      {item.message}
                    </p>
                  </td>
                  <td className="px-4 py-4 text-slate-600">{item.audience}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                        item.priority === "High"
                          ? "bg-red-50 text-red-700"
                          : item.priority === "Low"
                            ? "bg-slate-100 text-slate-600"
                            : "bg-blue-50 text-blue-700"
                      }`}
                    >
                      {item.priority}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-600">{item.date || "—"}</td>
                  <td className="px-4 py-4">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      item.status === "Published"
                        ? "bg-emerald-50 text-emerald-700"
                        : item.status === "Scheduled"
                          ? "bg-amber-50 text-amber-700"
                          : "bg-slate-100 text-slate-600"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex justify-end gap-1">
                      {item.status !== "Published" && (
                        <button
                          onClick={() => publishNotification(item)}
                          title="Publish now"
                          className="rounded-lg p-2 text-emerald-700 hover:bg-emerald-50"
                        >
                          <Send size={16} />
                        </button>
                      )}
                      <button
                        onClick={() => openEdit(item)}
                        title="Edit"
                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => deleteNotification(item.id)}
                        title="Delete"
                        className="rounded-lg p-2 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredNotifications.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-5 py-12 text-center text-sm text-slate-500">
                    No notifications found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-2xl overflow-hidden rounded-xl bg-white shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-semibold text-slate-900">
                  {editingId ? "Edit notification" : "Create notification"}
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Define the message and target audience.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg p-2 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="max-h-[70vh] space-y-4 overflow-y-auto p-5">
              <label className="block text-sm font-medium text-slate-700">
                Notification title
                <input
                  required
                  maxLength={100}
                  value={form.title}
                  onChange={(event) =>
                    setForm({ ...form, title: event.target.value })
                  }
                  placeholder="Enter announcement title"
                  className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-slate-400"
                />
              </label>

              <label className="block text-sm font-medium text-slate-700">
                Message
                <textarea
                  required
                  rows={4}
                  maxLength={1000}
                  value={form.message}
                  onChange={(event) =>
                    setForm({ ...form, message: event.target.value })
                  }
                  placeholder="Write your announcement..."
                  className="mt-2 w-full resize-y rounded-lg border border-slate-200 px-3 py-2.5 font-normal outline-none focus:border-slate-400"
                />
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-slate-700">
                  Target audience
                  <select
                    value={form.audience}
                    onChange={(event) =>
                      setForm({ ...form, audience: event.target.value })
                    }
                    className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal"
                  >
                    <option>Everyone</option>
                    <option>Institute Admins</option>
                    <option>Instructors</option>
                    <option>Students</option>
                    <option>Finance Admins</option>
                    <option>Support Agents</option>
                  </select>
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Priority
                  <select
                    value={form.priority}
                    onChange={(event) =>
                      setForm({ ...form, priority: event.target.value })
                    }
                    className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal"
                  >
                    <option>Low</option>
                    <option>Normal</option>
                    <option>High</option>
                  </select>
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Publish date
                  <div className="relative mt-2">
                    <CalendarDays
                      size={16}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />
                    <input
                      type="date"
                      value={form.date}
                      onChange={(event) =>
                        setForm({ ...form, date: event.target.value })
                      }
                      className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 font-normal"
                    />
                  </div>
                </label>

                <label className="text-sm font-medium text-slate-700">
                  Status
                  <select
                    value={form.status}
                    onChange={(event) =>
                      setForm({ ...form, status: event.target.value })
                    }
                    className="mt-2 w-full rounded-lg border border-slate-200 px-3 py-2.5 font-normal"
                  >
                    <option>Draft</option>
                    <option>Scheduled</option>
                    <option>Published</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="flex justify-end gap-2 border-t border-slate-100 p-4">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="rounded-lg border border-slate-200 px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
              >
                Save notification
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
