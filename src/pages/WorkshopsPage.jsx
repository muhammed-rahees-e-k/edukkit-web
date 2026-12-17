import { useState } from "react";
import { Calendar, Users, CheckCircle2, Send } from "lucide-react";
import { WORKSHOPS } from "../data/edukkitData";

export default function WorkshopsPage() {
  const [form, setForm] = useState({
    institution: "",
    contactPerson: "",
    phone: "",
    email: "",
    location: "",
    preferredDate: "",
    studentCount: "",
    topic: WORKSHOPS[0].title,
    notes: "",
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
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1E2B8F]">
              School & College Workshops
            </span>
            <h1 className="mt-2 font-display text-3xl font-bold text-[#11194A] sm:text-5xl">
              Practical STEM & Robotics Workshops at Your Campus
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#4A5578]">
              We bring kits, mentors, and structured hands-on activities directly to schools,
              polytechnics, and engineering colleges.
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-[2rem] border border-[#1E2B8F]/10 bg-white p-3 shadow-sm">
              <img
                src="/images/stem-workshop.jpg"
                alt="Edukkit On-Campus STEM Workshop Setup"
                className="aspect-[16/10] w-full rounded-[1.5rem] object-cover"
              />
            </div>
          </div>
        </div>

        {/* Workshop Formats */}
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {WORKSHOPS.map((w) => (
            <article
              key={w.id}
              className="flex flex-col justify-between rounded-3xl border border-[#1E2B8F]/10 bg-white p-6"
            >
              <div>
                <span className="inline-block rounded-full bg-[#EEF1FC] px-3 py-1 text-xs font-bold text-[#1E2B8F]">
                  {w.format}
                </span>
                <h2 className="mt-4 font-display text-xl font-bold text-[#11194A]">
                  {w.title}
                </h2>
                <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-[#4A5578]">
                  <span className="inline-flex items-center gap-1">
                    <Users className="h-3.5 w-3.5 text-[#1E2B8F]" />
                    {w.audience}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5 text-[#1E2B8F]" />
                    {w.duration}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#4A5578]">
                  {w.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-[#1E2B8F]/10 pt-4 text-xs text-[#4A5578]">
                  {w.outcomes.map((o) => (
                    <li key={o} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E2B8F]" />
                      <span>{o}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        {/* Workshop Proposal Form */}
        <section
          id="proposal-form"
          className="mt-14 rounded-[2rem] border border-[#1E2B8F]/10 bg-white p-6 shadow-sm sm:p-10"
        >
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1E2B8F]">
              Institutional Enquiry
            </span>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#11194A] sm:text-3xl">
              Request a Workshop Proposal
            </h2>
            <p className="mt-1 text-sm text-[#4A5578]">
              Dates are confirmed after coordinating with our academic team. Submit your
              institution details below.
            </p>
          </div>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                  School / College Name *
                </label>
                <input
                  required
                  type="text"
                  value={form.institution}
                  onChange={(e) => setForm({ ...form, institution: e.target.value })}
                  placeholder="Institution name"
                  className="w-full rounded-xl border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                  Contact Person *
                </label>
                <input
                  required
                  type="text"
                  value={form.contactPerson}
                  onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                  placeholder="Principal / Coordinator name"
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

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                  Email Address *
                </label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="coordinator@school.edu"
                  className="w-full rounded-xl border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                  City / District *
                </label>
                <input
                  required
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="Location"
                  className="w-full rounded-xl border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={form.preferredDate}
                    onChange={(e) => setForm({ ...form, preferredDate: e.target.value })}
                    className="w-full rounded-xl border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                    Expected Students *
                  </label>
                  <input
                    required
                    type="number"
                    min="10"
                    value={form.studentCount}
                    onChange={(e) => setForm({ ...form, studentCount: e.target.value })}
                    placeholder="e.g. 60"
                    className="w-full rounded-xl border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                  Workshop Topic *
                </label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full rounded-xl border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                >
                  {WORKSHOPS.map((w) => (
                    <option key={w.id} value={w.title}>
                      {w.title}
                    </option>
                  ))}
                  <option value="Custom STEM / IoT Workshop">Custom STEM / IoT Workshop</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-[#11194A]">
                  Additional Notes
                </label>
                <textarea
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  placeholder="Grade levels, lab availability, or specific topics..."
                  className="w-full rounded-xl border border-[#1E2B8F]/20 bg-[#F7F9FF] px-3.5 py-2.5 text-sm focus:border-[#1E2B8F] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="flex items-start gap-2.5 text-xs text-[#4A5578]">
                  <input
                    required
                    type="checkbox"
                    checked={form.consent}
                    onChange={(e) => setForm({ ...form, consent: e.target.checked })}
                    className="mt-0.5 h-4 w-4 accent-[#1E2B8F]"
                  />
                  <span>
                    I agree to Edukkit contacting our institution regarding this workshop proposal.
                  </span>
                </label>
              </div>

              <div className="sm:col-span-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E2B8F] px-6 py-3.5 text-sm font-semibold text-[#F7F9FF] transition hover:bg-[#2A3BB5]"
                >
                  <Send className="h-4 w-4 text-[#F2C92E]" />
                  <span>Request a Workshop Proposal</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="mt-6 rounded-2xl bg-[#EEF1FC] p-6">
              <div className="flex items-center gap-3 text-[#1E2B8F]">
                <CheckCircle2 className="h-7 w-7" />
                <h3 className="font-display text-xl font-bold">
                  Workshop Proposal Request Received
                </h3>
              </div>
              <p className="mt-2 text-sm text-[#11194A]">
                Thank you, <strong>{form.contactPerson}</strong> from{" "}
                <strong>{form.institution}</strong>. Our institutional team will prepare a proposal
                for <strong>{form.topic}</strong> and reach out shortly.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
