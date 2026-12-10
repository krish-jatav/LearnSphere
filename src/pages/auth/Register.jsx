
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  BookOpen,
  UserRound,
  Building2,
  Eye,
  EyeOff,
  ArrowRight,
  Check,
} from "lucide-react";

export default function Register() {
  const [searchParams] = useSearchParams();

  const initialType =
    searchParams.get("type") === "institute" ? "institute" : "individual";

  const [accountType, setAccountType] = useState(initialType);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    instituteName: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      ...formData,
      accountType,
    });

    alert("Registration UI is ready. Backend integration is pending.");
  };

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Registration form */}
      <section className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-12 inline-flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
              <BookOpen size={19} />
            </div>
            <span className="text-xl font-semibold tracking-tight text-slate-900">
              LearnSphere
            </span>
          </Link>

          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Create your account
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Get started with a learning space that works for you.
            </p>
          </div>

          {/* Account type */}
          <div className="mt-8">
            <label className="mb-3 block text-sm font-medium text-slate-700">
              Choose account type
            </label>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setAccountType("individual")}
                className={`rounded-xl border p-4 text-left transition ${
                  accountType === "individual"
                    ? "border-slate-900 bg-slate-50"
                    : "border-slate-200 hover:border-slate-400"
                }`}
              >
                <UserRound size={21} className="mb-3 text-slate-700" />
                <p className="text-sm font-semibold text-slate-900">
                  Individual
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Learn independently
                </p>
              </button>

              <button
                type="button"
                onClick={() => setAccountType("institute")}
                className={`rounded-xl border p-4 text-left transition ${
                  accountType === "institute"
                    ? "border-slate-900 bg-slate-50"
                    : "border-slate-200 hover:border-slate-400"
                }`}
              >
                <Building2 size={21} className="mb-3 text-slate-700" />
                <p className="text-sm font-semibold text-slate-900">
                  Institute
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Manage your institute
                </p>
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-7 space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                {accountType === "institute" ? "Admin full name" : "Full name"}
              </label>
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                required
                placeholder="Enter your name"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </div>

            {accountType === "institute" && (
              <div>
                <label className="mb-2 block text-sm font-medium text-slate-700">
                  Institute name
                </label>
                <input
                  type="text"
                  name="instituteName"
                  value={formData.instituteName}
                  onChange={handleChange}
                  required
                  placeholder="Enter institute name"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-900"
                />
              </div>
            )}

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Email address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-900"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-slate-700">
                Password
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  minLength={8}
                  placeholder="Create a password (min. 8 characters)"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 pr-12 text-sm outline-none focus:border-slate-900"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Create account
              <ArrowRight size={17} />
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-slate-900 hover:text-blue-600"
            >
              Sign in
            </Link>
          </p>
        </div>
      </section>

      {/* Brand panel */}
      <section className="relative hidden overflow-hidden bg-slate-950 p-14 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/10" />

        <p className="relative text-sm font-medium tracking-wide text-slate-400">
          LEARNSPHERE
        </p>

        <div className="relative max-w-lg">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.18em] text-blue-300">
            Start your journey
          </p>

          <h2 className="text-5xl font-semibold leading-tight tracking-tight">
            One space.
            <br />
            More ways to grow.
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400">
            Build your learning routine or bring your institute's learning
            activities together with LearnSphere.
          </p>

          <div className="mt-9 space-y-4">
            {[
              "Organized courses and lessons",
              "Learning activities and assessments",
              "Progress tracking and reports",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                <Check size={17} className="text-blue-300" />
                {item}
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-sm text-slate-500">
          Learn. Practice. Improve. Grow.
        </p>
      </section>
    </main>
  );
}
