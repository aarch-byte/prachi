import { ArrowRight, ExternalLink, MapPin, MessageCircle, Phone, Play, Share2, Star } from 'lucide-react';
import { useClinicLanguage } from '../../context/ClinicLanguageContext';
import {
  CLINIC_IMAGES,
  PATIENT_STORIES,
  SANMATI_CLINIC_INFO,
  SANMATI_SERVICES,
  YOUTUBE_EDUCATION_TRACKS,
} from '../../data/sanmatiClinicData';
import {
  buildFamilyVisitShareUrl,
  buildSanmatiWhatsAppUrl,
  type ClinicPageId,
} from '../../utils/clinicHelpers';
import { SignatureHero } from './SignatureHero';
import { SignatureAquaScroll } from './SignatureAquaScroll';
import { SignatureBodyExplorer } from './SignatureBodyExplorer';
import { ServiceCard } from './ServiceCard';

interface HomePageProps {
  onNavigate: (page: ClinicPageId, slug?: string) => void;
  onBookWithConcern: (concern: string) => void;
}

export function HomePage({ onNavigate, onBookWithConcern }: HomePageProps) {
  const { lang, t } = useClinicLanguage();
  return (
    <div>
      {/* SIGNATURE ANIMATION #1: Waterline & Kinetic Spine Alignment Hero */}
      <SignatureHero onNavigate={onNavigate} />

      {/* Verified Local Clinical Trust Ledger (4 Crisp Tabular Figures) */}
      <section aria-label="Clinic credentials summary" className="border-b border-[#E5E0D6] bg-[#FBF9F5]">
        <div className="mx-auto grid max-w-[1280px] grid-cols-2 gap-6 px-4 py-10 sm:px-6 lg:grid-cols-4">
          {[
            {
              figure: t(SANMATI_CLINIC_INFO.yearsActive, '10+ ವರ್ಷಗಳು'),
              label: t('Clinical practice in Keshwapur, Hubballi', 'ಕೇಶವಾಪುರ, ಹುಬ್ಬಳ್ಳಿಯಲ್ಲಿ ಚಿಕಿತ್ಸಾ ಅನುಭವ'),
            },
            {
              figure: `${SANMATI_CLINIC_INFO.rating} / 5`,
              label: t(
                `Rated across ${SANMATI_CLINIC_INFO.reviewCount} local patient reviews`,
                `${SANMATI_CLINIC_INFO.reviewCount} ಸ್ಥಳೀಯ ರೋಗಿಗಳ ವಿಮರ್ಶೆ`,
              ),
            },
            {
              figure: t('Indoor Pool', 'ಇಂಡೋರ್ ಪೂಲ್'),
              label: t('Dedicated supervised Aqua Therapy facility', 'ಮೇಲ್ವಿಚಾರಣೆಯ ಅಕ್ವಾ ಥೆರಪಿ ಸೌಲಭ್ಯ'),
            },
            {
              figure: SANMATI_CLINIC_INFO.credentials,
              label: t(`Led by ${SANMATI_CLINIC_INFO.leadClinician}`, 'ಡಾ. ಹರ್ಷ ಭರತರಾಜ್ ಯಲಗಿ ನೇತೃತ್ವ'),
            },
          ].map((stat) => (
            <div key={stat.label} className="border-t border-[#D8D2C6] pt-3.5">
              <div className="font-mono text-[24px] font-semibold tracking-[-0.02em] tabular-nums text-[#14532D] sm:text-[28px]">
                {stat.figure}
              </div>
              <div className="mt-1 text-[13.5px] leading-snug text-[#57534E]">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Bodyset-Inspired 50/50 Editorial Brand Split ("This is Sanmati.") */}
      <section aria-labelledby="about-split-heading" className="bg-white">
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-24">
          <div className="max-w-xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
              {t('Keshwapur’s Rehabilitation Studio', 'ಕೇಶವಾಪುರದ ಪುನರ್ವಸತಿ ಚಿಕಿತ್ಸಾಲಯ')}
            </p>
            <h2
              id="about-split-heading"
              className="mt-3 font-serif text-[36px] font-normal leading-[1.12] tracking-[-0.02em] text-[#1C1917] sm:text-[50px]"
            >
              {lang === 'kn' ? (
                <span>
                  ಇದು <span className="font-semibold text-[#14532D]">ಸನ್ಮತಿ ಕ್ಲಿನಿಕ್.</span>
                </span>
              ) : (
                <>
                  <em className="italic text-[#14532D]">This is</em>{' '}
                  <span className="font-sans font-semibold tracking-[-0.025em]">Sanmati.</span>
                </>
              )}
            </h2>
            <div className="mt-6 space-y-4 text-[16.5px] leading-[1.7] text-[#57534E]">
              <p>
                Chronic back pain, arthritic knees, or a stiff shoulder shouldn’t quietly shrink your
                daily world. At Sanmati Physiotherapy Clinic, we take the time to diagnose why pain
                keeps returning—and build a calm, structured path back to confident movement.
              </p>
              <p>
                Founded by{' '}
                <strong className="font-semibold text-[#1C1917]">
                  Dr. Harsha Bharatraj Yalgi (BPT, MHM)
                </strong>{' '}
                in Shanti Nagar, Keshwapur, our practice unites evidence-based manual physiotherapy,
                chiropractic mobilization, acupuncture, therapeutic nutrition, and Hubballi’s rare
                indoor hydrotherapy pool under one roof.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#122B24] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#14532D]"
              >
                <span>Meet Dr. Harsha Yalgi</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="text-[14px] font-semibold text-[#14532D] underline-offset-4 hover:underline"
              >
                View all 6 modalities
              </button>
            </div>
          </div>

          <figure className="overflow-hidden rounded-2xl border border-[#E5E0D6] bg-[#FBF9F5]">
            <img
              src={CLINIC_IMAGES.clinicInterior}
              alt="Sunlit modern physiotherapy clinic reception and private rehabilitation bays"
              className="aspect-[16/11] w-full object-cover"
            />
            <figcaption className="flex items-center justify-between border-t border-[#E5E0D6] px-4 py-2.5 font-mono text-[11px] text-[#57534E]">
              <span>Plot No. 9, Shanti Nagar, Keshwapur, Hubballi</span>
              <span>Illustrative Studio Preview</span>
            </figcaption>
          </figure>
        </div>
      </section>

      {/* 6 Core Services Visual Showcase Grid (Bodyset-Calibre Restraint & Rhythm) */}
      <section
        aria-labelledby="services-grid-heading"
        className="border-t border-[#E5E0D6] bg-[#FBF9F5] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4 pb-12">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
                {t('Comprehensive Non-Surgical Care', 'ಸಮಗ್ರ ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಿಲ್ಲದ ಚಿಕಿತ್ಸೆ')}
              </p>
              <h2
                id="services-grid-heading"
                className="mt-2 font-serif text-[34px] font-normal leading-[1.12] tracking-[-0.02em] text-[#1C1917] sm:text-[48px]"
              >
                {lang === 'kn' ? (
                  <span>
                    ನಮ್ಮ <span className="font-semibold text-[#14532D]">ಚಿಕಿತ್ಸಾ ಸೇವೆಗಳು.</span>
                  </span>
                ) : (
                  <>
                    <em className="italic text-[#14532D]">Explore</em>{' '}
                    <span className="font-sans font-semibold tracking-[-0.025em]">
                      our therapies.
                    </span>
                  </>
                )}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="group inline-flex items-center gap-1.5 text-[14.5px] font-semibold text-[#14532D] hover:underline"
            >
              <span>Compare all treatments</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SANMATI_SERVICES.map((service, index) => (
              <ServiceCard
                key={service.slug}
                service={service}
                index={index}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SIGNATURE ANIMATION #2: Scroll-Based Hydrotherapy Buoyancy Storytelling */}
      <SignatureAquaScroll onNavigate={onNavigate} />

      {/* SIGNATURE ANIMATION #3: Interactive Body-Zone Mobility & Care Pathway Explorer */}
      <SignatureBodyExplorer onNavigate={onNavigate} onBookWithConcern={onBookWithConcern} />

      {/* Lead Clinician Authority Split (Dr. Harsha Bharatraj Yalgi) */}
      <section
        aria-labelledby="clinician-spotlight-heading"
        className="border-t border-[#E5E0D6] bg-white py-20 sm:py-24"
      >
        <div className="mx-auto grid max-w-[1280px] items-center gap-10 px-4 sm:px-6 lg:grid-cols-[400px_1fr] lg:gap-16">
          <figure className="overflow-hidden rounded-2xl border border-[#E5E0D6] bg-[#FBF9F5]">
            <img
              src={CLINIC_IMAGES.doctorPortrait}
              alt="Illustrative portrait placeholder for Dr. Harsha Bharatraj Yalgi, BPT, MHM"
              loading="lazy"
              className="aspect-[3/4] w-full object-cover object-top"
            />
            <figcaption className="border-t border-[#E5E0D6] px-4 py-3 font-mono text-[11px] text-[#57534E]">
              Lead Clinician Portrait Placeholder · Replace with Dr. Harsha Yalgi’s clinic photo
            </figcaption>
          </figure>

          <div className="space-y-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
                Founder & Lead Physiotherapist
              </p>
              <h2
                id="clinician-spotlight-heading"
                className="mt-2 font-serif text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-[#1C1917] sm:text-[44px]"
              >
                {SANMATI_CLINIC_INFO.leadClinician}{' '}
                <span className="font-mono text-[18px] font-normal text-[#0D7490]">
                  ({SANMATI_CLINIC_INFO.credentials})
                </span>
              </h2>
            </div>

            <p className="max-w-2xl text-[16.5px] leading-[1.7] text-[#57534E]">
              Combining a Bachelor of Physiotherapy (BPT) with a Master’s in Hospital Management
              (MHM), Dr. Harsha Yalgi has built Sanmati around unhurried, plain-language clinical
              reasoning—ensuring every patient and family member understands the diagnosis, expected
              recovery timeline, and home exercise plan.
            </p>

            {/* 3-Step Clinical Philosophy Ledger */}
            <div className="grid gap-5 border-t border-[#E5E0D6] pt-6 sm:grid-cols-3">
              {[
                {
                  step: '01 · Diagnose',
                  desc: 'Thorough orthopaedic movement exam and scan review before touching a joint.',
                },
                {
                  step: '02 · Restore',
                  desc: 'Targeted manual therapy, spine mobilization, or supervised indoor aqua rehab.',
                },
                {
                  step: '03 · Sustain',
                  desc: 'Practical home routines, video guidance, and joint-friendly diet habits.',
                },
              ].map((item) => (
                <div key={item.step}>
                  <div className="font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#14532D]">
                    {item.step}
                  </div>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#57534E]">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="group inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#14532D] hover:underline"
              >
                <span>Read full clinic story & credentials</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Recovery Stories & YouTube Education Band */}
      <section
        aria-labelledby="stories-heading"
        className="border-t border-[#E5E0D6] bg-[#E7F0EC]/75 py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1280px] space-y-16 px-4 sm:px-6">
          {/* Patient Stories */}
          <div>
            <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
                  Local Hubballi Trust · {SANMATI_CLINIC_INFO.rating}★ ({SANMATI_CLINIC_INFO.reviewCount}{' '}
                  Reviews)
                </p>
                <h2
                  id="stories-heading"
                  className="mt-2 font-serif text-[32px] font-normal leading-[1.1] text-[#1C1917] sm:text-[44px]"
                >
                  Real recovery <em className="italic text-[#14532D]">stories.</em>
                </h2>
              </div>
              <div className="flex items-center gap-2 font-mono text-[12px] text-[#57534E]">
                <Star className="h-4 w-4 fill-[#D97706] text-[#D97706]" aria-hidden="true" />
                <span>{SANMATI_CLINIC_INFO.reviewSource}</span>
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {PATIENT_STORIES.map((story) => (
                <blockquote
                  key={story.condition}
                  className="flex flex-col rounded-xl border border-[#D4E1DC] bg-white p-6"
                >
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0D7490]">
                    {story.condition}
                  </div>
                  <p className="mt-3 flex-1 text-[15px] leading-[1.68] text-[#1C1917]">
                    “{story.quote}”
                  </p>
                  <footer className="mt-5 border-t border-[#EFECE5] pt-3.5">
                    <div className="text-[13px] font-semibold text-[#14532D]">{story.outcome}</div>
                    <div className="mt-0.5 font-mono text-[11px] text-[#57534E]">
                      {story.attribution}
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* YouTube Patient Education Preview */}
          <div className="rounded-2xl border border-[#D4E1DC] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D6] pb-6">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D7490]">
                  Patient Education · {SANMATI_CLINIC_INFO.youtubeHandle}
                </p>
                <h3 className="mt-1.5 font-serif text-[26px] font-medium text-[#1C1917] sm:text-[32px]">
                  Guided home exercises from our clinic YouTube channel
                </h3>
              </div>
              <a
                href={SANMATI_CLINIC_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#14532D] hover:underline"
              >
                <span>Open YouTube Channel</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {YOUTUBE_EDUCATION_TRACKS.map((track) => (
                <a
                  key={track.title}
                  href={SANMATI_CLINIC_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col rounded-xl border border-[#E5E0D6] bg-[#FBF9F5] p-4 transition-colors hover:border-[#14532D]"
                >
                  <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0D7490]">
                    <span>{track.category}</span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#122B24] text-white transition-transform duration-200 group-hover:scale-105">
                      <Play className="h-3 w-3 fill-current" aria-hidden="true" />
                    </span>
                  </div>
                  <h4 className="mt-3 font-sans text-[15px] font-semibold leading-snug text-[#1C1917] group-hover:text-[#14532D]">
                    {track.title}
                  </h4>
                  <p className="mt-2 text-[13px] leading-relaxed text-[#57534E]">{track.summary}</p>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final Full-Bleed Keshwapur Conversion Band */}
      <section aria-labelledby="final-cta-heading" className="bg-[#14532D] py-16 text-white sm:py-20">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A7D7C5]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{SANMATI_CLINIC_INFO.fullAddress}</span>
            </div>
            <h2
              id="final-cta-heading"
              className="mt-3 font-serif text-[32px] font-normal leading-[1.16] sm:text-[42px]"
            >
              {lang === 'kn' ? (
                <>
                  ಹುಬ್ಬಳ್ಳಿಯಲ್ಲಿ ನಿಮ್ಮ <span className="text-[#CBEAE0]">ನೋವುಮುಕ್ತ ಚಿಕಿತ್ಸೆ</span>{' '}
                  ಇಂದೇ ಪ್ರಾರಂಭಿಸಿ.
                </>
              ) : (
                <>
                  Ready to start your <em className="italic text-[#CBEAE0]">pain-free</em> recovery
                  in Hubballi?
                </>
              )}
            </h2>
            <p className="mt-2.5 text-[15.5px] text-[#E7F0EC]/90">
              {t(
                'Speak directly with our Keshwapur clinic desk to schedule a physiotherapy assessment or Indoor Aqua Therapy screening.',
                'ಫಿಸಿಯೋಥೆರಪಿ ತಪಾಸಣೆ ಅಥವಾ ಇಂಡೋರ್ ಅಕ್ವಾ ಥೆರಪಿಗಾಗಿ ನಮ್ಮ ಕೇಶವಾಪುರ ಕ್ಲಿನಿಕ್‌ನೊಂದಿಗೆ ನೇರವಾಗಿ ಮಾತನಾಡಿ.',
              )}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-[14.5px] font-semibold text-[#122B24] transition-colors hover:bg-[#E7F0EC]"
            >
              <span>{t('Book Appointment', 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ')}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <a
              href={buildSanmatiWhatsAppUrl({})}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/35 bg-white/10 px-6 text-[14.5px] font-medium text-white transition-colors hover:bg-white/20"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>{t('WhatsApp Clinic', 'ವಾಟ್ಸಾಪ್ ಸಂದೇಶ')}</span>
            </a>
            <a
              href={buildFamilyVisitShareUrl(lang)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-full border border-white/25 px-5 text-[13.5px] font-medium text-[#CBEAE0] transition-colors hover:bg-white/12 hover:text-white"
            >
              <Share2 className="h-4 w-4" aria-hidden="true" />
              <span>{t('Share with Family', 'ಕುಟುಂಬದೊಂದಿಗೆ ಹಂಚಿ')}</span>
            </a>
            <a
              href={SANMATI_CLINIC_INFO.phoneHref}
              className="inline-flex h-12 items-center gap-2 font-mono text-[13.5px] font-medium text-[#CBEAE0] hover:text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>{SANMATI_CLINIC_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
