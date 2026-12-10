
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  CreditCard,
  Building2,
  CheckCircle2,
  Clock3,
  AlertCircle,
  MoreHorizontal,
  Eye,
  X,
  CalendarDays,
  IndianRupee,
  Users,
  ArrowUpRight,
  Ban,
} from "lucide-react";

const initialPlans = [
  {
    id: "PLAN001",
    name: "Starter",
    price: 999,
    billing: "Monthly",
    studentLimit: 100,
    features: ["Course management", "Student dashboard", "Basic reports"],
    status: "Active",
  },
  {
    id: "PLAN002",
    name: "Professional",
    price: 2499,
    billing: "Monthly",
    studentLimit: 500,
    features: ["Everything in Starter", "Batch management", "Advanced reports"],
    status: "Active",
  },
  {
    id: "PLAN003",
    name: "Enterprise",
    price: 5999,
    billing: "Monthly",
    studentLimit: 2000,
    features: ["Everything in Professional", "Custom workspace", "Priority support"],
    status: "Active",
  },
];

const initialSubscriptions = [
  {
    id: "SUB001",
    institute: "TechBridge Academy",
    instituteId: "INS001",
    plan: "Enterprise",
    amount: 5999,
    billing: "Monthly",
    startDate: "12 Nov 2026",
    nextBilling: "12 Dec 2026",
    status: "Active",
  },
  {
    id: "SUB002",
    institute: "Bright Future Institute",
    instituteId: "INS002",
    plan: "Professional",
    amount: 2499,
    billing: "Monthly",
    startDate: "18 Nov 2026",
    nextBilling: "18 Dec 2026",
    status: "Active",
  },
  {
    id: "SUB003",
    institute: "CodeCraft Learning",
    instituteId: "INS003",
    plan: "Starter",
    amount: 999,
    billing: "Monthly",
    startDate: "25 Nov 2026",
    nextBilling: "25 Dec 2026",
    status: "Trial",
  },
  {
    id: "SUB004",
    institute: "NextGen Skills",
    instituteId: "INS004",
    plan: "Professional",
    amount: 2499,
    billing: "Yearly",
    startDate: "29 Nov 2026",
    nextBilling: "29 Nov 2027",
    status: "Active",
  },
  {
    id: "SUB005",
    institute: "Digital Learning Hub",
    instituteId: "INS005",
    plan: "Starter",
    amount: 999,
    billing: "Monthly",
    startDate: "03 Dec 2026",
    nextBilling: "03 Jan 2027",
    status: "Cancelled",
  },
];

const statusStyles = {
  Active: "bg-emerald-50 text-emerald-700",
  Trial: "bg-blue-50 text-blue-700",
  Cancelled: "bg-red-50 text-red-700",
  Expired: "bg-slate-100 text-slate-600",
};

const formatCurrency = (amount) =>
  `₹${Number(amount).toLocaleString("en-IN")}`;

export default function Subscriptions() {
  const [plans, setPlans] = useState(() => {
    const saved = localStorage.getItem("superAdminPlans");
    return saved ? JSON.parse(saved) : initialPlans;
  });

  const [subscriptions, setSubscriptions] = useState(() => {
    const saved = localStorage.getItem("superAdminSubscriptions");
    return saved ? JSON.parse(saved) : initialSubscriptions;
  });

  const [activeTab, setActiveTab] = useState("subscriptions");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [openMenu, setOpenMenu] = useState(null);

  useEffect(() => {
    localStorage.setItem("superAdminPlans", JSON.stringify(plans));
  }, [plans]);

  useEffect(() => {
    localStorage.setItem(
      "superAdminSubscriptions",
      JSON.stringify(subscriptions)
    );
  }, [subscriptions]);

  const stats = [
    {
      label: "Total Subscriptions",
      value: subscriptions.length,
      icon: CreditCard,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Active Subscriptions",
      value: subscriptions.filter((s) => s.status === "Active").length,
      icon: CheckCircle2,
      color: "text-emerald-600",
      bg: "bg-emerald-50",
    },
    {
      label: "Trial Accounts",
      value: subscriptions.filter((s) => s.status === "Trial").length,
      icon: Clock3,
      color: "text-blue-600",
      bg: "bg-blue-50",
    },
    {
      label: "Cancelled",
      value: subscriptions.filter((s) => s.status === "Cancelled").length,
      icon: AlertCircle,
      color: "text-red-600",
      bg: "bg-red-50",
    },
  ];

  const filteredSubscriptions = useMemo(() => {
    return subscriptions.filter((subscription) => {
      const value = search.toLowerCase();

      const matchesSearch =
        subscription.institute.toLowerCase().includes(value) ||
        subscription.id.toLowerCase().includes(value) ||
        subscription.instituteId.toLowerCase().includes(value);

      const matchesStatus =
        statusFilter === "All" || subscription.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [subscriptions, search, statusFilter]);

  const updateSubscription = (id, changes) => {
    setSubscriptions((previous) =>
      previous.map((subscription) =>
        subscription.id === id
          ? { ...subscription, ...changes }
          : subscription
      )
    );
    setOpenMenu(null);
  };

  const changePlan = (id, planName) => {
    const selectedPlan = plans.find((plan) => plan.name === planName);
    if (!selectedPlan) return;

    updateSubscription(id, {
      plan: selectedPlan.name,
      amount: selectedPlan.price,
    });
  };

  const activeRevenue = subscriptions
    .filter((s) => s.status === "Active")
    .reduce((total, s) => {
      const monthlyAmount =
        s.billing === "Yearly" ? s.amount / 12 : s.amount;

      return total + monthlyAmount;
    }, 0);

  return (
    <div className="space-y-7">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">
            Billing & Analytics / Subscriptions
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Subscription Management
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage platform plans and institute subscriptions.
          </p>
        </div>

        <span className="w-fit rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500">
          Demo data
        </span>
      </div>

      {/* Stats */}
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

      {/* Revenue summary */}
      <div className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">
            Estimated Monthly Recurring Revenue
          </p>
          <p className="mt-2 text-2xl font-semibold text-slate-900">
            {formatCurrency(activeRevenue)}
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Active subscriptions only. Yearly amounts are divided by 12.
            This is illustrative, not collected revenue.
          </p>
        </div>

        <div className="flex items-center gap-2 text-sm text-emerald-700">
          <ArrowUpRight size={17} />
          Based on current demo plans
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 border-b border-slate-200">
        <button
          onClick={() => setActiveTab("subscriptions")}
          className={`border-b-2 px-1 pb-3 text-sm font-medium ${
            activeTab === "subscriptions"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Institute Subscriptions
        </button>

        <button
          onClick={() => setActiveTab("plans")}
          className={`border-b-2 px-1 pb-3 text-sm font-medium ${
            activeTab === "plans"
              ? "border-blue-600 text-blue-600"
              : "border-transparent text-slate-500 hover:text-slate-800"
          }`}
        >
          Subscription Plans
        </button>
      </div>

      {/* Subscription table */}
      {activeTab === "subscriptions" && (
        <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
          <div className="flex flex-col gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-semibold text-slate-900">
                Institute Subscriptions
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Review and manage institute billing plans.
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
                  placeholder="Search institute..."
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
                <option value="Trial">Trial</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Expired">Expired</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-medium">Institute</th>
                  <th className="px-5 py-4 font-medium">Plan</th>
                  <th className="px-5 py-4 font-medium">Amount</th>
                  <th className="px-5 py-4 font-medium">Billing Cycle</th>
                  <th className="px-5 py-4 font-medium">Next Billing</th>
                  <th className="px-5 py-4 font-medium">Status</th>
                  <th className="px-5 py-4 text-right font-medium">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {filteredSubscriptions.map((subscription) => (
                  <tr
                    key={subscription.id}
                    className="hover:bg-slate-50/70"
                  >
                    <td className="px-5 py-4">
                      <p className="text-sm font-medium text-slate-800">
                        {subscription.institute}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {subscription.instituteId} · {subscription.id}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                        {subscription.plan}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-sm font-medium text-slate-700">
                      {formatCurrency(subscription.amount)}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {subscription.billing}
                    </td>

                    <td className="px-5 py-4 text-sm text-slate-600">
                      {subscription.nextBilling}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          statusStyles[subscription.status]
                        }`}
                      >
                        {subscription.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="relative inline-block">
                        <button
                          onClick={() =>
                            setOpenMenu(
                              openMenu === subscription.id
                                ? null
                                : subscription.id
                            )
                          }
                          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                        >
                          <MoreHorizontal size={19} />
                        </button>

                        {openMenu === subscription.id && (
                          <div className="absolute right-0 z-20 mt-1 w-52 rounded-lg border border-slate-200 bg-white p-1 text-left shadow-lg">
                            <button
                              onClick={() => {
                                setSelectedSubscription(subscription);
                                setOpenMenu(null);
                              }}
                              className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
                            >
                              <Eye size={15} /> View details
                            </button>

                            <div className="px-3 pb-1 pt-2 text-xs font-medium text-slate-400">
                              Change plan
                            </div>

                            {plans.map((plan) => (
                              <button
                                key={plan.id}
                                disabled={plan.name === subscription.plan}
                                onClick={() =>
                                  changePlan(subscription.id, plan.name)
                                }
                                className="flex w-full items-center justify-between rounded-md px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                {plan.name}
                                <span className="text-xs text-slate-400">
                                  {formatCurrency(plan.price)}
                                </span>
                              </button>
                            ))}

                            {subscription.status !== "Cancelled" && (
                              <button
                                onClick={() =>
                                  updateSubscription(subscription.id, {
                                    status: "Cancelled",
                                  })
                                }
                                className="mt-1 flex w-full items-center gap-2 rounded-md border-t border-slate-100 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                              >
                                <Ban size={15} /> Cancel subscription
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}

                {filteredSubscriptions.length === 0 && (
                  <tr>
                    <td colSpan="7" className="px-5 py-12 text-center">
                      <CreditCard
                        size={28}
                        className="mx-auto text-slate-300"
                      />
                      <p className="mt-3 text-sm font-medium text-slate-700">
                        No subscriptions found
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
            Showing {filteredSubscriptions.length} of {subscriptions.length} subscriptions
          </div>
        </div>
      )}

      {/* Plans */}
      {activeTab === "plans" && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-slate-900">
                    {plan.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {plan.billing} subscription
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  {plan.status}
                </span>
              </div>

              <div className="mt-6 flex items-baseline gap-1">
                <span className="text-3xl font-semibold text-slate-900">
                  {formatCurrency(plan.price)}
                </span>
                <span className="text-sm text-slate-500">
                  / month
                </span>
              </div>

              <div className="mt-5 flex items-center gap-2 border-y border-slate-100 py-4 text-sm text-slate-600">
                <Users size={17} className="text-slate-400" />
                Up to {plan.studentLimit.toLocaleString("en-IN")} students
              </div>

              <div className="mt-5 space-y-3">
                {plan.features.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-2 text-sm text-slate-600"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-emerald-600"
                    />
                    {feature}
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4 text-xs text-slate-400">
                Plan ID: {plan.id}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Subscription details modal */}
      {selectedSubscription && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Subscription Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedSubscription.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedSubscription(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-4 p-5">
              {[
                ["Institute", selectedSubscription.institute],
                ["Institute ID", selectedSubscription.instituteId],
                ["Plan", selectedSubscription.plan],
                ["Amount", formatCurrency(selectedSubscription.amount)],
                ["Billing cycle", selectedSubscription.billing],
                ["Start date", selectedSubscription.startDate],
                ["Next billing date", selectedSubscription.nextBilling],
                ["Status", selectedSubscription.status],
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
                onClick={() => setSelectedSubscription(null)}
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
