import { useState, useEffect } from "react";
import { X, CheckCircle2, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl } from "../data/edukkitData";

export default function EnquiryModal({ isOpen, onClose, initialData }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    enquiryType: "Product Enquiry",
    subject: "",
    institution: "",
    message: "",
    consent: false,
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
      setForm((prev) => ({
        ...prev,
        enquiryType: initialData?.type || "Product Enquiry",
        subject: initialData?.subject || "",
        message: initialData?.message || "",
      }));
    }
  }, [isOpen, initialData]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappSummary = `Hello Edukkit!%0AEnquiry Type: ${form.enquiryType}${
    form.subject ? `%0AReference: ${form.subject}` : ""
  }%0AName: ${form.name || "-"}%0APhone: ${form.phone || "-"}%0A${
    form.institution ? `Institution: ${form.institution}%0A` : ""
  }Message: ${form.message || "Please share more details."}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquiry-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#11194A]/60 p-4 backdrop-blur-sm"
    >
      <div className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl bg-[#F7F9FF] p-6 shadow-2xl sm:p-8">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close enquiry modal"
          className="absolute right-4 top-4 rounded-full bg-[#1E2B8F]/8 p-2 text-[#1E2B8F] transition hover:bg-[#1E2B8F]/15"
        >
          <X className="h-5 w-5" />
        </button>

        {!submitted ? (
          <>
            <span className="inline-block rounded-full bg-[#EEF1FC] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1E2B8F]">
              {form.enquiryType}
            </span>
            <h2
              id="enquiry-modal-title"
              className="mt-2 font-display text-2xl font-bold text-[#11194A]"
            >
              {form.subject || "Send an Enquiry to Edukkit"}
            </h2>
            <p className="mt-1 text-sm text-[#4A5578]">
              Share your details below and our team will follow up, or continue directly on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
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
                    className="w-full rounded-xl border border-[#1E2B8F]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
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
                    className="w-full rounded-xl border border-[#1E2B8F]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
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
                    className="w-full rounded-xl border border-[#1E2B8F]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                    School / College (Optional)
                  </label>
                  <input
                    type="text"
                    value={form.institution}
                    onChange={(e) => setForm({ ...form, institution: e.target.value })}
                    placeholder="Institution name"
                    className="w-full rounded-xl border border-[#1E2B8F]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                  Requirements / Message *
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about the kit, course batch, student count, or workshop topic..."
                  className="w-full rounded-xl border border-[#1E2B8F]/20 bg-white px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                />
              </div>

              <label className="flex items-start gap-2.5 text-xs text-[#4A5578]">
                <input
                  required
                  type="checkbox"
                  checked={form.consent}
                  onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                  className="mt-0.5 h-4 w-4 rounded border-[#1E2B8F]/30 accent-[#1E2B8F]"
                />
                <span>
                  I consent to Edukkit contacting me regarding this enquiry in accordance with our
                  privacy notice.
                </span>
              </label>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1E2B8F] px-5 py-3 text-sm font-semibold text-[#F7F9FF] transition hover:bg-[#2A3BB5]"
                >
                  <Send className="h-4 w-4" />
                  <span>Submit Enquiry</span>
                </button>
                <a
                  href={`https://wa.me/919000000000?text=${whatsappSummary}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1E2B8F] bg-white px-5 py-3 text-sm font-semibold text-[#1E2B8F] transition hover:bg-[#EEF1FC]"
                >
                  <MessageCircle className="h-4 w-4 text-[#1E2B8F]" />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </form>
          </>
        ) : (
          <div className="py-6 text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-[#1E2B8F]" />
            <h3 className="mt-4 font-display text-2xl font-bold text-[#11194A]">
              Enquiry Recorded!
            </h3>
            <p className="mt-2 text-sm text-[#4A5578]">
              Thank you, <strong>{form.name}</strong>. Our team will review your request for{" "}
              <strong>{form.subject || form.enquiryType}</strong> and get back to you shortly.
            </p>
            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={buildWhatsAppUrl(
                  `Hello Edukkit! I just submitted an enquiry for ${
                    form.subject || form.enquiryType
                  }. My name is ${form.name}.`
                )}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1E2B8F] px-5 py-2.5 text-sm font-semibold text-[#F7F9FF]"
              >
                <MessageCircle className="h-4 w-4 text-[#F2C92E]" />
                <span>Fast-Track on WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-[#1E2B8F]/25 px-5 py-2.5 text-sm font-semibold text-[#11194A]"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
