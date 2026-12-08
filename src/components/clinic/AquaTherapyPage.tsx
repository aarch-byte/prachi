import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  MessageCircle,
  Phone,
  Printer,
  Share2,
  ShieldCheck,
  Waves,
} from 'lucide-react';
import { useClinicLanguage } from '../../context/ClinicLanguageContext';
import {
  AQUA_SCROLL_CHAPTERS,
  CLINIC_IMAGES,
  SANMATI_CLINIC_INFO,
} from '../../data/sanmatiClinicData';
import {
  buildFamilyVisitShareUrl,
  buildSanmatiWhatsAppUrl,
  type ClinicPageId,
} from '../../utils/clinicHelpers';

interface AquaTherapyPageProps {
  onNavigate: (page: ClinicPageId, slug?: string) => void;
  onBookWithConcern: (concern: string) => void;
}

const AQUA_CONDITIONS = [
  {
    title: 'Knee & Hip Osteoarthritis',
    detail:
      'Allows painful arthritic joints to bend, walk, and strengthen without bone-on-bone gravitational compression.',
  },
  {
    title: 'Post-Total Knee Replacement (TKR) & ACL',
    detail:
      'Once surgical sutures heal and clearance is given, warm water accelerates range-of-motion recovery and calms swelling.',
  },
  {
    title: 'Lumbar Slip Disc & Chronic Sciatica',
    detail:
      'Vertical buoyancy gently decompresses lumbar segments so core stability and walking tolerance can be rebuilt safely.',
  },
  {
    title: 'Senior Balance & Neurological Gait',
    detail:
      'Water viscosity slows sudden slips and provides a fearless 360-degree supportive cushion during balance retraining.',
  },
];

const AQUA_FAQS = [
  {
    q: 'Do I need to know how to swim for Indoor Aqua Therapy?',
    a: 'No swimming ability is ever needed. All rehabilitation exercises are conducted standing upright at safe clinical depth with sturdy stainless steel handrails and direct physiotherapist supervision.',
  },
  {
    q: 'How is hydrotherapy different from regular swimming?',
    a: 'Aqua therapy is targeted medical rehabilitation—not lap swimming. Dr. Harsha Yalgi prescribes specific gait, joint-flexion, balance, and resistance movements tailored to your diagnosis and MRI/X-ray findings.',
  },
  {
    q: 'When can I start Aqua Therapy after knee or spine surgery?',
    a: 'Typically once your surgical incision is completely closed and healed and your orthopaedic surgeon approves water immersion. We conduct a mandatory land screening first.',
  },
  {
    q: 'What should I pack for my Keshwapur pool session?',
    a: 'Bring clean nylon/synthetic swimwear or light athletic shorts and T-shirt, a dry towel, non-slip sandals, drinking water, and any recent clinical reports.',
  },
];

export function AquaTherapyPage({ onNavigate, onBookWithConcern }: AquaTherapyPageProps) {
  const { lang, t } = useClinicLanguage();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="bg-[#FBF9F5] pt-16 sm:pt-[74px]">
      {/* Flagship Aquatic Hero */}
      <section className="relative overflow-hidden bg-[#102E38] py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            background:
              'radial-gradient(circle at 80% 25%, rgba(125,211,252,0.45), transparent 52%), radial-gradient(circle at 15% 85%, rgba(13,116,144,0.6), transparent 55%)',
          }}
        />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#7DD3FC]">
              <Waves className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {t(
                  'Hubballi’s Dedicated Indoor Hydrotherapy Facility',
                  'ಹುಬ್ಬಳ್ಳಿಯ ವಿಶೇಷ ಇಂಡೋರ್ ಅಕ್ವಾ ಥೆರಪಿ ಸೌಲಭ್ಯ',
                )}
              </span>
            </div>
            <h1 className="mt-3 font-serif text-[38px] font-normal leading-[1.12] tracking-[-0.025em] sm:text-[52px]">
              {lang === 'kn' ? (
                <>
                  <span className="text-[#BAE6FD]">ನೋವಿರುವ ಕೀಲುಗಳಿಗೆ</span> ನೀರಿನಲ್ಲಿ ಸುರಕ್ಷಿತ
                  ಚಿಕಿತ್ಸೆ.
                </>
              ) : (
                <>
                  <em className="italic text-[#BAE6FD]">Weightless</em>{' '}
                  <span className="font-sans font-semibold tracking-[-0.03em]">
                    recovery for painful joints.
                  </span>
                </>
              )}
            </h1>
            <p className="mt-4 max-w-xl text-[16.5px] leading-[1.68] text-[#E0F2FE]/88">
              {t(
                'When land exercise hurts too much, water becomes your strongest ally. Inside our private Keshwapur indoor pool, buoyancy offloads up to 70% of your body weight so you can walk, bend, and rebuild strength comfortably under physiotherapist supervision.',
                'ನೆಲದ ಮೇಲೆ ವ್ಯಾಯಾಮ ಮಾಡುವುದು ನೋವುಂಟುಮಾಡುವಾಗ ನೀರಿನ ತೇಲುವಿಕೆಯು ದೇಹದ 70% ವರೆಗೆ ತೂಕವನ್ನು ಹಗುರಗೊಳಿಸುತ್ತದೆ. ಕೇಶವಾಪುರದ ನಮ್ಮ ಖಾಸಗಿ ಇಂಡೋರ್ ಪೂಲ್‌ನಲ್ಲಿ ಫಿಸಿಯೋಥೆರಪಿಸ್ಟ್ ಮೇಲ್ವಿಚಾರಣೆಯಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ನಡೆಯಿರಿ ಮತ್ತು ಶಕ್ತಿ ಮರಳಿ ಪಡೆಯಿರಿ.',
              )}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onBookWithConcern('Indoor Aqua Therapy / Hydrotherapy Pool')}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[14.5px] font-semibold text-[#102E38] transition-colors hover:bg-[#E0F2FE]"
              >
                <span>Book Pool Screening</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <a
                href={buildSanmatiWhatsAppUrl({
                  service: 'Indoor Aqua Therapy & Hydrotherapy Pool Screening',
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 text-[14px] font-medium text-white transition-colors hover:bg-white/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#0A2028]">
            <img
              src={CLINIC_IMAGES.aquaPool}
              alt="Supervised indoor hydrotherapy pool rehabilitation session"
              className="aspect-[4/3] w-full object-cover"
            />
            <figcaption className="flex items-center justify-between border-t border-white/12 px-4 py-2.5 font-mono text-[11px] text-[#BAE6FD]/85">
              <span>Year-Round Indoor Pool · Keshwapur, Hubballi</span>
              <span>Illustrative Facility Visual</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Buoyancy Unloading Science Strip */}
      <section className="border-b border-[#E5E0D6] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D7490]">
              Clinical Biomechanics of Buoyancy
            </p>
            <h2 className="mt-2 font-serif text-[32px] font-normal leading-[1.1] text-[#1C1917] sm:text-[42px]">
              How immersion depth relieves <em className="italic text-[#0D7490]">joint load.</em>
            </h2>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AQUA_SCROLL_CHAPTERS.map((stage) => (
              <div
                key={stage.id}
                className="flex flex-col rounded-xl border border-[#DCE7EB] bg-[#F8FCFD] p-6"
              >
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0D7490]">
                  Stage {stage.stepNumber}
                </div>
                <div className="mt-3 font-mono text-[34px] font-semibold leading-none tabular-nums text-[#102E38]">
                  {stage.clinicalMetric}
                </div>
                <div className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#57534E]">
                  {stage.metricLabel}
                </div>
                <h3 className="mt-4 font-serif text-[20px] font-medium leading-snug text-[#1C1917]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#57534E]">
                  {stage.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Benefits Most + Safety & Checklist */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Ideal Conditions */}
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
              Primary Clinical Indications
            </p>
            <h2 className="mt-2 font-serif text-[30px] font-medium leading-[1.12] text-[#1C1917] sm:text-[38px]">
              Conditions that respond best to Indoor Aqua Therapy
            </h2>

            <div className="mt-7 divide-y divide-[#E5E0D6] border-y border-[#E5E0D6]">
              {AQUA_CONDITIONS.map((item) => (
                <div key={item.title} className="py-5">
                  <h3 className="font-sans text-[17px] font-semibold text-[#1C1917]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-relaxed text-[#57534E]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Non-Swimmer Safety & What to Bring */}
          <div className="space-y-6">
            <div className="rounded-2xl border border-[#C6DCE3] bg-white p-6 sm:p-8">
              <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#0D7490]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Non-Swimmer Safe Protocol</span>
              </div>
              <h3 className="mt-2 font-serif text-[25px] font-medium text-[#1C1917]">
                First-time visitor &amp; preparation checklist
              </h3>
              <ul className="mt-5 space-y-3.5 text-[14.5px] leading-relaxed text-[#57534E]">
                {[
                  'Mandatory land assessment by Dr. Harsha Yalgi before your first pool entry.',
                  'Zero swimming required—feet stay grounded at comfortable depth with handrail support.',
                  'Bring clean nylon/synthetic swimwear or light athletic shorts and T-shirt.',
                  'Pack a personal dry towel, non-slip footwear, and recent X-ray/MRI or discharge notes.',
                  'Private indoor setting shielded from rain, heat, and public pool crowds.',
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-[#0D7490]"
                      aria-hidden="true"
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#EFECE5] pt-5">
                <button
                  type="button"
                  onClick={() => onBookWithConcern('Indoor Aqua Therapy / Hydrotherapy Pool')}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#0D7490] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#0B6178]"
                >
                  <span>{t('Schedule Pre-Pool Evaluation', 'ಪೂಲ್ ತಪಾಸಣೆ ಬುಕ್ ಮಾಡಿ')}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={buildFamilyVisitShareUrl(lang)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-[#C6DCE3] bg-[#F4FAFC] px-4 text-[13.5px] font-semibold text-[#102E38] transition-colors hover:bg-[#E0F2FE]"
                >
                  <Share2 className="h-3.5 w-3.5 text-[#0D7490]" aria-hidden="true" />
                  <span>{t('Share Checklist on WhatsApp', 'ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಹಂಚಿ')}</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print inline-flex h-11 items-center gap-2 rounded-full border border-[#E5E0D6] px-4 text-[13.5px] font-medium text-[#57534E] transition-colors hover:border-[#122B24] hover:text-[#122B24]"
                >
                  <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t('Print Checklist', 'ಪ್ರಿಂಟ್ ಮಾಡಿ')}</span>
                </button>
                <a
                  href={SANMATI_CLINIC_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 font-mono text-[12.5px] font-medium text-[#122B24] hover:underline"
                >
                  <Phone className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>{SANMATI_CLINIC_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>

            <div className="rounded-xl border border-[#E5E0D6] bg-[#E7F0EC]/70 p-5">
              <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#14532D]">
                Combined Care Advantage
              </div>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[#1C1917]">
                Many knee-arthritis and back-pain patients pair Indoor Aqua Therapy with{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'physiotherapy')}
                  className="font-semibold text-[#14532D] underline underline-offset-2"
                >
                  manual physiotherapy
                </button>{' '}
                and{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('services', 'therapeutic-diet')}
                  className="font-semibold text-[#14532D] underline underline-offset-2"
                >
                  therapeutic diet planning
                </button>{' '}
                for lasting joint relief.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Aqua Therapy FAQs */}
      <section className="border-t border-[#E5E0D6] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[920px] px-4 sm:px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D7490]">
            Aqua Therapy Questions
          </p>
          <h2 className="mt-2 font-serif text-[30px] font-medium text-[#1C1917] sm:text-[36px]">
            Everything patients &amp; families ask before stepping in
          </h2>

          <div className="mt-8 divide-y divide-[#E5E0D6] border-y border-[#E5E0D6]">
            {AQUA_FAQS.map((item, idx) => {
              const expanded = openFaq === idx;
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(expanded ? null : idx)}
                    aria-expanded={expanded}
                    className="flex w-full items-center justify-between gap-4 py-4.5 text-left text-[16px] font-semibold text-[#1C1917]"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#0D7490] transition-transform duration-200 ${
                        expanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {expanded && (
                    <p className="pb-5 text-[15px] leading-relaxed text-[#57534E]">{item.a}</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
