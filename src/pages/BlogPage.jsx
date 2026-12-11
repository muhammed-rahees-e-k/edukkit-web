import { useState } from "react";
import { Search, Calendar, Clock, ChevronDown, ChevronUp } from "lucide-react";
import { BLOG_POSTS } from "../data/edukkitData";

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [expandedId, setExpandedId] = useState(BLOG_POSTS[0].id);

  const filtered = BLOG_POSTS.filter((p) => {
    const q = search.trim().toLowerCase();
    return (
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q)
    );
  });

  return (
    <div className="bg-[#F7F9FF] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1E2B8F]">
            Blog & Resources
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#11194A] sm:text-5xl">
            STEM Guides, Explainers & Updates
          </h1>
          <p className="mt-3 text-base text-[#4A5578]">
            Practical articles for students, parents, and educators getting started with DIY
            electronics, Arduino, and school STEM labs.
          </p>
        </div>

        <div className="relative mt-8 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A5578]" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search articles..."
            className="w-full rounded-full border border-[#1E2B8F]/15 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-[#1E2B8F] focus:outline-none"
          />
        </div>

        <div className="mt-10 space-y-6">
          {filtered.map((post) => {
            const isOpen = expandedId === post.id;
            return (
              <article
                key={post.id}
                className="rounded-3xl border border-[#1E2B8F]/10 bg-white p-6 shadow-xs sm:p-8"
              >
                <div className="flex flex-wrap items-center gap-3 text-xs text-[#4A5578]">
                  <span className="rounded-full bg-[#EEF1FC] px-3 py-1 font-bold text-[#1E2B8F]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {post.date}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {post.readTime}
                  </span>
                  <span>By {post.author}</span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold text-[#11194A]">
                  {post.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5578]">
                  {post.excerpt}
                </p>

                {isOpen && (
                  <div className="mt-5 space-y-3 border-t border-[#1E2B8F]/10 pt-5 text-sm leading-relaxed text-[#11194A]">
                    {post.content.map((para, idx) => (
                      <p key={idx}>{para}</p>
                    ))}
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : post.id)}
                  className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#1E2B8F] hover:underline"
                >
                  <span>{isOpen ? "Show Less" : "Read Full Article"}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4" />
                  ) : (
                    <ChevronDown className="h-4 w-4" />
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
