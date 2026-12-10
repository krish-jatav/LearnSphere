
import { useMemo, useState } from "react";
import {
  Search,
  MessageCircle,
  Headphones,
  BookOpen,
  Plus,
  ChevronDown,
  ChevronUp,
  Clock3,
  CheckCircle2,
  AlertCircle,
  Send,
  LifeBuoy,
} from "lucide-react";

const initialFaqs = [
  {
    id: 1,
    category: "Students",
    question: "How do I add a new student?",
    answer:
      "Open the Students section from your institute workspace. Select Add Student, enter the student's information, assign a course or batch, and save the record.",
  },
  {
    id: 2,
    category: "Courses",
    question: "How can I create and publish a course?",
    answer:
      "Navigate to Courses, select Create Course, enter the course details, assign an instructor, and choose Published when the course is ready.",
  },
  {
    id: 3,
    category: "Batches",
    question: "Can I assign multiple students to a batch?",
    answer:
      "Yes. You can manage student enrollment from the batch and student management sections. Batch capacity determines how many students can be assigned.",
  },
  {
    id: 4,
    category: "Assessments",
    question: "How can I track assessment submissions?",
    answer:
      "Open Assessments and select an assessment to view its submission summary and student submission records.",
  },
  {
    id: 5,
    category: "Reports",
    question: "Can I export institute reports?",
    answer:
      "Open the Reports section and use the Export CSV option to download the available report data.",
  },
  {
    id: 6,
    category: "Account",
    question: "How do I update institute information?",
    answer:
      "Open Settings, select Institute Profile, update the required information, and save your changes.",
  },
];

const initialTickets = [
  {
    id: "TKT-1001",
    subject: "Unable to update student enrollment",
    category: "Student Management",
    priority: "Medium",
    status: "In Progress",
    date: "08 Dec 2026",
  },
  {
    id: "TKT-1002",
    subject: "Course report export issue",
    category: "Reports",
    priority: "Low",
    status: "Resolved",
    date: "05 Dec 2026",
  },
];

const categories = [
  "Student Management",
  "Course Management",
  "Batch Management",
  "Assessments",
  "Reports",
  "Account & Settings",
  "Other",
];

function StatusBadge({ status }) {
  const styles = {
    "In Progress": "bg-blue-50 text-blue-700",
    Resolved: "bg-emerald-50 text-emerald-700",
    Open: "bg-amber-50 text-amber-700",
    Closed: "bg-slate-100 text-slate-600",
  };

  return (
    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${styles[status] || styles.Open}`}>
      {status}
    </span>
  );
}

export default function Support() {
  const [search, setSearch] = useState("");
  const [activeFaq, setActiveFaq] = useState(1);
  const [category, setCategory] = useState("All");
  const [showForm, setShowForm] = useState(false);
  const [tickets, setTickets] = useState(() => {
    try {
      const saved = localStorage.getItem("instituteSupportTickets");
      return saved ? JSON.parse(saved) : initialTickets;
    } catch {
      return initialTickets;
    }
  });

  const [form, setForm] = useState({
    subject: "",
    category: "Student Management",
    priority: "Medium",
    description: "",
  });

  const filteredFaqs = useMemo(() => {
    return initialFaqs.filter((faq) => {
      const matchesSearch =
        faq.question.toLowerCase().includes(search.toLowerCase()) ||
        faq.answer.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || faq.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  const submitTicket = (event) => {
    event.preventDefault();

    const newTicket = {
      id: `TKT-${Date.now()}`,
      ...form,
      status: "Open",
      date: new Date().toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }),
    };

    const updatedTickets = [newTicket, ...tickets];
    setTickets(updatedTickets);
    localStorage.setItem(
      "instituteSupportTickets",
      JSON.stringify(updatedTickets)
    );

    setForm({
      subject: "",
      category: "Student Management",
      priority: "Medium",
      description: "",
    });

    setShowForm(false);
  };

  const ticketStats = [
    {
      label: "Total Tickets",
      value: tickets.length,
      icon: MessageCircle,
      color: "bg-blue-50 text-blue-600",
    },
    {
      label: "Open Tickets",
      value: tickets.filter((ticket) => ticket.status === "Open").length,
      icon: Clock3,
      color: "bg-amber-50 text-amber-600",
    },
    {
      label: "In Progress",
      value: tickets.filter((ticket) => ticket.status === "In Progress").length,
      icon: AlertCircle,
      color: "bg-indigo-50 text-indigo-600",
    },
    {
      label: "Resolved",
      value: tickets.filter((ticket) => ticket.status === "Resolved").length,
      icon: CheckCircle2,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  return (
    <div className="space-y-7 pb-8">
      {/* Header */}
      <div>
        <p className="text-sm text-slate-500">Workspace / Help & Support</p>
        <h1 className="mt-1 text-2xl font-semibold text-slate-900">
          Help & Support
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Find answers, report issues and manage your support requests.
        </p>
      </div>

      {/* Support banner */}
      <div className="flex flex-col justify-between gap-5 rounded-xl bg-slate-900 p-6 text-white md:flex-row md:items-center md:p-8">
        <div className="max-w-xl">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
            <LifeBuoy size={23} />
          </div>
          <h2 className="mt-4 text-xl font-semibold">
            How can we help your institute?
          </h2>
          <p className="mt-2 text-sm leading-6 text-slate-300">
            Explore our help resources or create a support ticket. Our support
            team can help with workspace and platform-related issues.
          </p>
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100"
        >
          <Plus size={17} />
          Create Support Ticket
        </button>
      </div>

      {/* Ticket statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {ticketStats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${item.color}`}>
                <Icon size={20} />
              </div>
              <p className="mt-4 text-sm text-slate-500">{item.label}</p>
              <h3 className="mt-1 text-2xl font-semibold text-slate-900">
                {item.value}
              </h3>
            </div>
          );
        })}
      </div>

      {/* FAQ */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 md:p-6">
        <div>
          <h2 className="font-semibold text-slate-900">
            Frequently Asked Questions
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Find quick answers to common institute workspace questions.
          </p>
        </div>

        <div className="mt-5 flex flex-col gap-3 md:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search help articles..."
              className="w-full rounded-lg border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
            />
          </div>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="All">All Categories</option>
            <option value="Students">Students</option>
            <option value="Courses">Courses</option>
            <option value="Batches">Batches</option>
            <option value="Assessments">Assessments</option>
            <option value="Reports">Reports</option>
            <option value="Account">Account</option>
          </select>
        </div>

        <div className="mt-5 divide-y divide-slate-100">
          {filteredFaqs.map((faq) => {
            const isOpen = activeFaq === faq.id;

            return (
              <div key={faq.id}>
                <button
                  onClick={() => setActiveFaq(isOpen ? null : faq.id)}
                  className="flex w-full items-center justify-between gap-4 py-4 text-left"
                >
                  <div>
                    <span className="text-xs font-medium text-blue-600">
                      {faq.category}
                    </span>
                    <p className="mt-1 text-sm font-medium text-slate-800">
                      {faq.question}
                    </p>
                  </div>

                  {isOpen ? (
                    <ChevronUp size={18} className="shrink-0 text-slate-400" />
                  ) : (
                    <ChevronDown size={18} className="shrink-0 text-slate-400" />
                  )}
                </button>

                {isOpen && (
                  <p className="max-w-3xl pb-4 text-sm leading-6 text-slate-500">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}

          {filteredFaqs.length === 0 && (
            <p className="py-8 text-center text-sm text-slate-500">
              No help articles found.
            </p>
          )}
        </div>
      </section>

      {/* Ticket history */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              Support Ticket History
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Track the status of your support requests.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Plus size={16} />
            New Ticket
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-5 py-4 font-medium">Ticket ID</th>
                <th className="px-5 py-4 font-medium">Subject</th>
                <th className="px-5 py-4 font-medium">Category</th>
                <th className="px-5 py-4 font-medium">Priority</th>
                <th className="px-5 py-4 font-medium">Created</th>
                <th className="px-5 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {tickets.map((ticket) => (
                <tr key={ticket.id} className="hover:bg-slate-50">
                  <td className="px-5 py-4 font-medium text-blue-600">
                    {ticket.id}
                  </td>
                  <td className="px-5 py-4 font-medium text-slate-800">
                    {ticket.subject}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {ticket.category}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {ticket.priority}
                  </td>
                  <td className="px-5 py-4 text-slate-500">
                    {ticket.date}
                  </td>
                  <td className="px-5 py-4">
                    <StatusBadge status={ticket.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {tickets.length === 0 && (
            <p className="p-8 text-center text-sm text-slate-500">
              You haven't created any support tickets yet.
            </p>
          )}
        </div>
      </section>

      {/* Contact cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            {/* <Mail size={20} /> */}
          </div>
          <h3 className="mt-4 font-semibold text-slate-900">
            Email Support
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Reach out to the support team for platform assistance.
          </p>
          <a
            href="mailto:support@learnsphere.example"
            className="mt-3 inline-block text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            support@learnsphere.example
          </a>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <BookOpen size={20} />
          </div>
          <h3 className="mt-4 font-semibold text-slate-900">
            Help Center
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Browse platform guides and documentation.
          </p>
          <span className="mt-3 inline-block text-sm font-medium text-slate-400">
            Coming soon
          </span>
        </div>
      </div>

      {/* Create ticket modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4">
          <div className="my-auto w-full max-w-xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-100 p-5">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Create Support Ticket
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  Describe the issue you need help with.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="rounded-lg px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100"
              >
                Close
              </button>
            </div>

            <form onSubmit={submitTicket} className="space-y-4 p-5">
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Subject
                </label>
                <input
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm({ ...form, subject: e.target.value })
                  }
                  placeholder="Enter ticket subject"
                  className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Category
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    {categories.map((item) => (
                      <option key={item}>{item}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Priority
                  </label>
                  <select
                    value={form.priority}
                    onChange={(e) =>
                      setForm({ ...form, priority: e.target.value })
                    }
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Urgent</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Description
                </label>
                <textarea
                  required
                  rows={5}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Explain the issue and include relevant details..."
                  className="w-full resize-y rounded-lg border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
                >
                  <Send size={15} />
                  Submit Ticket
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
