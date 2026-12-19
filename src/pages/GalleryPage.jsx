import { useState } from "react";
import { X } from "lucide-react";
import { INNOVATION_SHOWCASE } from "../data/edukkitData";

const GALLERY_IMAGES = [
  ...INNOVATION_SHOWCASE.map((item) => ({
    id: item.id,
    image: item.image,
    alt: item.title,
  })),
  {
    id: "gallery-workshop-session",
    image: "/images/gallery-workshop-session.jpg",
    alt: "STEM workshop session with mentor and students",
  },
  {
    id: "gallery-students-laptops",
    image: "/images/gallery-students-laptops.jpg",
    alt: "Students collaborating on laptops in digital innovation workshop",
  },
  {
    id: "gallery-coding-blocks",
    image: "/images/gallery-coding-blocks.jpg",
    alt: "Students working on block coding in classroom workshop",
  },
];

export default function GalleryPage() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  return (
    <div className="bg-[#F7F9FF] py-6 sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {GALLERY_IMAGES.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedPhoto(item)}
              className="group aspect-[4/3] w-full cursor-pointer touch-manipulation overflow-hidden rounded-2xl border border-[#1E2B8F]/10 bg-[#EAEFFE] shadow-xs transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#1E2B8F]/40 sm:rounded-3xl"
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="h-full w-full object-cover object-[center_25%] transition duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-2.5 sm:p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl bg-[#11194A] shadow-2xl sm:rounded-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close image preview"
              className="absolute right-2.5 top-2.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#11194A] shadow transition hover:bg-white sm:right-3 sm:top-3 sm:h-9 sm:w-9"
            >
              <X className="h-4 w-4 sm:h-5 sm:w-5" />
            </button>
            <img
              src={selectedPhoto.image}
              alt={selectedPhoto.alt}
              className="max-h-[82vh] w-full object-contain sm:max-h-[85vh]"
            />
          </div>
        </div>
      )}
    </div>
  );
}
