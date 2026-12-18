import { useState } from "react";
import { Clock, Monitor, CheckCircle2, ArrowRight, BookOpen } from "lucide-react";
import { COURSES } from "../data/edukkitData";

export default function CoursesPage({ onOpenEnquiry }) {
  const [levelFilter, setLevelFilter] = useState("All");
  const levels = ["All", "Basic", "Foundation", "Intermediate", "Advanced"];

  const filtered =
    levelFilter === "All"
      ? COURSES
      : COURSES.filter((c) => c.level === levelFilter);

  return (
    <div className="bg-[#F7F9FF] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1E2B8F]">
            Guided Learning Programs
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#11194A] sm:text-5xl">
            Hands-On STEM & Robotics Courses
          </h1>
          <p className="mt-3 text-base text-[#4A5578]">
            Structured cohort programs pairing Edukkit hardware kits with live mentor guidance,
            practical builds, and project showcases.
          </p>
        </div>

        {/* Level Filter */}
        <div className="mt-8 flex flex-wrap gap-2">
          {levels.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevelFilter(lvl)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                levelFilter === lvl
                  ? "bg-[#1E2B8F] text-[#F7F9FF]"
                  : "border border-[#1E2B8F]/15 bg-white text-[#11194A] hover:bg-[#EEF1FC]"
              }`}
            >
              {lvl}
            </button>
          ))}
        </div>

        <div className="mt-10 space-y-6">
          {filtered.map((course) => (
            <article
              key={course.id}
              className="rounded-3xl border border-[#1E2B8F]/10 bg-white p-6 shadow-xs sm:p-8"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row">
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[#1E2B8F] px-3 py-1 text-xs font-bold text-[#F7F9FF]">
                      {course.level}
                    </span>
                    <span className="rounded-full bg-[#F2C92E] px-3 py-1 text-xs font-bold text-[#11194A]">
                      {course.ageGroup}
                    </span>
                    <span className="rounded-full bg-[#DCF5E8] px-3 py-1 text-xs font-semibold text-[#146C43]">
                      {course.fee}
                    </span>
                  </div>

                  <h2 className="mt-3 font-display text-2xl font-bold text-[#11194A]">
                    {course.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5578]">
                    {course.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-5 text-xs font-semibold text-[#11194A]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-4 w-4 text-[#1E2B8F]" />
                      {course.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Monitor className="h-4 w-4 text-[#1E2B8F]" />
                      {course.mode}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <BookOpen className="h-4 w-4 text-[#1E2B8F]" />
                      Prerequisites: {course.prerequisites}
                    </span>
                  </div>
                </div>

                <div className="shrink-0 lg:self-center">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenEnquiry({
                        type: "Course Registration Enquiry",
                        subject: course.title,
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-full bg-[#1E2B8F] px-6 py-3 text-sm font-semibold text-[#F7F9FF] transition hover:bg-[#2A3BB5]"
                  >
                    <span>Enquire About This Course</span>
                    <ArrowRight className="h-4 w-4 text-[#F2C92E]" />
                  </button>
                </div>
              </div>

              <div className="mt-6 grid gap-6 border-t border-[#1E2B8F]/10 pt-6 md:grid-cols-2">
                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#1E2B8F]">
                    Syllabus & Modules
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#4A5578]">
                    {course.syllabus.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E2B8F]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#1E2B8F]">
                    Key Outcomes
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#4A5578]">
                    {course.outcomes.map((o) => (
                      <li key={o} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E2B8F]" />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
