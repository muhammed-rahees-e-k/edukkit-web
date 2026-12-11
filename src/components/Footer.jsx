import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl } from "../data/edukkitData";

export default function Footer() {
  return (
    <footer className="bg-[#1E2B8F] text-[#F7F9FF]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="inline-block rounded-2xl bg-[#F7F9FF] px-3.5 py-2 shadow-sm">
              <img
                src="/edukkit-logo.png"
                alt="Edukkit Logo"
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="text-sm leading-relaxed text-[#F7F9FF]/80">
              <strong className="text-[#F2C92E]">Edukkit — Education with Kit.</strong>{" "}
              Practical STEM learning through electronics, robotics, Arduino, IoT DIY kits,
              guided courses, and institutional workshops.
            </p>
            <a
              href={buildWhatsAppUrl("Hello Edukkit! I would like to know more about your kits and workshops.")}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#F2C92E] px-4 py-2 text-xs font-bold text-[#11194A] transition hover:bg-[#f7d659]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Chat on WhatsApp</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F2C92E]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F9FF]/80">
              <li>
                <Link to="/products" className="hover:text-white">
                  DIY Kits Catalogue
                </Link>
              </li>
              <li>
                <Link to="/courses" className="hover:text-white">
                  STEM Courses
                </Link>
              </li>
              <li>
                <Link to="/workshops" className="hover:text-white">
                  School & College Workshops
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white">
                  STEM Labs & Services
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white">
                  Projects & Gallery
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F2C92E]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F9FF]/80">
              <li>
                <Link to="/about" className="hover:text-white">
                  About Edukkit
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white">
                  Blog & Resources
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact & Partner with Us
                </Link>
              </li>
              <li>
                <Link to="/contact#privacy" className="hover:text-white">
                  Privacy & Safety Notice
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#F2C92E]">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#F7F9FF]/80">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C92E]" />
                <span>hello@edukkit.com</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C92E]" />
                <span>WhatsApp-Assisted Orders & Enquiries</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2C92E]" />
                <span>Serving Schools, Colleges & Learners Across Kerala & India</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[#F7F9FF]/15 pt-6 text-xs text-[#F7F9FF]/65 sm:flex-row">
          <p>© {new Date().getFullYear()} Edukkit (Education with Kit). All rights reserved.</p>
          <p>Built for practical, hands-on STEM education.</p>
        </div>
      </div>
    </footer>
  );
}
