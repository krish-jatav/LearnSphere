
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  BookOpen,
  Eye,
  EyeOff,
  ArrowRight,
  AlertCircle,
} from "lucide-react";

import { useLoginMutation } from "../../features/auth/authApi";
import { setCredentials } from "../../features/auth/authSlice";

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const [loginUser, { isLoading }] = useLoginMutation();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const roleRoutes = {
    student: "/student/dashboard",
    instructor: "/instructor/dashboard",
    institute_admin: "/institute/dashboard",
    super_admin: "/superadmin/dashboard",
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await loginUser({
        email: email.trim().toLowerCase(),
        password,
      }).unwrap();

      // Save authenticated user and JWT in Redux
      dispatch(
        setCredentials({
          user: response.user,
          token: response.token,
        })
      );

      // Navigate according to user role
      const dashboard = roleRoutes[response.user.role];

      if (!dashboard) {
        setError("Dashboard not found for this account.");
        return;
      }

      navigate(dashboard, { replace: true });
    } catch (error) {
      setError(
        error?.data?.message || "Unable to login. Please try again."
      );
    }
  };

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">
      {/* Left: Login form */}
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

          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
              Welcome back
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Enter your details to access your learning workspace.
            </p>
          </div>

          <form onSubmit={handleLogin} className="mt-9 space-y-5">
            {/* Email */}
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

            {/* Password */}
            <div>
              <div className="mb-2 flex justify-between">
                <label className="text-sm font-medium text-slate-700">
                  Password
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm font-medium text-slate-600 hover:text-blue-600"
                >
                  Forgot password?
                </Link>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 pr-12 text-sm outline-none transition focus:border-slate-900"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {/* Error message */}
            {error && (
              <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
                <AlertCircle size={17} />
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Signing in..." : "Sign in"}
              {!isLoading && <ArrowRight size={17} />}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="font-semibold text-slate-900 hover:text-blue-600"
            >
              Create account
            </Link>
          </p>

          <p className="mt-16 text-center text-xs text-slate-400">
            © {new Date().getFullYear()} LearnSphere. All rights reserved.
          </p>
        </div>
      </section>

      {/* Right: Brand panel */}
      <section className="relative hidden overflow-hidden bg-slate-950 p-14 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -right-20 -top-20 h-[350px] w-[350px] rounded-full border border-white/10" />

        <div className="relative">
          <p className="text-sm font-medium tracking-wide text-slate-400">
            LEARNSPHERE
          </p>
        </div>

        <div className="relative max-w-lg">
          <p className="mb-5 text-sm font-medium uppercase tracking-[0.18em] text-blue-300">
            Your learning space
          </p>

          <h2 className="text-5xl font-semibold leading-tight tracking-tight">
            Make every step of learning count.
          </h2>

          <p className="mt-6 max-w-md text-base leading-8 text-slate-400">
            Organize your courses, practice your skills and understand your
            progress — all in one place
          </p>
        </div>

        <p className="relative text-sm text-slate-500">
          Learn. Practice. Improve. Grow
        </p>
      </section>
    </main>
  );
}
