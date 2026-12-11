import { Link } from "react-router-dom";
import {
  ArrowRight,
  Cpu,
  Wrench,
  Sparkles,
  GraduationCap,
  Building2,
  BookOpen,
  Layers,
  ShieldCheck,
  Bot,
  MessageCircle,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import {
  SITE_COPY,
  AUDIENCES,
  INNOVATION_SHOWCASE,
  AGE_KIT_LINES,
  PRODUCTS,
  COURSES,
} from "../data/edukkitData";
import ProductCard from "../components/ProductCard";

const HERO_HIGHLIGHTS = [
  {
    icon: Cpu,
    title: "DIY Electronics",
    subtitle: "Solderless & Arduino Kits",
    circleBg: "bg-[#1E2B8F] text-[#F2C92E]",
  },
  {
    icon: Bot,
    title: "Robotics & IoT",
    subtitle: "Build & Code Real Systems",
    circleBg: "bg-[#1F9D68] text-white",
  },
  {
    icon: GraduationCap,
    title: "Schools & Colleges",
    subtitle: "Hands-On STEM Workshops",
    circleBg: "bg-[#1E2B8F] text-[#F2C92E]",
  },
  {
    icon: MessageCircle,
    title: "Guided Support",
    subtitle: "Step-by-Step Manuals",
    circleBg: "bg-[#1F9D68] text-white",
  },
];

export default function HomePage({ onOpenEnquiry }) {
  const { lang } = useLanguage();
  const copy = SITE_COPY[lang];

  return (
    <div>
      {/* 1. CURVED ROYAL-BLUE HERO SECTION (Matching Reference Layout in Logo Colours) */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#16206E] via-[#1E2B8F] to-[#2B3EC4] pb-28 pt-10 text-white sm:pb-36 sm:pt-16">
        {/* Subtle decorative glow */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#F2C92E]/10 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-[#5C73FF]/20 blur-3xl" />

        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Left Copy & CTAs */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-xs font-bold text-[#F2C92E] ring-1 ring-white/20 backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{copy.heroBadge}</span>
            </span>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.35rem]">
              {copy.heroTitle}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#E2E8FF] sm:text-lg">
              {copy.heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-[#F2C92E] px-7 py-3.5 text-sm font-bold text-[#11194A] shadow-lg transition hover:bg-[#f7d659]"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry({
                    type: "Workshop Proposal",
                    subject: "Book a STEM / Robotics Workshop",
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-bold text-[#1E2B8F] shadow-lg transition hover:bg-[#EEF1FC]"
              >
                <span>{copy.ctaSecondary}</span>
              </button>
            </div>
          </div>

          {/* Right Overlapping Circular Collage */}
          <div className="relative mx-auto flex h-[320px] w-full max-w-[440px] items-center justify-center sm:h-[380px] lg:col-span-6 lg:max-w-none">
            {/* Top-Right Main Circle */}
            <div className="absolute right-2 top-0 h-52 w-52 overflow-hidden rounded-full border-4 border-[#99B2FF]/45 bg-[#16206E] shadow-2xl sm:right-6 sm:h-64 sm:w-64">
              <img
                src="/images/hero-kit.jpg"
                alt="Edukkit DIY Electronics and Robotics Starter Kit"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Bottom-Left Overlapping Circle */}
            <div className="absolute bottom-4 left-2 z-10 h-40 w-40 overflow-hidden rounded-full border-4 border-[#F2C92E]/85 bg-[#16206E] shadow-2xl sm:bottom-2 sm:left-8 sm:h-48 sm:w-48">
              <img
                src="/images/stem-workshop.jpg"
                alt="Edukkit Hands-On STEM Lab"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Bottom-Right Smaller Overlapping Circle */}
            <div className="absolute bottom-0 right-6 z-20 h-32 w-32 overflow-hidden rounded-full border-4 border-[#6EE7B7]/90 bg-[#16206E] shadow-2xl sm:right-12 sm:h-40 sm:w-40">
              <img
                src="/images/robotics-kit.jpg"
                alt="Edukkit 4WD Robotics Rover Kit"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Curved Bottom Wave Transition */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 overflow-hidden leading-none">
          <svg
            viewBox="0 0 1440 110"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-14 w-full sm:h-24"
            preserveAspectRatio="none"
          >
            <path
              d="M0,32 C360,110 1080,110 1440,32 L1440,110 L0,110 Z"
              fill="#F7F9FF"
            />
          </svg>
        </div>
      </section>

      {/* FLOATING 4-COLUMN HIGHLIGHT BAR (Straddling Curved Hero Edge) */}
      <section className="relative z-20 -mt-14 px-4 sm:-mt-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-3xl border border-[#1E2B8F]/10 bg-white px-4 pb-6 pt-2 shadow-xl sm:px-6">
          <div className="grid grid-cols-1 divide-y divide-[#1E2B8F]/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {HERO_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex flex-col items-center px-4 py-4 text-center">
                  <div className={`-mt-10 mb-3 flex h-16 w-16 items-center justify-center rounded-full shadow-md ring-4 ring-white ${item.circleBg}`}>
                    <Icon className="h-7 w-7" />
                  </div>
                  <h2 className="font-display text-base font-bold text-[#11194A]">
                    {item.title}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[#4A5578]">
                    {item.subtitle}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. WHO EDUKKIT SERVES */}
      <section className="bg-[#F7F9FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#DCF5E8] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#146C43]">
              Who We Serve
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#11194A] sm:text-4xl">
              {copy.audienceHeading}
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCES.map((aud) => (
              <div
                key={aud.id}
                className="card-lift flex flex-col justify-between rounded-3xl border border-[#1E2B8F]/10 bg-white p-6"
              >
                <div>
                  <span
                    className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${aud.accent}`}
                  >
                    {aud.ageTag}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#11194A]">
                    {aud.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#4A5578]">
                    {aud.description}
                  </p>
                </div>

                <Link
                  to={aud.to}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#1E2B8F] hover:underline"
                >
                  <span>{aud.cta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2B. HORIZONTAL MOVING SHOWCASE (Transforming Young Minds into Innovators) */}
      <section className="overflow-hidden border-t border-[#1E2B8F]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#DCF5E8] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#146C43]">
            Learn by Doing
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-[#1E2B8F] sm:text-4xl">
            Transforming Young Minds into Innovators
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#4A5578] sm:text-base">
            Edukkit makes STEM education{" "}
            <strong className="font-semibold text-[#11194A]">
              experience-based, accessible, and hands-on
            </strong>{" "}
            for students, schools, and makers—turning curiosity into real electronics, robotics,
            and IoT builds.
          </p>
        </div>

        <div className="marquee-wrapper relative mt-10 w-full overflow-hidden">
          <div className="marquee-track gap-6 px-3">
            {[...INNOVATION_SHOWCASE, ...INNOVATION_SHOWCASE].map((item, idx) => (
              <article
                key={`${item.id}-${idx}`}
                className="w-[240px] shrink-0 sm:w-[270px]"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-[#1E2B8F]/10 bg-[#F7F9FF] shadow-xs">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 hover:scale-105"
                  />
                </div>
                <div className="mt-3.5 px-1 text-center">
                  <h3 className="font-display text-sm font-bold text-[#11194A]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4A5578]">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED DIY KITS */}
      <section className="border-y border-[#1E2B8F]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#DCF5E8] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#146C43]">
                Hands-On Products
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#11194A] sm:text-4xl">
                {copy.featuredHeading}
              </h2>
              <p className="mt-2 text-base text-[#4A5578]">{copy.featuredSub}</p>
            </div>
            <Link
              to="/products"
              className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#1E2B8F] bg-white px-5 py-2.5 text-sm font-semibold text-[#1E2B8F] transition hover:bg-[#1E2B8F] hover:text-white"
            >
              <span>Browse All Kits</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.slice(0, 3).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEnquire={onOpenEnquiry}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 4. FUN & ENRICHING KITS FOR ALL AGES (3-Step + 2-Column Age Cards) */}
      <section className="bg-[#EEF1FC]/75 bg-grid-pattern py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#11194A] sm:text-4xl">
              Fun &amp; enriching STEM kits <br className="hidden sm:inline" />
              for all ages
            </h2>
          </div>

          {/* 3-Step Circular Icon Row */}
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {[
              {
                num: "1",
                icon: Layers,
                title: "Pick your kit",
                desc: "Choose electronics, robotics, or IoT matched to your age and curiosity.",
              },
              {
                num: "2",
                icon: Wrench,
                title: "Unbox & build",
                desc: "Follow clear visual guides with pre-tested hardware and zero clutter.",
              },
              {
                num: "3",
                icon: Cpu,
                title: "Continue the innovation",
                desc: "Code, experiment, and expand with guided courses and mentor support.",
                badgeClass: "bg-[#DCF5E8] text-[#146C43]",
              },
            ].map((step) => {
              const Icon = step.icon;
              return (
                <div key={step.num} className="flex flex-col items-center text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white text-[#1E2B8F] shadow-md ring-4 ring-white/70">
                    <Icon className="h-9 w-9 text-[#1E2B8F]" />
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-extrabold ${step.badgeClass || "bg-[#F2C92E] text-[#11194A]"}`}>
                      {step.num}
                    </span>
                    <h3 className="font-display text-base font-bold text-[#1E2B8F]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#4A5578] sm:text-sm">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* 6 Age-Group Kit Cards (2-Column Grid) */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {AGE_KIT_LINES.map((kit) => (
              <Link
                key={kit.id}
                to={kit.to}
                className={`card-lift group relative flex h-[215px] overflow-hidden rounded-3xl bg-gradient-to-r ${kit.bgClass} shadow-md`}
              >
                {/* Left White Badge Card */}
                <div className="relative z-10 flex w-[52%] items-center p-4 sm:w-[48%] sm:p-5">
                  <div className="w-full rounded-2xl bg-white p-4 text-center shadow-lg transition group-hover:scale-[1.02]">
                    <p className="font-display text-sm font-bold text-[#11194A]">
                      {kit.age}
                    </p>
                    <div className="mx-auto my-2 flex h-9 w-9 items-center justify-center rounded-xl bg-[#EEF1FC] text-[#1E2B8F]">
                      <Sparkles className="h-5 w-5" />
                    </div>
                    <p className="font-display text-sm font-bold text-[#1E2B8F] sm:text-base">
                      {kit.title}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-[#4A5578]">
                      {kit.subtitle}
                    </p>
                  </div>
                </div>

                {/* Right Photo */}
                <div className="relative flex-1 overflow-hidden">
                  <img
                    src={kit.image}
                    alt={kit.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COURSES & WORKSHOPS SPLIT */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <span className="inline-block rounded-full bg-[#DCF5E8] px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#146C43]">
              Courses &amp; Institutional Labs
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#11194A] sm:text-4xl">
              {copy.labsHeading}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4A5578]">
              Beyond individual kits, Edukkit delivers structured cohort courses, 1-to-2 day school
              & college workshops, and turnkey STEM Lab setups.
            </p>

            <div className="mt-6 space-y-3">
              {COURSES.map((course) => (
                <div
                  key={course.id}
                  className="flex items-center justify-between rounded-2xl border border-[#1E2B8F]/10 bg-[#F7F9FF] px-4 py-3.5"
                >
                  <div>
                    <h3 className="font-display text-base font-bold text-[#11194A]">
                      {course.title}
                    </h3>
                    <p className="text-xs text-[#4A5578]">
                      {course.level} • {course.ageGroup} • {course.duration}
                    </p>
                  </div>
                  <Link
                    to="/courses"
                    className="rounded-full bg-[#1E2B8F] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#2A3BB5]"
                  >
                    Details
                  </Link>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/workshops"
                className="inline-flex items-center gap-2 rounded-full bg-[#1E2B8F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#2A3BB5]"
              >
                <GraduationCap className="h-4 w-4 text-[#F2C92E]" />
                <span>Explore Workshops</span>
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[#146C43]/30 bg-[#DCF5E8]/60 px-5 py-3 text-sm font-semibold text-[#146C43] hover:bg-[#DCF5E8]"
              >
                <Building2 className="h-4 w-4 text-[#146C43]" />
                <span>STEM Lab Setup</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-[#1E2B8F]/10 bg-[#F7F9FF] p-3 shadow-lg">
              <img
                src="/images/stem-workshop.jpg"
                alt="Edukkit School STEM and Robotics Lab Workbench"
                loading="lazy"
                className="aspect-[16/11] w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY EDUKKIT */}
      <section className="bg-[#F7F9FF] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1E2B8F]">
              The Edukkit Difference
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#11194A] sm:text-4xl">
              {copy.whyHeading}
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Wrench,
                title: "100% Hands-On",
                desc: "Every concept is learned by wiring, assembling, coding, and testing real hardware.",
              },
              {
                icon: BookOpen,
                title: "Guided Activities",
                desc: "Beginner-friendly documentation in clear language so learners never get stuck.",
              },
              {
                icon: ShieldCheck,
                title: "Safe & Pre-Tested",
                desc: "Low-voltage components inspected for classroom and home safety before dispatch.",
                iconBg: "bg-[#DCF5E8] text-[#146C43]",
              },
              {
                icon: Building2,
                title: "School & College Ready",
                desc: "Scalable workshop formats, bulk kit packing, and teacher orientation support.",
                iconBg: "bg-[#EEF1FC] text-[#1E2B8F]",
              },
            ].map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="rounded-3xl border border-[#1E2B8F]/10 bg-white p-6"
                >
                  <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${pillar.iconBg || "bg-[#EEF1FC] text-[#1E2B8F]"}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#11194A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5578]">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. ATTRACTIVE FULL-WIDTH COMMUNITY & BUILDS MOSAIC */}
      <section className="relative overflow-hidden border-t border-[#1E2B8F]/10 bg-gradient-to-b from-[#D6E3FF] via-[#E8EFFF] to-[#F7F9FF] pt-16 sm:pt-20">
        {/* Decorative Constellation / Sparkle Glows */}
        <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-[#F2C92E]/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 top-6 h-80 w-80 rounded-full bg-[#1E2B8F]/15 blur-3xl" />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 220"
          className="pointer-events-none absolute inset-x-0 top-0 h-56 w-full opacity-45"
          preserveAspectRatio="none"
        >
          <path
            d="M80 60 L150 95 L220 50 M1180 55 L1255 95 L1340 45 M340 140 L410 110 L465 145 M960 135 L1035 105 L1100 145"
            stroke="#1E2B8F"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            fill="none"
          />
          <circle cx="80" cy="60" r="3" fill="#F2C92E" />
          <circle cx="150" cy="95" r="3.5" fill="#1E2B8F" />
          <circle cx="220" cy="50" r="3" fill="#F2C92E" />
          <circle cx="1180" cy="55" r="3.5" fill="#F2C92E" />
          <circle cx="1255" cy="95" r="3" fill="#1E2B8F" />
          <circle cx="1340" cy="45" r="3.5" fill="#F2C92E" />
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-1 rounded-full bg-white/85 px-3.5 py-1 shadow-xs backdrop-blur-xs">
            {[...Array(5)].map((_, i) => (
              <Sparkles key={i} className="h-4 w-4 fill-[#F2C92E] text-[#F2C92E]" />
            ))}
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#11194A] sm:text-4xl">
            Built for curious minds, <br className="hidden sm:inline" />
            classrooms &amp; makers!
          </h2>
          <p className="mt-3 text-sm font-medium text-[#4A5578] sm:text-base">
            Explore <strong className="font-bold text-[#1E2B8F]">#EdukkitBuilds</strong> —
            hands-on electronics, robotics rovers, IoT prototypes, and school STEM labs.
          </p>
        </div>

        {/* Full-Width Edge-to-Edge Mosaic Grid */}
        <div className="relative z-10 mt-10 w-full">
          <div className="grid w-full grid-cols-2 gap-2 sm:gap-2.5 md:grid-cols-5 md:grid-rows-2">
            {/* Tile 1: Royal Blue Highlight Card */}
            <div className="flex flex-col justify-between bg-[#1E2B8F] p-5 text-white sm:p-6">
              <div className="flex gap-1 text-[#F2C92E]">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-sm">★</span>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#E2E8FF] sm:text-sm">
                “Clear step-by-step guides make building your first circuit and robot exciting and
                confidence-building.”
              </p>
              <span className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[#F2C92E]">
                Hands-On Learning
              </span>
            </div>

            {/* Tile 2: Hero Kit Photo */}
            <Link
              to="/products/electronics-explorer-kit"
              className="group relative aspect-square overflow-hidden bg-white md:aspect-auto"
            >
              <img
                src="/images/hero-kit.jpg"
                alt="Edukkit Electronics Explorer Kit"
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#1E2B8F] shadow-xs">
                Electronics Kit
              </span>
            </Link>

            {/* Tile 3: Tall Center Feature Photo (Spans 2 rows on desktop) */}
            <Link
              to="/gallery"
              className="group relative col-span-2 aspect-[16/10] overflow-hidden bg-white md:col-span-1 md:row-span-2 md:aspect-auto"
            >
              <img
                src="/images/stem-workshop.jpg"
                alt="Edukkit School STEM Lab Workbench"
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#11194A]/85 to-transparent p-4">
                <span className="inline-block rounded-full bg-[#F2C92E] px-2.5 py-0.5 text-[10px] font-bold text-[#11194A]">
                  STEM Labs
                </span>
                <p className="mt-1 font-display text-sm font-bold text-white">
                  Practical School &amp; College Workbenches
                </p>
              </div>
            </Link>

            {/* Tile 4: Golden Yellow Highlight Card */}
            <div className="flex flex-col justify-between bg-[#F2C92E] p-5 text-[#11194A] sm:p-6">
              <span className="inline-block w-fit rounded-full bg-[#1E2B8F] px-2.5 py-0.5 text-[10px] font-bold text-white">
                Education with Kit
              </span>
              <p className="mt-3 font-display text-sm font-bold leading-snug sm:text-base">
                From solderless breadboards to autonomous rovers — every kit teaches real
                engineering.
              </p>
              <span className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[#1E2B8F]">
                Build Real Things
              </span>
            </div>

            {/* Tile 5: Robotics Rover Photo */}
            <Link
              to="/products/smart-rover-robotics-kit"
              className="group relative aspect-square overflow-hidden bg-white md:aspect-auto"
            >
              <img
                src="/images/robotics-kit.jpg"
                alt="4WD Robotics Rover Kit"
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#1E2B8F] shadow-xs">
                Robotics Rover
              </span>
            </Link>

            {/* Tile 6: IoT Kit Photo */}
            <Link
              to="/products/iot-smart-home-kit"
              className="group relative aspect-square overflow-hidden bg-white md:aspect-auto"
            >
              <img
                src="/images/iot-kit.jpg"
                alt="IoT & Smart Home Sensor Kit"
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#1E2B8F] shadow-xs">
                IoT &amp; Sensors
              </span>
            </Link>

            {/* Tile 7: Light Green Highlight Card */}
            <div className="flex flex-col justify-between bg-[#DCF5E8] p-5 text-[#11194A] sm:p-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#146C43] text-white">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#11194A]/85 sm:text-sm">
                Safe low-voltage components, pre-tested before dispatch for home &amp; classroom
                learning.
              </p>
              <span className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[#146C43]">
                Tested &amp; Safe
              </span>
            </div>

            {/* Tile 8: Deep Navy Highlight Card */}
            <div className="flex flex-col justify-between bg-[#16206E] p-5 text-white sm:p-6">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#F2C92E] text-[#11194A]">
                <GraduationCap className="h-4 w-4" />
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#E2E8FF] sm:text-sm">
                Guided courses, 1-day school bootcamps &amp; custom bulk kits across Kerala &amp;
                India.
              </p>
              <Link
                to="/workshops"
                className="mt-4 inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#F2C92E] hover:underline"
              >
                <span>Book Workshop</span>
                <ArrowRight className="h-3 w-3" />
              </Link>
            </div>

            {/* Tile 9: Arduino / Projects Gallery Photo */}
            <Link
              to="/gallery"
              className="group relative aspect-square overflow-hidden bg-white md:aspect-auto"
            >
              <img
                src="/images/hero-kit.jpg"
                alt="Arduino & Electronics Projects"
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-3 left-3 rounded-full bg-[#1E2B8F] px-2.5 py-1 text-[10px] font-bold text-[#F2C92E] shadow-xs">
                View Gallery →
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 8. INSTITUTIONAL PARTNERSHIP CTA */}
      <section className="bg-[#F7F9FF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2.25rem] bg-[#1E2B8F] px-6 py-12 text-white shadow-xl sm:px-12 sm:py-16">
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-[#F2C92E] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#11194A]">
                  For Schools, Colleges & Partners
                </span>
                <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
                  {copy.partnerHeading}
                </h2>
                <p className="mt-3 text-base text-[#E2E8FF]">
                  Request a tailored workshop proposal, bulk DIY kit quotation, or STEM Lab setup
                  consultation for your institution.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry({
                      type: "Institutional Partnership",
                      subject: "Partner with Edukkit — School / College Proposal",
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#F2C92E] px-6 py-3.5 text-sm font-bold text-[#11194A] transition hover:bg-[#f7d659]"
                >
                  <span>Partner with Edukkit</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/35 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <span>Contact Team</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
