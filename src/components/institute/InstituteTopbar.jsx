import { useState } from "react";
import {
  Search,
  Bell,
  Menu,
  ChevronDown,
  Building2,
} from "lucide-react";

export default function InstituteTopbar() {
  const [search, setSearch] = useState("");

  return (
    <header className="flex h-[76px] shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 md:px-8">
      <div className="flex items-center gap-3">
        <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 md:hidden">
          <Menu size={21} />
        </button>

        <div className="hidden items-center gap-2 text-sm text-slate-500 sm:flex">
          <Building2 size={17} />
          <span>Institute Workspace</span>
          <span>/</span>
          <span className="font-medium text-slate-800">Administration</span>
        </div>

        <p className="text-sm font-semibold text-slate-800 sm:hidden">
          LearnSphere
        </p>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        {/* Search */}
        <div className="relative hidden lg:block">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search workspace..."
            className="w-64 rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:bg-white"
          />
        </div>

        {/* Notifications */}
        <button className="relative rounded-lg p-2 text-slate-500 transition hover:bg-slate-100">
          <Bell size={20} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-rose-500 ring-2 ring-white" />
        </button>

        {/* Profile */}
        <button className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-slate-50">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-sm font-semibold text-indigo-700">
            AS
          </div>
          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-slate-800">
              Admin Sharma
            </p>
            <p className="text-xs text-slate-400">Administrator</p>
          </div>
          <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
        </button>
      </div>
    </header>
  );
}