import { ArrowRight, Award, MapPin, Phone, Stethoscope } from 'lucide-react';
import { CLINIC_IMAGES, SANMATI_CLINIC_INFO } from '../../data/sanmatiClinicData';
import type { ClinicPageId } from '../../utils/clinicHelpers';

interface AboutPageProps {
  onNavigate: (page: ClinicPageId, slug?: string) => void;
  onBookWithConcern: (concern: string) => void;
}

export function AboutPage({ onNavigate, onBookWithConcern }: AboutPageProps) {
  return (
    <div className="bg-[#FBF9F5] pt-16 sm:pt-[74px]">
      {/* Page Hero */}
      <section className="border-b border-[#E5E0D6] bg-[#122B24] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7DD3FC]">
            About Sanmati Physiotherapy Clinic · Est. {SANMATI_CLINIC_INFO.established}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-[38px] font-normal leading-[1.06] tracking-[-0.025em] sm:text-[54px]">
            <em className="italic text-[#CBEAE0]">Unhurried</em>{' '}
            <span className="font-sans font-semibold tracking-[-0.03em]">
              clinical reasoning, built for Hubballi families.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.68] text-[#E7F0EC]/88">
            For over a decade in Shanti Nagar, Keshwapur, Sanmati Physiotherapy Clinic has helped
            working professionals, seniors, and post-surgical patients reclaim comfortable movement
            without rushed conveyor-belt treatments.
          </p>
        </div>
      </section>

      {/* Clinician Profile Split */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-[1280px] items-start gap-10 px-4 sm:px-6 lg:grid-cols-[400px_1fr] lg:gap-16">
          <figure className="overflow-hidden rounded-2xl border border-[#E5E0D6] bg-[#FBF9F5]">
            <img
              src={CLINIC_IMAGES.doctorPortrait}
              alt="Illustrative portrait placeholder for Dr. Harsha Bharatraj Yalgi"
              className="aspect-[3/4] w-full object-cover object-top"
            />
            <figcaption className="border-t border-[#E5E0D6] px-4 py-3 font-mono text-[11px] text-[#57534E]">
              Illustrative Clinician Portrait · Replace with real photo of Dr. Harsha Yalgi
            </figcaption>
          </figure>

          <div className="space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
                {SANMATI_CLINIC_INFO.role}
              </p>
              <h2 className="mt-2 font-serif text-[34px] font-medium leading-[1.1] text-[#1C1917] sm:text-[44px]">
                {SANMATI_CLINIC_INFO.leadClinician}
              </h2>
              <div className="mt-2 font-mono text-[13px] font-medium text-[#0D7490]">
                Bachelor of Physiotherapy (BPT) · Master’s in Hospital Management (MHM)
              </div>
            </div>

            <div className="space-y-4 text-[16px] leading-[1.72] text-[#57534E]">
              <p>
                Dr. Harsha Bharatraj Yalgi established Sanmati Physiotherapy Clinic around{' '}
                {SANMATI_CLINIC_INFO.established} with a clear conviction: patients across
                Hubballi–Dharwad deserve the same calibre of biomechanical diagnosis, hands-on
                rehabilitation, and hydrotherapy infrastructure typically found only in metropolitan
                specialty hospitals.
              </p>
              <p>
                By uniting musculoskeletal physiotherapy, controlled chiropractic spinal
                mobilization, acupuncture, therapeutic nutrition, and a dedicated indoor aqua
                therapy pool under one roof in Keshwapur, the clinic addresses both immediate pain
                relief and long-term joint resilience.
              </p>
              <p>
                Through Sanmati’s official patient education channel (
                <a
                  href={SANMATI_CLINIC_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#14532D] underline underline-offset-2"
                >
                  {SANMATI_CLINIC_INFO.youtubeHandle}
                </a>
                ), Dr. Yalgi also empowers patients and caregivers with safe home-mobility habits
                between clinic visits.
              </p>
            </div>

            {/* Verified Credentials Row */}
            <div className="grid gap-5 border-t border-[#E5E0D6] pt-6 sm:grid-cols-3">
              <div>
                <div className="font-mono text-[22px] font-semibold tabular-nums text-[#14532D]">
                  {SANMATI_CLINIC_INFO.yearsActive}
                </div>
                <div className="mt-1 text-[13.5px] text-[#57534E]">
                  Serving Keshwapur &amp; Hubballi–Dharwad
                </div>
              </div>
              <div>
                <div className="font-mono text-[22px] font-semibold tabular-nums text-[#14532D]">
                  {SANMATI_CLINIC_INFO.rating}★ ({SANMATI_CLINIC_INFO.reviewCount})
                </div>
                <div className="mt-1 text-[13.5px] text-[#57534E]">
                  {SANMATI_CLINIC_INFO.reviewSource}
                </div>
              </div>
              <div>
                <div className="font-mono text-[22px] font-semibold text-[#0D7490]">
                  Hybrid Rehab
                </div>
                <div className="mt-1 text-[13.5px] text-[#57534E]">
                  Land manual care + Indoor Aqua Pool
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3-Step Recovery Philosophy Band */}
      <section className="border-y border-[#E5E0D6] bg-[#E7F0EC]/70 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
            Our Clinical Method
          </p>
          <h2 className="mt-2 font-serif text-[32px] font-normal text-[#1C1917] sm:text-[42px]">
            Diagnose, <em className="italic text-[#14532D]">restore</em>, sustain.
          </h2>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Diagnose the True Mechanical Driver',
                text: 'We listen to your full history, inspect recent X-ray or MRI reports, and test joint mechanics before recommending any modality—so treatment targets causes rather than temporary relief.',
              },
              {
                num: '02',
                title: 'Restore Motion Gently & Progressively',
                text: 'Whether via hands-on joint mobilization, spinal care, electrotherapy, or weight-offloaded Indoor Aqua Therapy, sessions adapt to your pain tolerance and healing stage.',
              },
              {
                num: '03',
                title: 'Sustain Gains at Home & Work',
                text: 'Every patient leaves with realistic home exercise drills, posture adjustments for Hubballi commutes or desk work, and practical therapeutic diet habits to prevent relapse.',
              },
            ].map((item) => (
              <div
                key={item.num}
                className="rounded-xl border border-[#D4E1DC] bg-white p-6 sm:p-7"
              >
                <div className="font-mono text-[12px] font-semibold tabular-nums text-[#0D7490]">
                  PHASE {item.num}
                </div>
                <h3 className="mt-2.5 font-serif text-[22px] font-medium leading-snug text-[#1C1917]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#57534E]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Keshwapur Facility & Orthopaedic Referral Coordination */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-14">
          <figure className="overflow-hidden rounded-2xl border border-[#E5E0D6] bg-white">
            <img
              src={CLINIC_IMAGES.clinicInterior}
              alt="Clean modern clinical reception and private rehabilitation rooms"
              className="aspect-[16/10] w-full object-cover"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E0D6] px-4 py-2.5 font-mono text-[11px] text-[#57534E]">
              <span>{SANMATI_CLINIC_INFO.addressLine1}, Hubballi</span>
              <span>Illustrative Interior Preview</span>
            </figcaption>
          </figure>

          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#14532D]">
              <Stethoscope className="h-3.5 w-3.5" aria-hidden="true" />
              <span>For Referring Hubballi Orthopaedic &amp; Spine Doctors</span>
            </div>
            <h2 className="font-serif text-[30px] font-medium leading-[1.12] text-[#1C1917] sm:text-[36px]">
              Structured post-operative &amp; conservative rehab partner
            </h2>
            <p className="text-[15.5px] leading-[1.7] text-[#57534E]">
              We coordinate closely with Hubballi–Dharwad orthopaedic surgeons, neurosurgeons, and
              general physicians on post-TKR, ACL reconstruction, post-fracture stiffness, and
              conservative disc-bulge protocols—respecting surgical precautions and sharing clear
              range-of-motion milestones.
            </p>

            <div className="rounded-xl border border-[#E5E0D6] bg-white p-5">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
                <div>
                  <div className="text-[14.5px] font-semibold text-[#1C1917]">
                    {SANMATI_CLINIC_INFO.fullAddress}
                  </div>
                  <div className="mt-1 font-mono text-[12px] text-[#57534E]">
                    Direct Clinic Desk: {SANMATI_CLINIC_INFO.phoneDisplay}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onBookWithConcern('Initial Physiotherapy Assessment')}
                className="inline-flex h-11 items-center gap-2 rounded-full bg-[#122B24] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#14532D]"
              >
                <span>Book an Assessment</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('aqua-therapy')}
                className="inline-flex h-11 items-center gap-2 rounded-full border border-[#D4E1DC] bg-white px-5 text-[14px] font-semibold text-[#122B24] transition-colors hover:bg-[#E7F0EC]"
              >
                <Award className="h-4 w-4 text-[#0D7490]" aria-hidden="true" />
                <span>Tour Indoor Aqua Therapy</span>
              </button>
              <a
                href={SANMATI_CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-1.5 font-mono text-[12.5px] text-[#14532D] hover:underline"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call Desk</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
