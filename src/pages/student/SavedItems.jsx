
import { useMemo, useState } from "react";
import {
  Bookmark,
  BookOpen,
  FileText,
  Video,
  Link as LinkIcon,
  Search,
  ArrowUpRight,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";

const initialItems = [
  {
    id: 1,
    title: "React Hooks Explained",
    description: "Understanding useState, useEffect and custom hooks.",
    course: "Full Stack Web Development",
    type: "Lesson",
    icon: Video,
    savedDate: "Dec 08, 2026",
    link: "/student/courses/1",
  },
  {
    id: 2,
    title: "REST API Documentation",
    description: "Reference material for designing RESTful APIs.",
    course: "Full Stack Web Development",
    type: "Document",
    icon: FileText,
    savedDate: "Dec 06, 2026",
    link: "/student/courses/1",
  },
  {
    id: 3,
    title: "Data Cleaning Techniques",
    description: "Common techniques for preparing datasets.",
    course: "Data Analytics Fundamentals",
    type: "Lesson",
    icon: BookOpen,
    savedDate: "Dec 04, 2026",
    link: "/student/courses/2",
  },
  {
    id: 4,
    title: "Design System Fundamentals",
    description: "A guide to typography, colors and reusable components.",
    course: "UI/UX Design Essentials",
    type: "Resource",
    icon: LinkIcon,
    savedDate: "Dec 02, 2026",
    link: "/student/courses/3",
  },
];

const filters = ["All", "Lesson", "Document", "Resource"];

export default function SavedItems() {
  const [items, setItems] = useState(initialItems);
  const [activeFilter, setActiveFilter] = useState("All");
  const [search, setSearch] = useState("");

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesType =
        activeFilter === "All" || item.type === activeFilter;

      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.course.toLowerCase().includes(search.toLowerCase());

      return matchesType && matchesSearch;
    });
  }, [items, activeFilter, search]);

  const removeItem = (id) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <p className="text-sm font-medium text-slate-500">
          Learning / Saved Items
        </p>

        <div className="mt-2 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
              Saved Items
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Keep useful lessons and resources organized in one place.
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Bookmark size={17} />
            {items.length} saved items
          </div>
        </div>
      </div>

      {/* Search and filters */}
      <section className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="relative max-w-md">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search saved items..."
            className="w-full rounded-lg border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-slate-400"
          />
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-lg px-4 py-2 text-sm font-medium transition ${
                activeFilter === filter
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </section>

      {/* Saved items list */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-semibold text-slate-900">
            Your bookmarks
          </h2>
          <span className="text-xs text-slate-400">
            {filteredItems.length} results
          </span>
        </div>

        {filteredItems.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {filteredItems.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-white p-5 transition hover:border-slate-300"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-slate-100 text-slate-600">
                      <Icon size={20} />
                    </div>

                    <button
                      onClick={() => removeItem(item.id)}
                      title="Remove bookmark"
                      aria-label={`Remove ${item.title} from saved items`}
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900">
                        {item.title}
                      </h3>
                      <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">
                        {item.type}
                      </span>
                    </div>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                      {item.description}
                    </p>

                    <p className="mt-3 text-xs text-slate-400">
                      {item.course}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-xs text-slate-400">
                      Saved {item.savedDate}
                    </span>

                    <Link
                      to={item.link}
                      className="flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-slate-950"
                    >
                      Open <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center">
            <Bookmark size={30} className="mx-auto text-slate-300" />
            <h3 className="mt-3 font-medium text-slate-800">
              No saved items found
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Try another filter or search for something else.
            </p>
          </div>
        )}
      </section>

      <p className="text-xs text-slate-400">
        Sample bookmark data. Removed items will return after refreshing
        because persistence will be implemented with the backend later.
      </p>
    </div>
  );
}
