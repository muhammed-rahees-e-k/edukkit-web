import { Target, Compass, Sparkles, CheckCircle2 } from "lucide-react";
import { AUDIENCES } from "../data/edukkitData";

export default function AboutPage() {
  return (
    <div className="bg-[#F7F9FF] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1E2B8F]">
              About Edukkit
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#11194A] sm:text-5xl">
              “Education with Kit” — Learning Technology by Building Real Things
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4A5578]">
              Edukkit is a STEM education and technology venture dedicated to practical learning
              through electronics, robotics, Arduino, IoT DIY learning kits, guided courses, and
              hands-on workshops.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#4A5578]">
              We believe technology becomes truly intuitive when students hold components in their
              hands, wire circuits, write code, and see their creations come alive.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-[2rem] border border-[#1E2B8F]/10 bg-white p-8 text-center shadow-sm">
              <img
                src="/edukkit-logo.png"
                alt="Edukkit Brand Logo"
                className="mx-auto h-20 w-auto object-contain"
              />
              <p className="mt-4 font-display text-lg font-bold text-[#11194A]">
                Edukkit — Educate with Kit
              </p>
              <p className="mt-1 text-sm text-[#4A5578]">
                Practical STEM Kits • Courses • Institutional Workshops
              </p>
            </div>
          </div>
        </div>

        {/* Vision, Mission, Approach */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-[#1E2B8F]/10 bg-white p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF1FC] text-[#1E2B8F]">
              <Target className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-[#11194A]">Our Vision</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5578]">
              To make practical electronics, robotics, and IoT education accessible and joyful for
              every student, classroom, and maker community.
            </p>
          </div>

          <div className="rounded-3xl border border-[#1E2B8F]/10 bg-white p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FEF6D8] text-[#7A5B00]">
              <Compass className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-[#11194A]">Our Mission</h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5578]">
              Design reliable, beginner-friendly DIY learning kits and structured workshops that
              bridge textbook science with real-world engineering skills.
            </p>
          </div>

          <div className="rounded-3xl border border-[#1E2B8F]/10 bg-white p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E8ECFA] text-[#1E2B8F]">
              <Sparkles className="h-5 w-5" />
            </div>
            <h2 className="mt-4 font-display text-xl font-bold text-[#11194A]">
              Educational Approach
            </h2>
            <ul className="mt-2 space-y-2 text-sm text-[#4A5578]">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E2B8F]" />
                <span>Learn-by-building over rote memorization</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E2B8F]" />
                <span>Clear bilingual & visual activity support</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E2B8F]" />
                <span>Safe, modular, reusable hardware</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Who Edukkit Serves */}
        <div className="mt-14">
          <h2 className="font-display text-2xl font-bold text-[#11194A] sm:text-3xl">
            Who Edukkit Serves
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((aud) => (
              <div
                key={aud.id}
                className="rounded-3xl border border-[#1E2B8F]/10 bg-white p-6"
              >
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${aud.accent}`}>
                  {aud.ageTag}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-[#11194A]">
                  {aud.title}
                </h3>
                <p className="mt-2 text-sm text-[#4A5578]">{aud.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
