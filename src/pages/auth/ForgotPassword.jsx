
import { Link } from "react-router-dom";
import { useState } from "react";
import {
  BookOpen,
  ArrowLeft,
  ArrowRight,
  Mail,
  CheckCircle2,
} from "lucide-react";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Left section */}
      <section className="flex items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          <Link to="/" className="mb-16 inline-flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
              <BookOpen size={19} />
            </div>
            <span className="text-xl font-semibold tracking-tight text-slate-900">
              LearnSphere
            </span>
          </Link>

          {!submitted ? (
            <>
              <Link
                to="/login"
                className="mb-8 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-slate-900"
              >
                <ArrowLeft size={16} />
                Back to sign in
              </Link>

              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                <Mail size={22} />
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                Forgot your password?
              </h1>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                No worries. Enter your registered email address and we'll
                help you reset your password.
              </p>

              <form onSubmit={handleSubmit} className="mt-9 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Email address
                  </label>

                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
                >
                  Send reset link
                  <ArrowRight size={17} />
                </button>
              </form>
            </>
          ) : (
            <div>
              <div className="mb-7 flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <CheckCircle2 size={24} />
              </div>

              <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
                Check your email
              </h1>

              <p className="mt-3 text-sm leading-7 text-slate-500">
                If an account exists for <strong>{email}</strong>, you'll
                receive instructions to reset your password.
              </p>

              <Link
                to="/login"
                className="mt-8 flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white hover:bg-slate-700"
              >
                Back to sign in
                <ArrowRight size={17} />
              </Link>
            </div>
          )}

          <p className="mt-16 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} LearnSphere. All rights reserved.
          </p>
        </div>
      </section>

      {/* Right brand panel */}
      <section className="relative hidden overflow-hidden bg-slate-950 p-14 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/10" />

        <p className="relative text-sm font-medium tracking-wide text-slate-400">
          LEARNSPHERE
        </p>

        <div className="relative max-w-lg">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.18em] text-blue-300">
            Account recovery
          </p>

          <h2 className="text-5xl font-semibold leading-tight tracking-tight">
            Your learning journey is always within reach.
          </h2>

          <p className="mt-6 text-base leading-8 text-slate-400">
            Secure access to your courses, learning activities and personal
            progress.
          </p>
        </div>

        <p className="relative text-sm text-slate-500">
          Learn. Practice. Improve. Grow.
        </p>
      </section>
    </main>
  );
}
