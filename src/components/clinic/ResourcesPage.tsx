import { useState } from 'react';
import {
  ArrowRight,
  Camera,
  ChevronDown,
  ExternalLink,
  Play,
  Youtube,
} from 'lucide-react';
import {
  CLINIC_IMAGES,
  DOSSIER_DOCUMENTATION,
  GENERAL_FAQS,
  SANMATI_CLINIC_INFO,
  YOUTUBE_EDUCATION_TRACKS,
} from '../../data/sanmatiClinicData';
import type { ClinicPageId } from '../../utils/clinicHelpers';

interface ResourcesPageProps {
  onNavigate: (page: ClinicPageId, slug?: string) => void;
}

const GALLERY_ITEMS = [
  {
    src: CLINIC_IMAGES.hero,
    title: 'Active Physiotherapy & Shoulder Mobility',
    caption: 'Illustrative visual · Replace with Keshwapur manual rehab session photo',
  },
  {
    src: CLINIC_IMAGES.aquaPool,
    title: 'Supervised Indoor Aqua Therapy Pool',
    caption: 'Illustrative visual · Replace with actual Sanmati indoor pool photograph',
  },
  {
    src: CLINIC_IMAGES.spineCare,
    title: 'Spinal & Cervical Mobilization Care',
    caption: 'Illustrative visual · Replace with hands-on spine assessment photograph',
  },
  {
    src: CLINIC_IMAGES.clinicInterior,
    title: 'Private Clinical Bays & Reception',
    caption: 'Illustrative visual · Replace with Keshwapur clinic interior photograph',
  },
];

export function ResourcesPage({ onNavigate }: ResourcesPageProps) {
  const categories = ['All Topics', ...Array.from(new Set(YOUTUBE_EDUCATION_TRACKS.map((t) => t.category)))];
  const [selectedCategory, setSelectedCategory] = useState<string>('All Topics');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const visibleTracks =
    selectedCategory === 'All Topics'
      ? YOUTUBE_EDUCATION_TRACKS
      : YOUTUBE_EDUCATION_TRACKS.filter((t) => t.category === selectedCategory);

  return (
    <div className="bg-[#FBF9F5] pt-16 sm:pt-[74px]">
      {/* Page Hero */}
      <section className="border-b border-[#E5E0D6] bg-[#122B24] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7DD3FC]">
            Patient Education Hub · {SANMATI_CLINIC_INFO.youtubeHandle}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-[38px] font-normal leading-[1.06] tracking-[-0.025em] sm:text-[54px]">
            <em className="italic text-[#CBEAE0]">Videos,</em>{' '}
            <span className="font-sans font-semibold tracking-[-0.03em]">
              clinic gallery &amp; patient FAQs.
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.68] text-[#E7F0EC]/88">
            Practical home mobility guidance from {SANMATI_CLINIC_INFO.leadClinician}, preview
            visuals of our rehabilitation approach, and clear answers before your first visit to
            Keshwapur.
          </p>
        </div>
      </section>

      {/* Filterable YouTube Education Hub */}
      <section className="mx-auto max-w-[1280px] px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D6] pb-6">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D7490]">
              Official YouTube Channel
            </p>
            <h2 className="mt-1.5 font-serif text-[30px] font-medium text-[#1C1917] sm:text-[38px]">
              Guided rehabilitation videos
            </h2>
          </div>

          <a
            href={SANMATI_CLINIC_INFO.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-[#122B24] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#14532D]"
          >
            <Youtube className="h-4 w-4 text-[#FCA5A5]" aria-hidden="true" />
            <span>Visit {SANMATI_CLINIC_INFO.youtubeHandle}</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* Underline Category Filter Tabs (Zero-Pill Discipline) */}
        <div
          role="tablist"
          aria-label="Filter education videos by topic"
          className="mt-6 flex flex-wrap gap-6 border-b border-[#E5E0D6]"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative pb-3 text-[14px] font-medium transition-colors ${
                  active ? 'text-[#14532D]' : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {cat}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#14532D]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleTracks.map((track) => {
            const videoId = (track as { youtubeVideoId?: string }).youtubeVideoId;
            if (videoId) {
              return (
                <article
                  key={track.title}
                  className="flex flex-col overflow-hidden rounded-xl border border-[#E5E0D6] bg-white"
                >
                  <div className="aspect-video w-full bg-[#122B24]">
                    <iframe
                      title={track.title}
                      src={`https://www.youtube-nocookie.com/embed/${videoId}`}
                      loading="lazy"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4">
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0D7490]">
                      {track.category}
                    </span>
                    <h3 className="mt-2 font-sans text-[15.5px] font-semibold leading-snug text-[#1C1917]">
                      {track.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-[13px] leading-relaxed text-[#57534E]">
                      {track.summary}
                    </p>
                  </div>
                </article>
              );
            }
            return (
              <a
                key={track.title}
                href={SANMATI_CLINIC_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col rounded-xl border border-[#E5E0D6] bg-white p-5 transition-colors hover:border-[#14532D]"
              >
                <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0D7490]">
                  <span>{track.category}</span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#122B24] text-white transition-transform duration-200 group-hover:scale-105">
                    <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  </span>
                </div>
                <h3 className="mt-4 font-sans text-[16px] font-semibold leading-snug text-[#1C1917] group-hover:text-[#14532D]">
                  {track.title}
                </h3>
                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-[#57534E]">
                  {track.summary}
                </p>
                <div className="mt-4 border-t border-[#EFECE5] pt-3 font-mono text-[11px] text-[#57534E]">
                  {track.duration} · Watch on YouTube →
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Visual Gallery with Honest Illustrative Labeling */}
      <section className="border-y border-[#E5E0D6] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#14532D]">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clinic Visual Preview &amp; Real Photo Readiness</span>
            </div>
            <h2 className="mt-2 font-serif text-[30px] font-medium text-[#1C1917] sm:text-[38px]">
              Rehabilitation spaces &amp; care environment
            </h2>
            <p className="mt-2.5 text-[15px] leading-relaxed text-[#57534E]">
              The editorial photographs below are bespoke illustrative visuals styled to reflect
              Sanmati’s calm Keshwapur atmosphere. Before public clinic launch, swap these 5 local
              assets with authentic photographs captured at Plot No. 9, Shanti Nagar.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {GALLERY_ITEMS.map((item) => (
              <figure
                key={item.title}
                className="overflow-hidden rounded-xl border border-[#E5E0D6] bg-[#FBF9F5]"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <figcaption className="border-t border-[#E5E0D6] px-4 py-3">
                  <div className="text-[14.5px] font-semibold text-[#1C1917]">{item.title}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-[#57534E]">{item.caption}</div>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Transparent Photo Shoot Swap Note */}
          <div className="mt-8 rounded-xl border border-[#D4E1DC] bg-[#E7F0EC]/65 p-5 sm:p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#14532D]">
              6-Shot Real Clinic Photography Checklist
            </div>
            <ul className="mt-3 grid gap-2 text-[13.5px] leading-relaxed text-[#1C1917] sm:grid-cols-2">
              {DOSSIER_DOCUMENTATION.photoCollectionChecklist.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* General Patient FAQs */}
      <section className="mx-auto max-w-[920px] px-4 py-16 sm:px-6 sm:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
          First-Visit Guide
        </p>
        <h2 className="mt-2 font-serif text-[30px] font-medium text-[#1C1917] sm:text-[38px]">
          Frequently asked questions
        </h2>

        <div className="mt-8 divide-y divide-[#E5E0D6] border-y border-[#E5E0D6]">
          {GENERAL_FAQS.map((faq, idx) => {
            const expanded = openFaqIndex === idx;
            return (
              <div key={faq.q}>
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(expanded ? null : idx)}
                  aria-expanded={expanded}
                  className="flex w-full items-center justify-between gap-4 py-4.5 text-left text-[16px] font-semibold text-[#1C1917]"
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
                  <p className="pb-5 text-[15px] leading-relaxed text-[#57534E]">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#E5E0D6] bg-white p-6">
          <div>
            <div className="font-serif text-[22px] font-medium text-[#1C1917]">
              Still have a question about your pain or scan?
            </div>
            <p className="mt-1 text-[14px] text-[#57534E]">
              Reach out directly to our Keshwapur clinic desk for guidance.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#122B24] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#14532D]"
          >
            <span>Contact &amp; Book Visit</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
