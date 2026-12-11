import { useState, useMemo } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "../data/edukkitData";
import ProductCard from "../components/ProductCard";

export default function ProductsPage({ onOpenEnquiry }) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortBy, setSortBy] = useState("featured");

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
    <div className="bg-[#F7F9FF] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1E2B8F]">
            DIY Learning Catalogue
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#11194A] sm:text-5xl">
            Hands-On STEM, Robotics & Electronics Kits
          </h1>
          <p className="mt-3 text-base text-[#4A5578]">
            Explore Edukkit’s curated DIY kits. Select any kit to view included components, learning
            outcomes, and order via WhatsApp or enquiry form.
          </p>
        </div>

        {/* Search + Filter + Sort Bar */}
        <div className="mt-8 flex flex-col gap-4 rounded-3xl border border-[#1E2B8F]/10 bg-white p-4 shadow-xs sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A5578]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search kits by name, sensor, Arduino, robotics..."
                className="w-full rounded-full border border-[#1E2B8F]/15 bg-[#F7F9FF] py-2.5 pl-10 pr-4 text-sm focus:border-[#1E2B8F] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-4 w-4 text-[#4A5578]" />
              <select
                aria-label="Sort kits"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="rounded-full border border-[#1E2B8F]/15 bg-[#F7F9FF] px-4 py-2.5 text-sm font-medium text-[#11194A] focus:border-[#1E2B8F] focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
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
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
