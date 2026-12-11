import { CheckCircle2, ArrowRight, Wrench, Building2, PackageCheck } from "lucide-react";
import { SERVICES } from "../data/edukkitData";

const ICONS = [Building2, Wrench, PackageCheck];

export default function ServicesPage({ onOpenEnquiry }) {
  return (
    <div className="bg-[#F7F9FF] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-[#1E2B8F]">
            Institutional & Project Services
          </span>
          <h1 className="mt-2 font-display text-3xl font-bold text-[#11194A] sm:text-5xl">
            STEM Labs, Prototyping Support & Bulk Kits
          </h1>
          <p className="mt-3 text-base text-[#4A5578]">
            Clear, structured technical services for schools, colleges, and student innovators.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {SERVICES.map((service, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-3xl border border-[#1E2B8F]/10 bg-white p-7 shadow-xs"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E2B8F] text-[#F2C92E]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="rounded-full bg-[#DCF5E8] px-3 py-1 text-[11px] font-bold text-[#146C43]">
                      {service.stage}
                    </span>
                  </div>

                  <h2 className="mt-5 font-display text-xl font-bold text-[#11194A]">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5578]">
                    {service.scope}
                  </p>

                  <h3 className="mt-5 text-xs font-bold uppercase tracking-wider text-[#1E2B8F]">
                    Deliverables
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-[#4A5578]">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E2B8F]" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onOpenEnquiry({
                      type: "Service Enquiry",
                      subject: service.title,
                    })
                  }
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#1E2B8F] px-5 py-3 text-sm font-semibold text-[#F7F9FF] transition hover:bg-[#2A3BB5]"
                >
                  <span>Enquire About This Service</span>
                  <ArrowRight className="h-4 w-4 text-[#F2C92E]" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
