import { useEffect, useState } from "react";

export default function PageLoader({ onDone }) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (prefersReduced) {
      onDone?.();
      return undefined;
    }

    const fadeTimer = setTimeout(() => setExiting(true), 900);
    const doneTimer = setTimeout(() => onDone?.(), 1350);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onDone]);

  return (
    <div
      aria-label="Loading Edukkit"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-gradient-to-br from-white via-[#F5F9FF] to-[#EAF1FF] transition-all duration-500 ease-out ${
        exiting ? "pointer-events-none scale-105 opacity-0" : "opacity-100"
      }`}
    >
      {/* Soft ambient logo-colored glow */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-gradient-to-tr from-[#2EB3E8]/20 via-[#7C3AED]/15 to-[#FFD233]/20 blur-3xl" />

      <div className="relative flex flex-col items-center">
        <img
          src="/edukkit-logo.png"
          alt="Edukkit — Educate with Kit"
          className="h-16 w-auto object-contain sm:h-20"
        />

        {/* Sleek gradient loading bar */}
        <div className="mt-6 h-1.5 w-44 overflow-hidden rounded-full bg-[#0B46B8]/10">
          <div className="animate-loader-bar h-full w-full rounded-full bg-gradient-to-r from-[#2EB3E8] via-[#0B46B8] via-[#CC1FFF] to-[#FFD233]" />
        </div>
        <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[#4A5578]">
          Inspire • Explore • Innovate
        </p>
      </div>
    </div>
  );
}
