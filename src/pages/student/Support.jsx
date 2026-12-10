
import { useState } from "react";
import {
  Search,
  MessageCircle,
  HelpCircle,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Clock3,
  CheckCircle2,
  Plus,
  ArrowUpRight,
  LifeBuoy,
} from "lucide-react";

const faqs = [
  {
    question: "How do I access my enrolled courses?",
    answer:
      "Open My Courses from the sidebar. Select any enrolled course to view its modules, lessons and learning materials.",
    category: "Courses",
  },
  {
    question: "How can I track my learning progress?",
    answer:
      "Visit My Progress to view completed lessons, study hours, course progress and your learning activity.",
    category: "Learning",
  },
  {
    question: "Where can I find my assignments?",
    answer:
      "Open Assessments from the sidebar. You can view upcoming assignments, submission status and graded assessments.",
    category: "Assessments",
  },
  {
    question: "Can I save lessons for later?",
    answer:
      "Yes. Use the bookmark option on supported lessons or resources to add them to your Saved Items.",
    category: "Courses",
  },
  {
    question: "How do I update my account information?",
    answer:
      "Open Settings and select Profile. You can update your personal information and learning preferences.",
    category: "Account",
  },
];

const initialTickets = [
  {
    id: "LS-1001",
    subject: "Unable to access course material",
    date: "Dec 07, 2026",
    status: "Open",
    priority: "Medium",
  },
  {
    id: "LS-1002",
    subject: "Learning progress not updating",
    date: "Dec 05, 2026",
    status: "Resolved",
    priority: "Low",
  },
];

export default function Support() {
  const [search, setSearch] = useState("");
  const [openFaq, setOpenFaq] = useState(0);
  const [tickets] = useState(initialTickets);
  const [showForm, setShowForm] = useState(false);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const filteredFaqs = faqs.filter((faq) =>
    `${faq.question} ${faq.answer} ${faq.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const submitTicket = (e) => {
    e.preventDefault();

    if (!subject.trim() || !message.trim()) return;

    alert("Support request submitted in demo mode.");
    setSubject("");
    setMessage("");
    setShowForm(false);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="text-sm font-medium text-slate-500">
          Workspace / Help & Support
        </p>
        <h1 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
          Help & Support
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Find answers and get help with your learning experience.
        </p>
      </div>

      {/* Support banner */}
      <section className="rounded-xl bg-slate-900 p-6 text-white md:p-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 text-slate-300">
              <LifeBuoy size={18} />
              <span className="text-sm">LearnSphere Support Center</span>
            </div>
            <h2 className="mt-4 text-2xl font-semibold">
              How can we help you?
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-6 text-slate-300">
              Search for answers or contact our support team if you need
              additional assistance.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex shrink-0 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-medium text-slate-900 transition hover:bg-slate-100"
          >
            <MessageCircle size={17} />
            Contact support
          </button>
        </div>
      </section>

      {/* Quick help cards */}
      <div className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Getting started",
            description: "Learn how to use LearnSphere.",
            icon: BookOpen,
          },
          {
            title: "Common questions",
            description: "Find answers to common queries.",
            icon: HelpCircle,
          },
          {
            title: "Support requests",
            description: "Track your existing requests.",
            icon: MessageCircle,
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <Icon size={21} className="text-slate-500" />
              <h3 className="mt-4 font-medium text-slate-900">
                {item.title}
              </h3>
              <p className="mt-1 text-sm text-slate-500">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      {/* FAQ section */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 md:p-6">
        <div>
          <h2 className="font-semibold text-slate-900">
            Frequently asked questions
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Quick answers to common questions.
          </p>
        </div>

        <div className="relative mt-5">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setOpenFaq(-1);
            }}
            placeholder="Search questions..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-slate-400"
          />
        </div>

        <div className="mt-5 divide-y divide-slate-100">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq, index) => (
              <div key={faq.question} className="py-4">
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  className="flex w-full items-center justify-between gap-4 text-left"
                >
                  <div>
                    <span className="text-xs text-slate-400">
                      {faq.category}
                    </span>
                    <h3 className="mt-1 text-sm font-medium text-slate-800">
                      {faq.question}
                    </h3>
                  </div>

                  {openFaq === index ? (
                    <ChevronUp size={18} className="shrink-0 text-slate-500" />
                  ) : (
                    <ChevronDown size={18} className="shrink-0 text-slate-500" />
                  )}
                </button>

                {openFaq === index && (
                  <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-500">
                    {faq.answer}
                  </p>
                )}
              </div>
            ))
          ) : (
            <p className="py-8 text-center text-sm text-slate-500">
              No matching questions found.
            </p>
          )}
        </div>
      </section>

      {/* Support tickets */}
      <section className="rounded-xl border border-slate-200 bg-white p-5 md:p-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              Your support requests
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              View the status of your previous requests.
            </p>
          </div>

          <button
            onClick={() => setShowForm(true)}
            className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Plus size={16} />
            New request
          </button>
        </div>

        <div className="mt-5 divide-y divide-slate-100">
          {tickets.map((ticket) => (
            <div
              key={ticket.id}
              className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="text-xs text-slate-400">{ticket.id}</p>
                <h3 className="mt-1 text-sm font-medium text-slate-800">
                  {ticket.subject}
                </h3>
                <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                  <Clock3 size={13} />
                  {ticket.date} · {ticket.priority} priority
                </p>
              </div>

              <span
                className={`flex w-fit items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${
                  ticket.status === "Resolved"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {ticket.status === "Resolved" ? (
                  <CheckCircle2 size={13} />
                ) : (
                  <Clock3 size={13} />
                )}
                {ticket.status}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* New support request form */}
      {showForm && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 md:p-6">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-slate-900">
                Create support request
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Describe the issue you are facing.
              </p>
            </div>

            <button
              onClick={() => setShowForm(false)}
              className="text-sm text-slate-500 hover:text-slate-900"
            >
              Cancel
            </button>
          </div>

          <form onSubmit={submitTicket} className="mt-5 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Subject
              </label>
              <input
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="What do you need help with?"
                className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-400"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Description
              </label>
              <textarea
                required
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Explain your issue..."
                className="w-full resize-none rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-slate-400"
              />
            </div>

            <button
              type="submit"
              className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-slate-700"
            >
              Submit request
            </button>
          </form>
        </div>
      )}

      <p className="text-xs text-slate-400">
        Demo support data. Ticket submission and tracking will be connected
        to the backend support module later.
      </p>
    </div>
  );
}
