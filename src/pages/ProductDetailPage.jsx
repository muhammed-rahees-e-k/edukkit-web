import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Package,
  ShieldAlert,
  Sparkles,
  Wrench,
} from "lucide-react";
import { PRODUCTS, buildWhatsAppUrl } from "../data/edukkitData";

export default function ProductDetailPage({ onOpenEnquiry }) {
  const { id } = useParams();
  const product = PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-[#11194A]">Kit not found</h1>
        <Link
          to="/products"
          className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#1E2B8F] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Kits</span>
        </Link>
      </div>
    );
  }

  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="bg-white">
      {/* 1. KIWICO-STYLE SPLIT CURVED HERO BANNER */}
      <section className="relative overflow-hidden bg-[#EEF1FC]">
        <div className="mx-auto grid max-w-7xl lg:grid-cols-12">
          {/* Left Full-Bleed Photo */}
          <div className="relative min-h-[280px] sm:min-h-[360px] lg:col-span-7 lg:min-h-[460px]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover lg:absolute lg:inset-0"
            />
            <Link
              to="/products"
              className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#1E2B8F] shadow-sm backdrop-blur-xs transition hover:bg-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Kits</span>
            </Link>
          </div>

          {/* Right Curved Panel */}
          <div className="relative z-10 flex flex-col justify-center bg-[#EEF1FC] px-6 py-10 sm:px-10 lg:col-span-5 lg:-ml-14 lg:rounded-l-[96px] lg:py-14 lg:pl-14 lg:pr-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[#1E2B8F] text-[#F2C92E] shadow-xs">
                <Sparkles className="h-4 w-4" />
              </span>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1E2B8F]">
                Edukkit • {product.category}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#F2C92E] px-3 py-1 text-xs font-bold text-[#11194A]">
                {product.ageGroup}
              </span>
              <span className="rounded-full bg-[#DCF5E8] px-3 py-1 text-xs font-semibold text-[#146C43]">
                {product.level}
              </span>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight text-[#11194A] sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-3 text-sm leading-relaxed text-[#4A5578] sm:text-base">
              {product.shortDesc}
            </p>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-2xl font-bold text-[#1E2B8F]">
                {product.price}
              </span>
              <span className="text-xs font-semibold text-[#4A5578]">
                • SKU: {product.sku} • {product.status}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  onOpenEnquiry({
                    type: "Product Order Request",
                    subject: `${product.name} (${product.sku})`,
                  })
                }
                className="inline-flex items-center gap-2 rounded-full bg-[#1E2B8F] px-6 py-3 text-sm font-bold text-white shadow-md transition hover:bg-[#2A3BB5]"
              >
                <span>Get Started / Request Order</span>
                <ArrowRight className="h-4 w-4 text-[#F2C92E]" />
              </button>

              <a
                href={buildWhatsAppUrl(
                  `Hello Edukkit! I want to enquire/order ${product.name} (${product.sku}).`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#1E2B8F]/25 bg-white px-5 py-3 text-sm font-bold text-[#1E2B8F] transition hover:bg-[#F7F9FF]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CENTERED STORYTELLING & HANDS-ON OVERVIEW */}
      <section className="py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-bold text-[#11194A] sm:text-4xl">
            Hands-on learning, <br className="hidden sm:inline" />
            one real build at a time
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#4A5578]">
            {product.overview}
          </p>
        </div>

        {/* 3-Card Breakdown: Outcomes, Components, Specs + Safety */}
        <div className="mx-auto mt-12 grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div className="rounded-3xl border border-[#1E2B8F]/10 bg-[#F7F9FF] p-6 sm:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1E2B8F] text-[#F2C92E]">
              <Wrench className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-[#11194A]">
              What You’ll Build &amp; Learn
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4A5578]">
              {product.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E2B8F]" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#1E2B8F]/10 bg-[#F7F9FF] p-6 sm:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F2C92E] text-[#11194A]">
              <Package className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-[#11194A]">
              Included in This Kit
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#4A5578]">
              {product.components.map((c) => (
                <li key={c} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1E2B8F]" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#1E2B8F]/10 bg-[#F7F9FF] p-6 sm:p-7">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EEF1FC] text-[#1E2B8F]">
              <ShieldAlert className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-[#11194A]">
              Specifications &amp; Safety
            </h3>
            <dl className="mt-4 divide-y divide-[#1E2B8F]/10 text-xs sm:text-sm">
              {Object.entries(product.specs).map(([k, v]) => (
                <div key={k} className="flex justify-between gap-2 py-2">
                  <dt className="font-medium text-[#4A5578]">{k}</dt>
                  <dd className="text-right font-semibold text-[#11194A]">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 rounded-2xl bg-[#FEF6D8] p-3 text-xs leading-relaxed text-[#7A5B00]">
              <strong>Safety Note:</strong> {product.safety}
            </p>
          </div>
        </div>
      </section>

      {/* 3. EXPLORE MORE KITS */}
      <section className="border-t border-[#1E2B8F]/10 bg-[#F7F9FF] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-2xl font-bold text-[#11194A]">
              Explore Other Edukkit Lines
            </h2>
            <Link
              to="/products"
              className="inline-flex items-center gap-1 text-sm font-bold text-[#1E2B8F] hover:underline"
            >
              <span>View All</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/products/${item.id}`}
                className="card-lift overflow-hidden rounded-3xl border border-[#1E2B8F]/10 bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EAEFFE]">
                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="p-4">
                  <span className="rounded-full bg-[#EEF1FC] px-2.5 py-0.5 text-[11px] font-bold text-[#1E2B8F]">
                    {item.ageGroup}
                  </span>
                  <h3 className="mt-2 font-display text-base font-bold text-[#11194A]">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs font-bold text-[#1E2B8F]">{item.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
