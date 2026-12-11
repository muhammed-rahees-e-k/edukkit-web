import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Globe, MessageCircle } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/products", label: "DIY Kits" },
  { to: "/courses", label: "Courses" },
  { to: "/workshops", label: "Workshops" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Projects" },
  { to: "/blog", label: "Resources" },
  { to: "/about", label: "About" },
];

export default function Navbar({ onOpenEnquiry }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { lang, toggleLang } = useLanguage();

  return (
    <header className="sticky top-0 z-40 border-b border-[#1E2B8F]/10 bg-white shadow-2xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 focus:outline-none">
          <img
            src="/edukkit-logo.png"
            alt="Edukkit — Educate with Kit"
            className="h-10 w-auto object-contain sm:h-11"
          />
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                `rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[#1E2B8F] text-[#F7F9FF]"
                    : "text-[#11194A]/80 hover:bg-[#1E2B8F]/8 hover:text-[#1E2B8F]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <button
            type="button"
            onClick={toggleLang}
            aria-label="Toggle English or Malayalam"
            className="inline-flex items-center gap-1.5 rounded-full border border-[#1E2B8F]/20 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E2B8F] transition hover:border-[#1E2B8F]/40 hover:bg-[#EEF1FC]"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === "en" ? "EN / മലയാളം" : "മലയാളം / EN"}</span>
          </button>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-[#1E2B8F] px-4 py-2 text-sm font-semibold text-[#F7F9FF] shadow-sm transition hover:bg-[#2A3BB5]"
          >
            <MessageCircle className="h-4 w-4 text-[#F2C92E]" />
            <span>Contact Us</span>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1 rounded-full border border-[#1E2B8F]/20 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E2B8F]"
          >
            <Globe className="h-3.5 w-3.5" />
            <span>{lang === "en" ? "ML" : "EN"}</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="inline-flex items-center justify-center rounded-xl border border-[#1E2B8F]/15 bg-white p-2 text-[#1E2B8F]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1E2B8F]/10 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-semibold ${
                    isActive
                      ? "bg-[#1E2B8F] text-[#F7F9FF]"
                      : "text-[#11194A] hover:bg-[#EEF1FC]"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <div className="mt-3 flex flex-col gap-2 border-t border-[#1E2B8F]/10 pt-3">
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-center gap-2 rounded-full bg-[#1E2B8F] px-4 py-2.5 text-sm font-semibold text-[#F7F9FF]"
              >
                <MessageCircle className="h-4 w-4 text-[#F2C92E]" />
                <span>Contact & Enquiry</span>
              </Link>
              {onOpenEnquiry && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenEnquiry({ type: "Workshop", subject: "Book a Workshop" });
                  }}
                  className="rounded-full border border-[#1E2B8F] px-4 py-2.5 text-sm font-semibold text-[#1E2B8F]"
                >
                  Book a Workshop
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
