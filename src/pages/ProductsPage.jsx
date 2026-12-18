import { useState, useMemo, useRef, useEffect } from "react";
import { Check, ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/edukkitData";
import ProductCard from "../components/ProductCard";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
];

export default function ProductsPage({ onOpenEnquiry }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sortRef.current && !sortRef.current.contains(e.target)) {
        setSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label || "Featured";

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchCat = selectedCategory === "All" || p.category === selectedCategory;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort(
        (a, b) => Number(a.price.replace(/[^\d]/g, "")) - Number(b.price.replace(/[^\d]/g, ""))
      );
    } else if (sortBy === "price-desc") {
      list = [...list].sort(
        (a, b) => Number(b.price.replace(/[^\d]/g, "")) - Number(a.price.replace(/[^\d]/g, ""))
      );
    }
    return list;
  }, [search, selectedCategory, sortBy]);

  return (
    <div className="bg-[#F7F9FF] py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1E2B8F]">
            DIY Learning Catalogue
          </span>
          <h1 className="mt-2 font-display text-2xl font-bold leading-tight text-[#11194A] sm:text-4xl lg:text-5xl">
            Hands-On STEM, Robotics &amp; Electronics Kits
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#4A5578] sm:text-base">
            Explore Edukkit’s curated DIY kits. Select any kit to view included components, learning
            outcomes, and order via WhatsApp or enquiry form.
          </p>
        </div>

        {/* Search + Filter + Sort Bar */}
        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#1E2B8F]/10 bg-white p-3.5 shadow-xs sm:mt-8 sm:gap-4 sm:rounded-3xl sm:p-5">
          <div className="flex flex-row items-center gap-2 sm:justify-between sm:gap-3">
            <div className="relative min-w-0 flex-1">
              <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#4A5578] sm:left-3.5 sm:h-4 sm:w-4" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search kits..."
                className="w-full rounded-full border border-[#1E2B8F]/15 bg-[#F7F9FF] py-2 pl-8 pr-3 text-xs focus:border-[#1E2B8F] focus:outline-none sm:py-2.5 sm:pl-10 sm:pr-4 sm:text-sm"
              />
            </div>

            <div ref={sortRef} className="relative shrink-0">
              <button
                type="button"
                aria-label="Sort kits"
                aria-expanded={sortOpen}
                onClick={() => setSortOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-bold transition sm:gap-2 sm:px-4 sm:py-2.5 sm:text-sm ${
                  sortOpen
                    ? "border-[#1E2B8F] bg-[#1E2B8F] text-[#F7F9FF] shadow-sm"
                    : "border-[#1E2B8F]/20 bg-[#EEF1FC]/70 text-[#1E2B8F] hover:border-[#1E2B8F]/40 hover:bg-[#EEF1FC]"
                }`}
              >
                <SlidersHorizontal
                  className={`h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4 ${
                    sortOpen ? "text-[#F2C92E]" : "text-[#1E2B8F]"
                  }`}
                />
                <span className="whitespace-nowrap">{currentSortLabel}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 sm:h-4 sm:w-4 ${
                    sortOpen ? "rotate-180 text-[#F2C92E]" : "text-[#1E2B8F]"
                  }`}
                />
              </button>

              {sortOpen && (
                <div
                  role="listbox"
                  aria-label="Sort options"
                  className="absolute right-0 z-30 mt-2 w-48 origin-top-right rounded-2xl border border-[#1E2B8F]/15 bg-white p-1.5 shadow-xl shadow-[#1E2B8F]/10 sm:w-52"
                >
                  {SORT_OPTIONS.map((opt) => {
                    const active = sortBy === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        role="option"
                        aria-selected={active}
                        onClick={() => {
                          setSortBy(opt.value);
                          setSortOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-semibold transition sm:text-sm ${
                          active
                            ? "bg-[#1E2B8F] text-[#F7F9FF]"
                            : "text-[#11194A] hover:bg-[#EEF1FC] hover:text-[#1E2B8F]"
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#F2C92E]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto border-t border-[#1E2B8F]/10 pt-3 sm:flex-wrap sm:gap-2 sm:overflow-visible">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-[11px] font-bold transition sm:px-4 sm:py-1.5 sm:text-xs ${
                  selectedCategory === cat
                    ? "bg-[#1E2B8F] text-[#F7F9FF]"
                    : "bg-[#F7F9FF] text-[#11194A] hover:bg-[#EEF1FC]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-7 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onEnquire={onOpenEnquiry}
              />
            ))}
          </div>
        ) : (
          <div className="mt-12 rounded-3xl border border-[#1E2B8F]/10 bg-white p-10 text-center">
            <p className="font-display text-lg font-bold text-[#11194A]">
              No kits matched your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setSelectedCategory("All");
              }}
              className="mt-4 rounded-full bg-[#1E2B8F] px-5 py-2 text-xs font-semibold text-[#F7F9FF]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
