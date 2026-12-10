
import { useMemo, useState } from "react";
import {
  Search,
  Download,
  Eye,
  CreditCard,
  CheckCircle2,
  Clock3,
  XCircle,
  IndianRupee,
  RotateCcw,
  X,
  Filter,
  Building2,
  CalendarDays,
  Receipt,
} from "lucide-react";

const initialPayments = [
  {
    id: "PAY-2026-001",
    institute: "Bright Future Academy",
    instituteId: "INS001",
    invoiceId: "INV-2026-001",
    date: "10 Dec 2026",
    method: "UPI",
    amount: 2499,
    status: "Success",
    gateway: "Razorpay",
    gatewayRef: "pay_RZP784512",
    plan: "Professional",
    email: "admin@brightfuture.com",
  },
  {
    id: "PAY-2026-002",
    institute: "Tech Skills Institute",
    instituteId: "INS002",
    invoiceId: "INV-2026-002",
    date: "09 Dec 2026",
    method: "Card",
    amount: 5999,
    status: "Success",
    gateway: "Razorpay",
    gatewayRef: "pay_RZP784513",
    plan: "Enterprise",
    email: "contact@techskills.com",
  },
  {
    id: "PAY-2026-003",
    institute: "NextGen Learning",
    instituteId: "INS003",
    invoiceId: "INV-2026-003",
    date: "09 Dec 2026",
    method: "Net Banking",
    amount: 999,
    status: "Pending",
    gateway: "Razorpay",
    gatewayRef: "pay_RZP784514",
    plan: "Starter",
    email: "hello@nextgen.com",
  },
  {
    id: "PAY-2026-004",
    institute: "CodeCraft Academy",
    instituteId: "INS004",
    invoiceId: "INV-2026-004",
    date: "08 Dec 2026",
    method: "UPI",
    amount: 2499,
    status: "Failed",
    gateway: "Razorpay",
    gatewayRef: "pay_RZP784515",
    plan: "Professional",
    email: "admin@codecraft.com",
  },
  {
    id: "PAY-2026-005",
    institute: "Future Edge Institute",
    instituteId: "INS005",
    invoiceId: "INV-2026-005",
    date: "07 Dec 2026",
    method: "Card",
    amount: 5999,
    status: "Refunded",
    gateway: "Razorpay",
    gatewayRef: "pay_RZP784516",
    plan: "Enterprise",
    email: "team@futureedge.com",
  },
  {
    id: "PAY-2026-006",
    institute: "Bright Future Academy",
    instituteId: "INS001",
    invoiceId: "INV-2026-006",
    date: "05 Dec 2026",
    method: "UPI",
    amount: 2499,
    status: "Success",
    gateway: "Razorpay",
    gatewayRef: "pay_RZP784517",
    plan: "Professional",
    email: "admin@brightfuture.com",
  },
  {
    id: "PAY-2026-007",
    institute: "Tech Skills Institute",
    instituteId: "INS002",
    invoiceId: "INV-2026-007",
    date: "03 Dec 2026",
    method: "Net Banking",
    amount: 5999,
    status: "Pending",
    gateway: "Razorpay",
    gatewayRef: "pay_RZP784518",
    plan: "Enterprise",
    email: "contact@techskills.com",
  },
];

const readPayments = () => {
  try {
    const saved = localStorage.getItem("superAdminPayments");
    return saved ? JSON.parse(saved) : initialPayments;
  } catch {
    return initialPayments;
  }
};

const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);

function StatusBadge({ status }) {
  const styles = {
    Success: "bg-emerald-50 text-emerald-700",
    Pending: "bg-amber-50 text-amber-700",
    Failed: "bg-rose-50 text-rose-700",
    Refunded: "bg-slate-100 text-slate-600",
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

function StatCard({ title, value, description, icon: Icon, iconStyle }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            {value}
          </h3>
          <p className="mt-2 text-xs text-slate-500">{description}</p>
        </div>
        <div className={`rounded-lg p-2.5 ${iconStyle}`}>
          <Icon size={19} />
        </div>
      </div>
    </div>
  );
}

export default function Payments() {
  const [payments, setPayments] = useState(readPayments);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [methodFilter, setMethodFilter] = useState("All");
  const [selectedPayment, setSelectedPayment] = useState(null);

  const savePayments = (updated) => {
    setPayments(updated);
    localStorage.setItem("superAdminPayments", JSON.stringify(updated));
  };

  const stats = useMemo(() => {
    const successful = payments.filter((p) => p.status === "Success");
    const pending = payments.filter((p) => p.status === "Pending");
    const failed = payments.filter((p) => p.status === "Failed");
    const refunded = payments.filter((p) => p.status === "Refunded");

    return {
      total: payments.length,
      successful: successful.length,
      pending: pending.length,
      failed: failed.length,
      refunded: refunded.length,
      collected: successful.reduce((sum, p) => sum + Number(p.amount), 0),
    };
  }, [payments]);

  const filteredPayments = useMemo(() => {
    const term = search.toLowerCase().trim();

    return payments.filter((payment) => {
      const matchesSearch =
        payment.id.toLowerCase().includes(term) ||
        payment.institute.toLowerCase().includes(term) ||
        payment.invoiceId.toLowerCase().includes(term);

      const matchesStatus =
        statusFilter === "All" || payment.status === statusFilter;

      const matchesMethod =
        methodFilter === "All" || payment.method === methodFilter;

      return matchesSearch && matchesStatus && matchesMethod;
    });
  }, [payments, search, statusFilter, methodFilter]);

  const exportCSV = () => {
    const headers = [
      "Transaction ID",
      "Institute",
      "Institute ID",
      "Invoice ID",
      "Date",
      "Payment Method",
      "Amount",
      "Status",
      "Gateway",
      "Gateway Reference",
    ];

    const rows = filteredPayments.map((p) => [
      p.id,
      p.institute,
      p.instituteId,
      p.invoiceId,
      p.date,
      p.method,
      p.amount,
      p.status,
      p.gateway,
      p.gatewayRef,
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
    link.download = "learnsphere-payments.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">
            Platform / Billing / Payments
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900">
            Payments
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Monitor institute transactions and payment activity.
          </p>
        </div>

        <button
          onClick={exportCSV}
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          <Download size={16} />
          Export CSV
        </button>
      </div>

      {/* Demo Notice */}
      <div className="flex items-start gap-3 rounded-lg border border-blue-100 bg-blue-50 p-4">
        <Receipt className="mt-0.5 text-blue-600" size={18} />
        <div>
          <p className="text-sm font-medium text-blue-900">
            Demo payment records
          </p>
          <p className="mt-1 text-xs text-blue-700">
            These transactions are sample data. Live gateway verification,
            settlement reconciliation, and refunds will be integrated later.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Transactions"
          value={stats.total}
          description="All recorded transactions"
          icon={CreditCard}
          iconStyle="bg-blue-50 text-blue-600"
        />
        <StatCard
          title="Successful Payments"
          value={stats.successful}
          description="Successfully completed"
          icon={CheckCircle2}
          iconStyle="bg-emerald-50 text-emerald-600"
        />
        <StatCard
          title="Pending Payments"
          value={stats.pending}
          description="Awaiting confirmation"
          icon={Clock3}
          iconStyle="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Failed Payments"
          value={stats.failed}
          description="Unsuccessful transactions"
          icon={XCircle}
          iconStyle="bg-rose-50 text-rose-600"
        />
        <StatCard
          title="Refunded Transactions"
          value={stats.refunded}
          description="Marked as refunded"
          icon={RotateCcw}
          iconStyle="bg-slate-100 text-slate-600"
        />
        <StatCard
          title="Total Collected"
          value={formatCurrency(stats.collected)}
          description="Successful payments only"
          icon={IndianRupee}
          iconStyle="bg-violet-50 text-violet-600"
        />
      </div>

      {/* Transactions Table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">
              Transaction History
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              {filteredPayments.length} transactions found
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
                placeholder="Search transaction, institute..."
                className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-500 sm:w-64"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All statuses</option>
              <option value="Success">Success</option>
              <option value="Pending">Pending</option>
              <option value="Failed">Failed</option>
              <option value="Refunded">Refunded</option>
            </select>

            <select
              value={methodFilter}
              onChange={(e) => setMethodFilter(e.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="All">All methods</option>
              <option value="UPI">UPI</option>
              <option value="Card">Card</option>
              <option value="Net Banking">Net Banking</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">
            <thead className="bg-slate-50">
              <tr className="text-xs font-medium uppercase tracking-wide text-slate-500">
                <th className="px-5 py-3">Transaction</th>
                <th className="px-5 py-3">Institute</th>
                <th className="px-5 py-3">Invoice ID</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Method</th>
                <th className="px-5 py-3">Amount</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {filteredPayments.map((payment) => (
                <tr key={payment.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-900">
                      {payment.id}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {payment.instituteId}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-medium text-slate-800">
                      {payment.institute}
                    </p>
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {payment.invoiceId}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {payment.date}
                  </td>

                  <td className="px-5 py-4 text-sm text-slate-600">
                    {payment.method}
                  </td>

                  <td className="px-5 py-4 text-sm font-semibold text-slate-900">
                    {formatCurrency(payment.amount)}
                  </td>

                  <td className="px-5 py-4">
                    <StatusBadge status={payment.status} />
                  </td>

                  <td className="px-5 py-4 text-right">
                    <button
                      onClick={() => setSelectedPayment(payment)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-100"
                    >
                      <Eye size={14} />
                      View
                    </button>
                  </td>
                </tr>
              ))}

              {filteredPayments.length === 0 && (
                <tr>
                  <td
                    colSpan="8"
                    className="px-5 py-12 text-center text-sm text-slate-500"
                  >
                    No transactions found. Try changing your search or filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Transaction Details Modal */}
      {selectedPayment && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4"
          onClick={() => setSelectedPayment(null)}
        >
          <div
            className="w-full max-w-xl rounded-xl bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 p-5">
              <div>
                <h2 className="font-semibold text-slate-900">
                  Transaction Details
                </h2>
                <p className="mt-1 text-xs text-slate-500">
                  {selectedPayment.id}
                </p>
              </div>

              <button
                onClick={() => setSelectedPayment(null)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5">
              <div className="rounded-lg bg-slate-50 p-4">
                <p className="text-xs text-slate-500">Transaction amount</p>
                <p className="mt-1 text-2xl font-semibold text-slate-900">
                  {formatCurrency(selectedPayment.amount)}
                </p>
                <div className="mt-3">
                  <StatusBadge status={selectedPayment.status} />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <DetailItem
                  label="Institute"
                  value={selectedPayment.institute}
                  icon={Building2}
                />
                <DetailItem
                  label="Institute ID"
                  value={selectedPayment.instituteId}
                />
                <DetailItem
                  label="Invoice ID"
                  value={selectedPayment.invoiceId}
                  icon={Receipt}
                />
                <DetailItem
                  label="Payment Date"
                  value={selectedPayment.date}
                  icon={CalendarDays}
                />
                <DetailItem
                  label="Payment Method"
                  value={selectedPayment.method}
                  icon={CreditCard}
                />
                <DetailItem
                  label="Subscription Plan"
                  value={selectedPayment.plan}
                />
                <DetailItem
                  label="Payment Gateway"
                  value={selectedPayment.gateway}
                />
                <DetailItem
                  label="Gateway Reference"
                  value={selectedPayment.gatewayRef}
                />
              </div>

              <div className="border-t border-slate-100 pt-4">
                <p className="text-xs text-slate-500">Billing contact</p>
                <p className="mt-1 text-sm font-medium text-slate-800">
                  {selectedPayment.email}
                </p>
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-200 p-4">
              <button
                onClick={() => setSelectedPayment(null)}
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
