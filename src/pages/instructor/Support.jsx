
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  MessageCircle,
  CircleHelp,
  Clock,
  CheckCircle2,
  ChevronDown,
  Send,
  LifeBuoy,
  FileText,
  Headphones,
} from "lucide-react";

const faqs = [
  {
    question: "How do I create a new course?",
    answer:
      "Open My Courses from the sidebar, select Create Course, enter the course details and save it. You can then add sections and lessons using the course builder.",
  },
  {
    question: "How can I add students to a batch?",
    answer:
      "Open the Students section and create a student profile. Assign the student to the required course and batch.",
  },
  {
    question: "How do I review student submissions?",
    answer:
      "Go to Assessments, open the required assessment and select Review against a student submission. You can provide marks and feedback.",
  },
  {
    question: "Can I update course content after publishing?",
    answer:
      "Yes. Open the course builder, update the required sections or lessons, and save your changes.",
  },
  {
    question: "Where can I check student performance?",
    answer:
      "Visit Reports to review course performance, student progress and assessment results.",
  },
];

const initialTickets = [
  {
    id: "TKT001",
    subject: "Unable to upload course video",
    category: "Technical Issue",
    priority: "High",
    status: "In Progress",
    date: "08 Dec 2026",
  },
  {
    id: "TKT002",
    subject: "Need help with student enrollment",
    category: "General Query",
    priority: "Medium",
    status: "Resolved",
    date: "05 Dec 2026",
  },
];

export default function Support() {
  const [search, setSearch] = useState("");
  const [activeFaq, setActiveFaq] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [tickets, setTickets] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("instructorSupportTickets") || "null"
      );
      return saved || initialTickets;
    } catch {
      return initialTickets;
    }
  });

  const [formData, setFormData] = useState({
    subject: "",
    category: "Technical Issue",
    priority: "Medium",
    message: "",
  });

  const filteredFaqs = useMemo(() => {
    return faqs.filter(
      (faq) =>
        faq.question.toLowerCase().includes(search.toLowerCase()) ||
        faq.answer.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const updateField = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.subject.trim() || !formData.message.trim()) {
      alert("Please fill in all required fields.");
      return;
    }

    const newTicket = {
      id: `TKT${Date.now()}`,
      ...formData,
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
      "instructorSupportTickets",
      JSON.stringify(updatedTickets)
    );

    setFormData({
      subject: "",
      category: "Technical Issue",
      priority: "Medium",
      message: "",
    });

    setShowForm(false);
    alert("Support ticket created successfully.");
  };

  const statusStyle = {
    Open: "bg-blue-50 text-blue-700",
    "In Progress": "bg-amber-50 text-amber-700",
    Resolved: "bg-emerald-50 text-emerald-700",
  };

  return (
    <div className="space-y-7 pb-10">
      {/* Header */}
      <div>
        <p className="mb-2 text-sm font-medium text-indigo-600">
          Instructor Workspace
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
          Help & Support
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Find answers or contact our support team for assistance.
        </p>
      </div>

      {/* Support banner */}
      <div className="flex flex-col justify-between gap-5 rounded-2xl bg-slate-900 p-6 text-white sm:flex-row sm:items-center sm:p-8">
        <div>
          <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
            <LifeBuoy size={23} />
          </div>
          <h2 className="text-xl font-semibold">
            How can we help you today?
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
            Get help with courses, students, batches, assessments and your
            instructor workspace.
          </p>
        </div>

        <button
          onClick={() => setShowForm(!showForm)}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
        >
          <Plus size={17} />
          Create support ticket
        </button>
      </div>

      {/* Quick support options */}
      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            icon: CircleHelp,
            title: "Knowledge Base",
            description: "Browse common questions and answers.",
          },
          {
            icon: MessageCircle,
            title: "Support Tickets",
            description: "Track your submitted support requests.",
          },
          {
            icon: Headphones,
            title: "Technical Help",
            description: "Get assistance with technical issues.",
          },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                <Icon size={20} />
              </div>
              <h3 className="text-sm font-semibold text-slate-900">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* Create ticket form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
                Create a support ticket
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Describe your issue so the support team can assist you.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-sm font-medium text-slate-500 hover:text-slate-900"
            >
              Cancel
            </button>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Subject *
              </label>
              <input
                name="subject"
                value={formData.subject}
                onChange={updateField}
                placeholder="Enter issue title"
                className="settings-input"
                required
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Category
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={updateField}
                className="settings-input"
              >
                <option>Technical Issue</option>
                <option>Course Management</option>
                <option>Student Management</option>
                <option>Assessment Issue</option>
                <option>General Query</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Priority
              </label>
              <select
                name="priority"
                value={formData.priority}
                onChange={updateField}
                className="settings-input"
              >
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Describe your issue *
              </label>
              <textarea
                name="message"
                value={formData.message}
                onChange={updateField}
                rows={5}
                placeholder="Explain what happened and what you were trying to do..."
                className="settings-input resize-none"
                required
              />
            </div>
          </div>

          <div className="mt-5 flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-indigo-700"
            >
              <Send size={16} />
              Submit ticket
            </button>
          </div>
        </form>
      )}

      {/* FAQ */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="mb-5">
          <h2 className="text-lg font-semibold text-slate-900">
            Frequently asked questions
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Find quick answers to common instructor questions.
          </p>
        </div>

        <div className="relative mb-5">
          <Search
            size={18}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search questions..."
            className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-indigo-500"
          />
        </div>

        <div className="divide-y divide-slate-100">
          {filteredFaqs.map((faq, index) => (
            <div key={faq.question} className="py-4">
              <button
                onClick={() =>
                  setActiveFaq(activeFaq === index ? null : index)
                }
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <span className="text-sm font-medium text-slate-800">
                  {faq.question}
                </span>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-slate-400 transition ${
                    activeFaq === index ? "rotate-180" : ""
                  }`}
                />
              </button>

              {activeFaq === index && (
                <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-500">
                  {faq.answer}
                </p>
              )}
            </div>
          ))}

          {filteredFaqs.length === 0 && (
            <p className="py-8 text-center text-sm text-slate-500">
              No matching questions found.
            </p>
          )}
        </div>
      </section>

      {/* Ticket history */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              Your support tickets
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View the status of your previous requests.
            </p>
          </div>
          <span className="text-sm text-slate-500">
            {tickets.length} total tickets
          </span>
        </div>

        {tickets.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left">
              <thead className="bg-slate-50 text-xs font-medium uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4">Ticket</th>
                  <th className="px-5 py-4">Category</th>
                  <th className="px-5 py-4">Priority</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tickets.map((ticket) => (
                  <tr key={ticket.id} className="hover:bg-slate-50/70">
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-800">
                        {ticket.subject}
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        {ticket.id}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {ticket.category}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-600">
                      {ticket.priority}
                    </td>
                    <td className="px-5 py-4 text-sm text-slate-500">
                      {ticket.date}
                    </td>
                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          statusStyle[ticket.status] ||
                          "bg-slate-100 text-slate-600"
                        }`}
                      >
                        {ticket.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-12 text-center">
            <FileText className="mx-auto mb-3 text-slate-300" size={30} />
            <p className="text-sm font-medium text-slate-700">
              No support tickets yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Your submitted requests will appear here.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
