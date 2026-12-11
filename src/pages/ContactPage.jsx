import { useState } from "react";
import { Mail, MapPin, MessageCircle, Send, CheckCircle2, Shield } from "lucide-react";
import { buildWhatsAppUrl } from "../data/edukkitData";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    enquiryType: "General Contact",
    message: "",
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-[#F7F9FF] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1E2B8F]">
            Contact & Enquiries
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#11194A] sm:text-5xl">
            Let’s Build Together
          </h1>
          <p className="mt-3 text-base text-[#4A5578]">
            Have a question about DIY kits, course batches, school workshops, or institutional
            partnerships? Reach out to our team.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Contact Info */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-3xl border border-[#1E2B8F]/10 bg-white p-6">
              <h2 className="font-display text-xl font-bold text-[#11194A]">
                Direct Channels
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-[#4A5578]">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#1E2B8F]" />
                  <div>
                    <p className="font-semibold text-[#11194A]">Official Email</p>
                    <p>hello@edukkit.com</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#1E2B8F]" />
                  <div>
                    <p className="font-semibold text-[#11194A]">WhatsApp Support</p>
                    <p>Fast responses for kit orders & workshop enquiries</p>
                    <a
                      href={buildWhatsAppUrl("Hello Edukkit! I have an enquiry.")}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#1E2B8F] px-4 py-2 text-xs font-semibold text-[#F7F9FF]"
                    >
                      <span>Open WhatsApp Chat</span>
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#1E2B8F]" />
                  <div>
                    <p className="font-semibold text-[#11194A]">Service Area</p>
                    <p>Kerala & Across India (Kits, Workshops & STEM Labs)</p>
                  </div>
                </li>
              </ul>
            </div>

            <div
              id="privacy"
              className="rounded-3xl border border-[#146C43]/15 bg-[#DCF5E8]/70 p-6"
            >
              <div className="flex items-center gap-2 text-[#146C43]">
                <Shield className="h-5 w-5" />
                <h2 className="font-display text-base font-bold">Privacy & Data Notice</h2>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#4A5578]">
                We collect only the contact details needed to respond to your product, course,
                workshop, or partnership enquiry. We never sell or share your information with
                unauthorized third parties.
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-3xl border border-[#1E2B8F]/10 bg-white p-6 shadow-xs sm:p-8 lg:col-span-7">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-[#11194A]">
                  Send Enquiry
                </h2>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                      Your Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                      Phone / WhatsApp *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="w-full rounded-xl border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                      Enquiry Type *
                    </label>
                    <select
                      value={form.enquiryType}
                      onChange={(e) => setForm({ ...form, enquiryType: e.target.value })}
                      className="w-full rounded-xl border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                    >
                      <option>General Contact</option>
                      <option>DIY Kit Order / Bulk Quote</option>
                      <option>Course Registration</option>
                      <option>School / College Workshop</option>
                      <option>STEM Lab / Partnership</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                    Message *
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="How can Edukkit help you?"
                    className="w-full rounded-xl border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                  />
                </div>

                <label className="flex items-start gap-2.5 text-xs text-[#4A5578]">
                  <input
                    required
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    className="mt-0.5 h-4 w-4 accent-[#1E2B8F]"
                  />
                  <span>
                    I consent to Edukkit storing and using these details solely to respond to my
                    enquiry.
                  </span>
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E2B8F] px-6 py-3.5 text-sm font-semibold text-[#F7F9FF] transition hover:bg-[#2A3BB5]"
                >
                  <Send className="h-4 w-4 text-[#F2C92E]" />
                  <span>Send Enquiry</span>
                </button>
              </form>
            ) : (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-[#1E2B8F]" />
                <h2 className="mt-4 font-display text-2xl font-bold text-[#11194A]">
                  Thank You, {form.name}!
                </h2>
                <p className="mt-2 text-sm text-[#4A5578]">
                  Your <strong>{form.enquiryType}</strong> message has been received. Our team will
                  reach out to you soon.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
