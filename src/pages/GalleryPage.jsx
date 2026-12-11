import { useState } from "react";
import { GALLERY_PROJECTS } from "../data/edukkitData";

export default function GalleryPage() {
  const [cat, setCat] = useState("All");
  const categories = ["All", "Robotics", "IoT", "Electronics", "STEM Labs"];

  const items =
    cat === "All"
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((p) => p.category === cat);

  return (
    <div className="bg-[#F7F9FF] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1E2B8F]">
            Projects & Gallery
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#11194A] sm:text-5xl">
            Robotics, Electronics & IoT Builds
          </h1>
          <p className="mt-3 text-base text-[#4A5578]">
            Selected prototypes, kit builds, and STEM lab setups created with Edukkit hardware.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                cat === c
                  ? "bg-[#1E2B8F] text-[#F7F9FF]"
                  : "border border-[#1E2B8F]/15 bg-white text-[#11194A] hover:bg-[#EEF1FC]"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {items.map((proj) => (
            <article
              key={proj.id}
              className="overflow-hidden rounded-3xl border border-[#1E2B8F]/10 bg-white shadow-xs"
            >
              <div className="aspect-[16/10] overflow-hidden bg-[#EAEFFE]">
                <img
                  src={proj.image}
                  alt={proj.title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6">
                <span className="inline-block rounded-full bg-[#EEF1FC] px-3 py-1 text-xs font-bold text-[#1E2B8F]">
                  {proj.category}
                </span>
                <h2 className="mt-3 font-display text-xl font-bold text-[#11194A]">
                  {proj.title}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#1E2B8F]">
                  Learning Area: {proj.learningArea}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5578]">
                  {proj.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
