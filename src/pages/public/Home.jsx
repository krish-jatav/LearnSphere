
import AudienceSection from "../../components/landing/AudienceSection";
import CategorySection from "../../components/landing/CategorySection";
import FinalCTA from "../../components/landing/FinalCTA";
import Footer from "../../components/landing/Footer";
import HowItWorks from "../../components/landing/HowItWorks";
import PlatformFeatures from "../../components/landing/PlatformFeatures";
import Navbar from "../../layouts/NavBar";
import {
  ArrowRight,
  BookOpen,
  Clock3,
  Play,
  TrendingUp,
  CheckCircle2,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <section className="mx-auto grid max-w-8xl items-center gap-16 px-6 py-20 lg:grid-cols-2 lg:gap-20 lg:px-8 lg:py-28">

        {/* Left Content */}
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1.5">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            <span className="text-xs font-semibold tracking-wide text-blue-700">
              YOUR LEARNING JOURNEY STARTS HERE
            </span>
          </div>

          <h1 className="max-w-xl text-5xl font-semibold leading-[1.12] tracking-tight text-slate-900 sm:text-6xl lg:text-7xl">
            Learn with purpose.
            <span className="mt-2 block text-blue-600">
              Grow with confidence.
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-base leading-8 text-slate-500 sm:text-lg">
            One platform for every skill, every ambition and every
            stage of your journey. Learn at your pace and see how far
            you can go.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <button className="inline-flex items-center gap-3 rounded-lg bg-slate-900 px-6 py-3.5 text-sm font-medium text-white transition hover:bg-blue-700">
              Start Learning
              <ArrowRight size={17} />
            </button>

            <button className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-6 py-3.5 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-50">
              <Play size={15} />
              Explore Courses
            </button>
          </div>

          {/* Stats */}
          <div className="mt-14 grid max-w-md grid-cols-3 border-t border-slate-200 pt-7">
            <div>
              <h3 className="text-2xl font-semibold text-slate-900">50+</h3>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Skill areas
              </p>
            </div>

            <div className="border-l border-slate-200 pl-5">
              <h3 className="text-2xl font-semibold text-slate-900">500+</h3>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Learning resources
              </p>
            </div>

            <div className="border-l border-slate-200 pl-5">
              <h3 className="text-2xl font-semibold text-slate-900">24/7</h3>
              <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                Learn anytime
              </p>
            </div>
          </div>
        </div>

        {/* Right Dashboard Preview */}
        <div className="relative">
          <div className="absolute -right-6 -top-8 h-48 w-48 rounded-full bg-blue-100/70 blur-3xl" />
          <div className="absolute -bottom-8 -left-8 h-48 w-48 rounded-full bg-indigo-100/70 blur-3xl" />

          <div className="relative rounded-2xl border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/60 sm:p-7">

            {/* Preview Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <p className="text-xs font-medium text-slate-400">
                  LEARNING OVERVIEW
                </p>
                <h3 className="mt-1 text-lg font-semibold text-slate-900">
                  Your progress
                </h3>
              </div>

              <div className="rounded-lg bg-blue-50 p-2.5 text-blue-600">
                <TrendingUp size={21} />
              </div>
            </div>

            {/* Progress Summary */}
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="rounded-xl bg-slate-50 p-4">
                <BookOpen size={20} className="text-blue-600" />
                <h3 className="mt-3 text-2xl font-semibold text-slate-900">
                  08
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Active courses
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-4">
                <Clock3 size={20} className="text-blue-600" />
                <h3 className="mt-3 text-2xl font-semibold text-slate-900">
                  24.5h
                </h3>
                <p className="mt-1 text-xs text-slate-500">
                  Learning time
                </p>
              </div>
            </div>

            {/* Course Progress */}
            <div className="mt-7">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-sm font-semibold text-slate-900">
                  Continue learning
                </h4>
                <span className="text-xs text-slate-400">
                  View all
                </span>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-blue-100 p-2.5 text-blue-700">
                        <BookOpen size={19} />
                      </div>
                      <div>
                        <h5 className="text-sm font-medium text-slate-800">
                          Web Development
                        </h5>
                        <p className="mt-1 text-xs text-slate-400">
                          12 of 20 lessons
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      60%
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-[60%] rounded-full bg-blue-600" />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-emerald-100 p-2.5 text-emerald-700">
                        <TrendingUp size={19} />
                      </div>
                      <div>
                        <h5 className="text-sm font-medium text-slate-800">
                          Data Analytics
                        </h5>
                        <p className="mt-1 text-xs text-slate-400">
                          8 of 16 lessons
                        </p>
                      </div>
                    </div>
                    <span className="text-sm font-semibold text-slate-700">
                      50%
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100">
                    <div className="h-full w-1/2 rounded-full bg-emerald-500" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Activity */}
            <div className="mt-7 flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-4">
              <CheckCircle2 size={21} className="shrink-0 text-emerald-600" />
              <div>
                <p className="text-sm font-medium text-slate-800">
                  Keep up the momentum!
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Small steps lead to big progress.
                </p>
              </div>
            </div>

          </div>

          <p className="mt-5 text-center text-xs text-slate-400">
            A smarter way to manage your learning journey.
          </p>
        </div>
      </section>
<AudienceSection></AudienceSection>
<CategorySection></CategorySection>
<PlatformFeatures></PlatformFeatures>
<HowItWorks></HowItWorks>
<FinalCTA></FinalCTA>
<Footer></Footer>
</main>
  );
}
