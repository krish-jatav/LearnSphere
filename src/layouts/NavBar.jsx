
import { Link } from "react-router-dom";
import { Menu } from "lucide-react";

export default function Navbar() {
  return (
    <header className="w-full border-b border-slate-200 bg-white">
      <nav className="mx-auto flex h-20 max-w-8xl items-center justify-between px-6 lg:px-8">

        {/* Logo */}
        <Link to="/" className="text-2xl font-semibold tracking-tight text-slate-900">
          Learn<span className="text-blue-600">Sphere</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          <Link to="/" className="text-sm text-slate-600 hover:text-slate-900">
            Home
          </Link>
          <Link to="/courses" className="text-sm text-slate-600 hover:text-slate-900">
            Explore Courses
          </Link>
          <Link to="/for-teams" className="text-sm text-slate-600 hover:text-slate-900">
            For Teams
          </Link>
          <Link to="/about" className="text-sm text-slate-600 hover:text-slate-900">
            About
          </Link>
        </div>

        {/* Actions */}
        <div className="hidden items-center gap-5 md:flex">
          <Link to="/login" className="text-sm font-medium text-slate-700">
            Log in
          </Link>
          <Link
            to="/register"
            className="rounded-md bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-700"
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Icon */}
        <button className="text-slate-800 md:hidden" aria-label="Open menu">
          <Menu size={23} />
        </button>

      </nav>
    </header>
  );
}
