import { useState } from 'react';
import { ArrowRight, Check, ChevronDown, Clock, Phone, Waves } from 'lucide-react';
import {
  SANMATI_CLINIC_INFO,
  SANMATI_SERVICES,
  type ClinicService,
} from '../../data/sanmatiClinicData';
import type { ClinicPageId } from '../../utils/clinicHelpers';
import { ScrollRevealer, ServiceCard } from './ServiceCard';

interface ServicesPageProps {
  selectedSlug?: string;
  onNavigate: (page: ClinicPageId, slug?: string) => void;
  onBookWithConcern: (concern: string) => void;
}

export function ServicesPage({
  selectedSlug,
  onNavigate,
  onBookWithConcern,
}: ServicesPageProps) {
  const activeService: ClinicService =
    SANMATI_SERVICES.find((s) => s.slug === selectedSlug) ?? SANMATI_SERVICES[0];
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const isAqua = activeService.slug === 'aqua-therapy';

  return (
    <div className="bg-[#FBF9F5] pt-16 sm:pt-[74px]">
      {/* Page Hero Band */}
      <section className="border-b border-[#E5E0D6] bg-[#122B24] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7DD3FC]">
            Clinical Modalities · Keshwapur, Hubballi
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-[38px] font-normal leading-[1.06] tracking-[-0.025em] sm:text-[54px]">
            <em className="italic text-[#CBEAE0]">Evidence-led</em>{' '}
            <span className="font-sans font-semibold tracking-[-0.03em]">
              physiotherapy &amp; rehabilitation.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.65] text-[#E7F0EC]/88">
            Every treatment plan at Sanmati begins with a detailed biomechanical diagnosis by{' '}
            {SANMATI_CLINIC_INFO.leadClinician} ({SANMATI_CLINIC_INFO.credentials})—pairing hands-on
            manual therapy, spine care, acupuncture, nutrition, and Hubballi’s dedicated indoor aqua
            therapy pool.
          </p>
        </div>
      </section>

      {/* Main Split Directory + Individual Modality Detail (West 1 Health / Bodyset Editorial Pattern) */}
      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[290px_1fr] lg:items-start lg:gap-14">
          {/* Sticky Left "All Therapies" Switcher */}
          <aside className="lg:sticky lg:top-[104px]">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57534E]">
              All 6 Therapies
            </div>

            <nav aria-label="Clinic therapies" className="mt-4 flex flex-col border-t border-[#E5E0D6]">
              {SANMATI_SERVICES.map((service) => {
                const isSelected = service.slug === activeService.slug;
                return (
                  <button
                    key={service.slug}
                    type="button"
                    onClick={() => {
                      setOpenFaqIndex(0);
                      onNavigate('services', service.slug);
                    }}
                    aria-current={isSelected ? 'true' : undefined}
                    className={`group flex items-center justify-between border-b border-[#E5E0D6] py-3.5 text-left transition-colors ${
                      isSelected
                        ? 'font-semibold text-[#14532D]'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    <span className="pr-3 text-[14.5px] leading-snug">{service.shortTitle}</span>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'translate-x-0.5 text-[#14532D]'
                          : 'text-[#A8A29E] group-hover:translate-x-0.5 group-hover:text-[#1C1917]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </nav>

            {/* Quick Aqua Feature Shortcut */}
            <div className="mt-7 rounded-xl border border-[#C6DCE3] bg-[#EBF5F8] p-5">
              <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#0D7490]">
                <Waves className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Flagship Facility</span>
              </div>
              <p className="mt-2 font-serif text-[19px] leading-snug text-[#122B24]">
                Indoor Aqua Therapy Pool
              </p>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#445459]">
                Offload up to 70% of joint stress with 1-on-1 supervised hydrotherapy in Keshwapur.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('aqua-therapy')}
                className="mt-3.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0D7490] hover:underline"
              >
                <span>Explore dedicated pool page</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </aside>

          {/* Right: Active Modality Editorial Detail */}
          <article key={activeService.slug} className="space-y-10">
            {/* Header & Hero Image */}
            <div>
              <div
                className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
                  isAqua ? 'text-[#0D7490]' : 'text-[#14532D]'
                }`}
              >
                {activeService.category}
              </div>
              <h2 className="mt-2 font-serif text-[32px] font-medium leading-[1.1] tracking-[-0.02em] text-[#1C1917] sm:text-[42px]">
                {activeService.title}
              </h2>
              <p className="mt-4 max-w-3xl text-[16.5px] leading-[1.7] text-[#57534E]">
                {activeService.summary}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[12px] text-[#57534E]">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>{activeService.durationNote}</span>
                </span>
              </div>
            </div>

            <figure className="overflow-hidden rounded-2xl border border-[#E5E0D6] bg-white">
              <img
                src={activeService.heroImage}
                alt={activeService.imageAlt}
                className="aspect-[16/9] w-full object-cover"
              />
              <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E0D6] px-4 py-2.5 font-mono text-[11px] text-[#57534E]">
                <span>{activeService.shortTitle} · Sanmati Physiotherapy Clinic</span>
                <span>Illustrative Clinical Visual</span>
              </figcaption>
            </figure>

            {/* Ideal Conditions & Clinical Benefits Split */}
            <div className="grid gap-8 border-t border-[#E5E0D6] pt-10 md:grid-cols-2">
              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
                  Conditions &amp; Patients Helped
                </h3>
                <ul className="mt-4 space-y-3">
                  {activeService.idealFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#1C1917]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-[#14532D]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D7490]">
                  Why Patients Choose Sanmati
                </h3>
                <ul className="mt-4 space-y-3">
                  {activeService.clinicalBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="border-b border-[#EFECE5] pb-3 text-[14.5px] leading-relaxed text-[#57534E] last:border-b-0 last:pb-0"
                    >
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 3-Step Session Protocol */}
            <div className="border-t border-[#E5E0D6] pt-10">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
                What Happens in Your Session
              </p>
              <h3 className="mt-2 font-serif text-[26px] font-medium text-[#1C1917]">
                Our 3-step clinical protocol
              </h3>
              <div className="mt-6 grid gap-6 md:grid-cols-3">
                {activeService.sessionSteps.map((st, idx) => (
                  <ScrollRevealer key={`${activeService.slug}-${st.step}`} delayMs={idx * 75} className="h-full">
                    <div className="h-full rounded-xl border border-[#E5E0D6] bg-white p-5">
                      <div className="font-mono text-[12px] font-semibold tabular-nums text-[#0D7490]">
                        STEP {st.step}
                      </div>
                      <h4 className="mt-2 font-sans text-[16px] font-semibold text-[#1C1917]">
                        {st.title}
                      </h4>
                      <p className="mt-2 text-[14px] leading-relaxed text-[#57534E]">{st.detail}</p>
                    </div>
                  </ScrollRevealer>
                ))}
              </div>
            </div>

            {/* Modality FAQs */}
            {activeService.faqs.length > 0 && (
              <div className="border-t border-[#E5E0D6] pt-10">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57534E]">
                  Common Patient Questions
                </h3>
                <div className="mt-4 divide-y divide-[#E5E0D6] border-y border-[#E5E0D6]">
                  {activeService.faqs.map((faq, idx) => {
                    const expanded = openFaqIndex === idx;
                    return (
                      <div key={faq.q}>
                        <button
                          type="button"
                          onClick={() => setOpenFaqIndex(expanded ? null : idx)}
                          aria-expanded={expanded}
                          className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15.5px] font-semibold text-[#1C1917]"
                        >
                          <span>{faq.q}</span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 text-[#14532D] transition-transform duration-200 ${
                              expanded ? 'rotate-180' : ''
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                        {expanded && (
                          <p className="pb-4 text-[14.5px] leading-relaxed text-[#57534E]">
                            {faq.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Direct Action Strip */}
            <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-[#122B24] p-6 text-white sm:p-8">
              <div className="max-w-lg">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#7DD3FC]">
                  Ready for an Assessment?
                </p>
                <h3 className="mt-1.5 font-serif text-[24px] font-normal leading-snug sm:text-[28px]">
                  Schedule your {activeService.shortTitle} consultation in Keshwapur
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookWithConcern(activeService.title)}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-6 text-[14px] font-semibold text-[#122B24] transition-colors hover:bg-[#E7F0EC]"
                >
                  <span>Book Assessment</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={SANMATI_CLINIC_INFO.phoneHref}
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/25 px-5 font-mono text-[12.5px] text-[#CBEAE0] transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{SANMATI_CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Scroll-Revealed Service Cards Directory Grid */}
      <section
        aria-labelledby="services-overview-grid-heading"
        className="border-t border-[#E5E0D6] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-2xl pb-10">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
              Compare Modalities at Keshwapur
            </p>
            <h2
              id="services-overview-grid-heading"
              className="mt-2 font-serif text-[30px] font-normal leading-[1.12] text-[#1C1917] sm:text-[40px]"
            >
              All 6 therapies <em className="italic text-[#14532D]">under one roof.</em>
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SANMATI_SERVICES.map((service, index) => (
              <ServiceCard
                key={service.slug}
                service={service}
                index={index}
                onNavigate={onNavigate}
                isCurrent={service.slug === activeService.slug}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
