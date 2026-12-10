
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen } from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "Features", path: "/features" },
    { label: "For Learners", path: "/learners" },
    { label: "For Institutes", path: "/institutes" },
  ],
  Company: [
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
  ],
  Account: [
    { label: "Sign In", path: "/login" },
    { label: "Get Started", path: "/register" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-6 pt-16 ">
      <div className="mx-auto max-w-8xl">
        <div className="grid grid-cols-1 gap-12 pb-14 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
                <BookOpen size={19} />
              </div>

              <span className="text-xl font-semibold tracking-tight text-slate-900">
                LearnSphere
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-500">
              A smarter way to organize courses, manage learning activities
              and measure progress — for individuals and institutes.
            </p>

            <p className="mt-5 text-sm font-medium text-slate-700">
              Learn. Practice. Improve. Grow.
            </p>
          </div>

          {/* Navigation */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h3 className="mb-5 text-sm font-semibold text-slate-900">
                {heading}
              </h3>

              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-slate-500 transition hover:text-blue-600"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-4 border-t border-slate-200 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-slate-400">
            © {new Date().getFullYear()} LearnSphere. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-6">
            <Link
              to="/privacy"
              className="text-xs text-slate-500 hover:text-slate-900"
            >
              Privacy Policy
            </Link>

            <Link
              to="/terms"
              className="text-xs text-slate-500 hover:text-slate-900"
            >
              Terms of Service
            </Link>

            <Link
              to="/contact"
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-900"
            >
              Contact Us
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
