import { useEffect, useState } from "react";
import { Cpu, Bot, Radio, CircuitBoard } from "lucide-react";

const LAB_SCENES = [
  {
    id: "lab",
    image: "/images/stem-workshop.jpg",
    alt: "Students' hands-on robotics and electronics laboratory workbenches",
    tag: "01 • Robotics Lab",
    title: "Collaborative STEM Workbenches",
    subtitle: "Hands-on circuit prototyping & rover assembly",
  },
  {
    id: "rover",
    image: "/images/robotics-kit.jpg",
    alt: "4WD autonomous robotics rover with ultrasonic sensors and wiring",
    tag: "02 • Autonomous Robotics",
    title: "4WD Smart Rover Builds",
    subtitle: "Motor drivers, ultrasonic sensing & navigation",
  },
  {
    id: "arduino",
    image: "/images/hero-kit.jpg",
    alt: "Arduino microcontroller and breadboard electronic components",
    tag: "03 • Arduino & Circuits",
    title: "Embedded Electronics & Coding",
    subtitle: "Breadboards, microcontrollers & real-time logic",
  },
  {
    id: "iot",
    image: "/images/iot-kit.jpg",
    alt: "IoT sensor modules and connected smart hardware components",
    tag: "04 • Connected IoT",
    title: "Smart Sensors & IoT Systems",
    subtitle: "Wireless telemetry & real-world automation",
  },
];

export default function RoboticsHeroShowcase({ parallax = { nx: 0, ny: 0, scrollY: 0 } }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    if (prefersReduced) return undefined;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % LAB_SCENES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const currentScene = LAB_SCENES[activeIndex];

  return (
    <div
      className="relative mx-auto w-full max-w-[580px] will-change-transform lg:max-w-none"
      style={{
        transform: `translate3d(${parallax.nx * 8}px, ${parallax.ny * 6 + parallax.scrollY * -0.04}px, 0)`,
      }}
    >
      {/* Precision SVG Circuit Frame Accent (Top-Right & Bottom-Left) */}
      <svg
        viewBox="0 0 600 440"
        className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] opacity-75"
        aria-hidden="true"
      >
        {/* Top-right circuit trace */}
        <path
          d="M360 14 H530 L566 50 V150"
          fill="none"
          stroke="#22D3EE"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
        <path
          d="M360 14 H530 L566 50 V150"
          fill="none"
          stroke="#22D3EE"
          strokeOpacity="0.85"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-circuit-dash"
        />
        <circle cx="360" cy="14" r="3.5" fill="#22D3EE" />
        <circle cx="566" cy="150" r="3.5" fill="#3B82F6" />

        {/* Bottom-left circuit trace */}
        <path
          d="M240 426 H70 L34 390 V290"
          fill="none"
          stroke="#3B82F6"
          strokeOpacity="0.28"
          strokeWidth="1.5"
        />
        <path
          d="M240 426 H70 L34 390 V290"
          fill="none"
          stroke="#22D3EE"
          strokeOpacity="0.85"
          strokeWidth="2"
          strokeLinecap="round"
          className="animate-circuit-dash"
          style={{ animationDelay: "1.8s" }}
        />
        <circle cx="240" cy="426" r="3.5" fill="#22D3EE" />
        <circle cx="34" cy="290" r="3.5" fill="#3B82F6" />
      </svg>

      {/* Main Cinematic Lab Frame */}
      <div className="relative overflow-hidden rounded-3xl border border-cyan-400/25 bg-[#06102E] p-1.5 shadow-[0_30px_80px_-15px_rgba(6,182,212,0.28)]">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] bg-[#040B22]">
          {LAB_SCENES.map((scene, idx) => (
            <img
              key={scene.id}
              src={scene.image}
              alt={scene.alt}
              loading={idx === 0 ? "eager" : "lazy"}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-in-out ${
                idx === activeIndex ? "animate-hero-ken-burns opacity-100" : "opacity-0"
              }`}
            />
          ))}

          {/* Dark Gradient Overlay for Contrast */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#040B22]/90 via-[#040B22]/25 to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#040B22]/35 via-transparent to-transparent" />

          {/* Top-Right Live Lab Indicator */}
          <div className="absolute right-4 top-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#050D26]/75 px-3 py-1.5 text-[11px] font-semibold tracking-wide text-cyan-200 backdrop-blur-md">
            <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
            <span>{currentScene.tag}</span>
          </div>

          {/* Bottom Caption & Scene Switcher */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-3 rounded-2xl border border-white/15 bg-[#050D26]/80 p-4 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-display text-sm font-bold text-white sm:text-base">
                {currentScene.title}
              </p>
              <p className="mt-0.5 text-xs text-slate-300">{currentScene.subtitle}</p>
            </div>

            {/* Interactive Scene Dots */}
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Lab showcase scenes">
              {LAB_SCENES.map((scene, idx) => (
                <button
                  key={scene.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`View ${scene.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-7 bg-gradient-to-r from-blue-400 to-cyan-300"
                      : "w-2 bg-white/30 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Subtle Floating Hardware Badge 1 (Top-Left Edge) */}
      <div
        className="animate-hero-float-a absolute -left-3 -top-4 z-20 hidden items-center gap-2.5 rounded-2xl border border-cyan-400/30 bg-[#08153A]/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:flex"
        style={{
          transform: `translate3d(${parallax.nx * -12}px, ${parallax.ny * -8}px, 0)`,
        }}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
          <Cpu className="h-4 w-4" />
        </div>
        <div>
          <p className="text-[11px] font-bold text-white">Arduino &amp; Sensors</p>
          <p className="text-[10px] text-cyan-200/80">Hands-on Circuits</p>
        </div>
      </div>

      {/* Subtle Floating Hardware Badge 2 (Bottom-Right Edge) */}
      <div
        className="animate-hero-float-b absolute -bottom-4 -right-3 z-20 hidden items-center gap-2.5 rounded-2xl border border-blue-400/30 bg-[#08153A]/90 px-3.5 py-2.5 shadow-xl backdrop-blur-md sm:flex"
        style={{
          transform: `translate3d(${parallax.nx * 14}px, ${parallax.ny * 10}px, 0)`,
        }}
      >
        <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-blue-500/20 text-blue-300">
          <Bot className="h-4 w-4" />
        </div>
        <div>
          <p className="text-[11px] font-bold text-white">Robotics &amp; STEM</p>
          <p className="text-[10px] text-blue-200/80">Build Real Projects</p>
        </div>
      </div>

      {/* Subtle Icon Micro-Accents (Desktop Only) */}
      <div className="pointer-events-none absolute -right-5 top-1/3 hidden rounded-xl border border-white/10 bg-[#08153A]/80 p-2 text-cyan-300/80 shadow-lg backdrop-blur-sm xl:block">
        <CircuitBoard className="h-4 w-4" />
      </div>
      <div className="pointer-events-none absolute -left-5 bottom-1/3 hidden rounded-xl border border-white/10 bg-[#08153A]/80 p-2 text-blue-300/80 shadow-lg backdrop-blur-sm xl:block">
        <Radio className="h-4 w-4" />
      </div>
    </div>
  );
}
