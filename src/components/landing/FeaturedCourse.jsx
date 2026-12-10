
import {
  ArrowRight,
  Clock3,
  BookOpen,
  Star,
} from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Complete Web Development",
    category: "DEVELOPMENT",
    instructor: "Alex Morgan",
    lessons: "32 lessons",
    duration: "12 hours",
    level: "Beginner",
    rating: "4.9",
    price: "₹1,499",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
  },
  {
    id: 2,
    title: "UI/UX Design Fundamentals",
    category: "DESIGN",
    instructor: "Sarah Wilson",
    lessons: "24 lessons",
    duration: "8 hours",
    level: "Intermediate",
    rating: "4.8",
    price: "₹999",
    image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=900",
  },
  {
    id: 3,
    title: "Data Analytics with Python",
    category: "DATA SCIENCE",
    instructor: "Daniel Smith",
    lessons: "28 lessons",
    duration: "10 hours",
    level: "Beginner",
    rating: "4.9",
    price: "₹1,299",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900",
  },
];

export default function FeaturedCourses() {
  return (
    <section className="border-t border-slate-200 bg-white py-24">
      <div className="mx-auto max-w-8xl px-6 lg:px-8">

        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
              Curated for your growth
            </p>

            <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
              Explore popular courses
            </h2>

            <p className="mt-3 max-w-xl text-sm leading-7 text-slate-500">
              Practical learning experiences designed to help you
              develop skills and move forward.
            </p>
          </div>

          <a
            href="/courses"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 transition hover:text-blue-600"
          >
            Browse all courses
            <ArrowRight size={17} />
          </a>
        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <article
              key={course.id}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-slate-200/60"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={course.image}
                  alt={course.title}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-md bg-white px-3 py-1.5 text-[10px] font-semibold tracking-wider text-slate-800">
                  {course.category}
                </span>
              </div>

              {/* Details */}
              <div className="p-5">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-md bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
                    {course.level}
                  </span>

                  <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-600">
                    <Star size={14} className="fill-amber-400 text-amber-400" />
                    {course.rating}
                  </span>
                </div>

                <h3 className="min-h-14 text-lg font-semibold leading-7 text-slate-900 transition group-hover:text-blue-600">
                  {course.title}
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  By {course.instructor}
                </p>

                <div className="mt-5 flex items-center gap-4 border-b border-slate-100 pb-5 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen size={15} />
                    {course.lessons}
                  </span>

                  <span className="inline-flex items-center gap-1.5">
                    <Clock3 size={15} />
                    {course.duration}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-5">
                  <span className="text-xl font-semibold text-slate-900">
                    {course.price}
                  </span>

                  <a
                    href={`/courses/${course.id}`}
                    className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 transition hover:text-blue-600"
                  >
                    View course
                    <ArrowRight size={15} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
