
import { ArrowRight, MoveUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function FinalCTA() {
  return (
    <section className="bg-white px-6 py-20 ">
      <div className="mx-auto max-w-8xl">
        <div className="relative overflow-hidden rounded-2xl bg-slate-950 px-7 py-16 text-white md:px-14 md:py-20">
          <div className="relative z-10 max-w-3xl">
            <p className="mb-5 text-sm font-medium uppercase tracking-[0.18em] text-blue-300">
              Your learning journey starts here
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight md:text-5xl">
              Make learning more
              <span className="text-slate-400"> structured and meaningful.</span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300 md:text-base">
              Whether you're learning independently or managing an institute,
              bring your learning activities and progress together with
              LearnSphere.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/register?type=individual"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-slate-200"
              >
                Start as a learner
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/register?type=institute"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Explore for institutes
                <MoveUpRight size={17} />
              </Link>
            </div>
          </div>

          <div className="pointer-events-none absolute -right-20 -top-28 h-80 w-80 rounded-full border border-white/10 md:h-[450px] md:w-[450px]" />
          <div className="pointer-events-none absolute -right-8 -top-16 h-64 w-64 rounded-full border border-white/10 md:h-[350px] md:w-[350px]" />
        </div>
      </div>
    </section>
  );
}
