import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl } from "../data/edukkitData";

export default function ProductCard({ product, onEnquire }) {
  return (
    <article className="card-lift flex flex-col overflow-hidden rounded-3xl border border-[#1E2B8F]/10 bg-white">
      <Link to={`/products/${product.id}`} className="group relative block aspect-[4/3] overflow-hidden bg-[#EAEFFE]">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-[#1E2B8F] px-3 py-1 text-[11px] font-bold text-[#F7F9FF]">
            {product.category}
          </span>
          <span className="rounded-full bg-[#F2C92E] px-2.5 py-1 text-[11px] font-bold text-[#11194A]">
            {product.ageGroup}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <Link to={`/products/${product.id}`} className="group min-w-0 flex-1">
            <h3 className="font-display text-base font-bold leading-snug text-[#11194A] group-hover:text-[#1E2B8F] sm:text-lg">
              {product.name}
            </h3>
          </Link>
          <span className="shrink-0 font-display text-base font-bold text-[#1E2B8F] sm:text-lg">
            {product.price}
          </span>
        </div>

        <p className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#DCF5E8] px-2.5 py-0.5 text-[11px] font-semibold text-[#146C43]">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#1B8A5A]" />
          <span>{product.level} • {product.status}</span>
        </p>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-[#4A5578]">
          {product.shortDesc}
        </p>

        <div className="mt-4 flex items-center gap-2 border-t border-[#1E2B8F]/10 pt-4 sm:mt-5">
          <button
            type="button"
            onClick={() =>
              onEnquire({
                type: "Product Enquiry",
                subject: `${product.name} (${product.sku})`,
              })
            }
            className="inline-flex flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full bg-[#1E2B8F] px-3.5 py-2.5 text-xs font-semibold text-[#F7F9FF] transition hover:bg-[#2A3BB5] sm:px-4"
          >
            <span>Request Order</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </button>

          <a
            href={buildWhatsAppUrl(
              `Hello Edukkit! I'd like to enquire about ${product.name} (${product.sku}).`
            )}
            target="_blank"
            rel="noreferrer"
            aria-label={`Enquire on WhatsApp about ${product.name}`}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3.5 py-2.5 text-xs font-semibold text-[#1E2B8F] transition hover:bg-[#EEF1FC]"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    </article>
  );
}
