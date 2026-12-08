import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { HUBBALLI_EDITORIAL_IMAGES } from '../data/hubballiBusinesses';
import type { BusinessRecord, IndustryGroup } from '../types/research';
import { summarizeDirectoryStats, WEBSITE_STATUS_META } from '../utils/researchScoring';
import type { ActiveSection } from './TopBar';

interface OverviewSectionProps {
  businesses: BusinessRecord[];
  onNavigate: (section: ActiveSection) => void;
  onJumpToGroup: (group: IndustryGroup) => void;
  onInspectBusiness: (business: BusinessRecord) => void;
}

const INDUSTRY_GROUPS: { group: IndustryGroup; description: string }[] = [
  {
    group: 'Healthcare and Medical',
    description:
      'Independent clinics, hydrotherapy physiotherapy, dermatology, charitable blood banking, optometry, and Ayurveda across Keshwapur, Deshpande Nagar, Koppikar Road, and Vidyanagar.',
  },
  {
    group: 'Health-Tech and Medical Innovation',
    description:
      'Hospital furniture manufacturing, pediatric neurodevelopmental therapy, surgical visualization distributors, and university-incubated biotech ventures.',
  },
  {
    group: 'Social Enterprises and NGOs',
    description:
      'North Karnataka’s first dedicated palliative hospice, senior assisted-living homes, grassroots Old Hubli health NGOs, and women’s rehabilitation collectives.',
  },
  {
    group: 'Unique Creative and Manufacturing',
    description:
      'India’s BIS-authorized Khadi National Flag unit in Bengeri, wooden-ghani cold-pressed oil mills, electric farm machinery, and computer-vision nut sorters.',
  },
  {
    group: 'Other Innovative Local Businesses',
    description:
      'Independent book-and-boardgame cafés, artisanal pure-veg patisserie cafés, native millet stores, and KLE-CTIE deep-tech EV motor startups.',
  },
];

export function OverviewSection({
  businesses,
  onNavigate,
  onJumpToGroup,
  onInspectBusiness,
}: OverviewSectionProps) {
  const stats = summarizeDirectoryStats(businesses);
  const sanmati = businesses.find((b) => b.id === 'sanmati-physiotherapy');
  const ramila = businesses.find((b) => b.id === 'ramila-prashanti-mandir-hospice');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const markFailed = (key: string) => {
    setFailedImages((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Editorial Hero Split */}
      <section className="pt-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="text-xs font-mono tracking-widest uppercase text-stone-500">
                Field Study · Hubballi–Dharwad, Karnataka · MBBS Website Project
              </p>

              <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight leading-[1.12] text-stone-900">
                Underserved Local Businesses in Hubballi Ready for a Digital Foundation
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-stone-600 max-w-prose">
                A live-verified audit of {stats.total} currently operating organizations across
                Hubballi and Dharwad—prioritizing healthcare clinics, palliative care, public
                health, and distinctive local enterprises that operate without a dedicated official
                website.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('recommendation')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-[#FBF9F5] bg-[#14532D] rounded-md hover:bg-[#114224] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                >
                  <span>Read #1 Recommendation</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('directory')}
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-stone-800 border border-stone-300 rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D]"
                >
                  <span>Browse All {stats.total} Audited Entities</span>
                </button>
              </div>

              <p className="text-xs text-stone-500 leading-relaxed border-t border-stone-200 pt-4">
                Verification Discipline: Every organization below was cross-checked across official
                domains, Google listings, Justdial, Practo, IndiaMART, IAPC, MCA filings, and local
                press. Unverified fields are explicitly marked unavailable—zero fabricated records.
              </p>
            </div>
          </div>

          <figure className="lg:col-span-6 flex flex-col">
            <div className="flex-1 min-h-[280px] lg:min-h-[380px] rounded-lg overflow-hidden border border-stone-200 bg-stone-100">
              {!failedImages.hero ? (
                <img
                  src={HUBBALLI_EDITORIAL_IMAGES.heroStreetscape}
                  alt="Editorial streetscape of a tree-lined medical clinic avenue in Hubballi, Karnataka in morning light"
                  referrerPolicy="no-referrer"
                  onError={() => markFailed('hero')}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EBE6DF] to-[#F7F4EE]">
                  <span className="font-serif text-xl text-stone-800">
                    Hubballi Field Research Study
                  </span>
                  <span className="text-xs text-stone-500 mt-1">
                    Deshpande Nagar · Keshwapur · Vidyanagar · Navanagar · Bengeri
                  </span>
                </div>
              )}
            </div>
            <figcaption className="text-xs font-serif italic text-stone-500 mt-2.5">
              Fig. 1 — Illustrative editorial scene representing Hubballi’s tree-lined clinical and
              neighborhood corridors surveyed in this study.
            </figcaption>
          </figure>
        </div>

        {/* Full-Width Operational Summary Strip (4-column KPI strip below hero split) */}
        <div className="mt-10 border-y border-stone-200 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <div className="font-mono text-2xl sm:text-3xl font-medium text-stone-900 tabular-nums">
              {stats.total}
            </div>
            <div className="text-sm font-medium text-stone-800 mt-1">Verified Organizations</div>
            <div className="text-xs text-stone-500 mt-0.5">
              {stats.hubballiPrimaryCount} physically in Hubballi · {stats.total - stats.hubballiPrimaryCount} Dharwad twin-city
            </div>
          </div>

          <div>
            <div className="font-mono text-2xl sm:text-3xl font-medium text-[#14532D] tabular-nums">
              {stats.noWebsiteOrSocialOnly}
            </div>
            <div className="text-sm font-medium text-stone-800 mt-1">
              Cat A &amp; B Website Gaps
            </div>
            <div className="text-xs text-stone-500 mt-0.5">
              {stats.statusCounts.A} zero website · {stats.statusCounts.B} social media only
            </div>
          </div>

          <div>
            <div className="font-mono text-2xl sm:text-3xl font-medium text-[#92400E] tabular-nums">
              {stats.outdatedSites}
            </div>
            <div className="text-sm font-medium text-stone-800 mt-1">
              Cat C Outdated / Downtime
            </div>
            <div className="text-xs text-stone-500 mt-0.5">
              Secondary redesign opportunities (incl. KKGSS Bengeri)
            </div>
          </div>

          <div>
            <div className="font-mono text-2xl sm:text-3xl font-medium text-stone-900 tabular-nums">
              {stats.healthcareCount}
            </div>
            <div className="text-sm font-medium text-stone-800 mt-1">
              Medical &amp; Health-Linked
            </div>
            <div className="text-xs text-stone-500 mt-0.5">
              Clinics, hospice, blood bank, rehab &amp; preventive nutrition
            </div>
          </div>
        </div>
      </section>

      {/* Head-to-Head Spotlight: #1 vs #2 */}
      <section className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200 pb-4">
          <div className="space-y-1">
            <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
              01. Top Two Finalists
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
              A Razor-Close Clinical Choice: 92.25 vs. 91.75
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('scoring')}
            className="text-sm font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0 text-left"
          >
            Inspect full weighted rubric →
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Finalist #1 */}
          {sanmati && (
            <article className="bg-white border border-stone-200 rounded-lg overflow-hidden flex flex-col">
              <div className="aspect-[16/9] bg-stone-100 border-b border-stone-200 overflow-hidden">
                {!failedImages.sanmati ? (
                  <img
                    src={HUBBALLI_EDITORIAL_IMAGES.hydrotherapyConcept}
                    alt="Illustrative architectural photograph of a serene indoor therapeutic hydrotherapy rehabilitation pool"
                    referrerPolicy="no-referrer"
                    onError={() => markFailed('sanmati')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-stone-100 text-stone-500 text-sm">
                    Indoor Hydrotherapy Rehabilitation Concept
                  </div>
                )}
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 font-mono">
                    <span className="text-[#14532D] font-medium">Rank #1 · 92.25 / 100</span>
                    <span aria-hidden="true">·</span>
                    <span>{WEBSITE_STATUS_META[sanmati.websiteStatus].shortLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{sanmati.locality}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-stone-900">
                    {sanmati.name}
                  </h3>

                  <p className="text-sm text-stone-600 leading-relaxed">{sanmati.uniqueness}</p>

                  <p className="text-xs text-stone-500 italic">
                    Illustrative hydrotherapy visual — actual clinic photographs to be captured on
                    site with Dr. Harsha Yalgi’s permission.
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono text-stone-600 tabular-nums">
                    Lead: {sanmati.ownerOrFounder}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectBusiness(sanmati)}
                      className="text-xs font-medium text-stone-700 hover:text-stone-950 underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      Verification Record
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('recommendation')}
                      className="text-xs font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0"
                    >
                      Why #1 →
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Finalist #2 */}
          {ramila && (
            <article className="bg-white border border-stone-200 rounded-lg overflow-hidden flex flex-col">
              <div className="aspect-[16/9] bg-stone-100 border-b border-stone-200 overflow-hidden">
                {!failedImages.ramila ? (
                  <img
                    src={HUBBALLI_EDITORIAL_IMAGES.hospiceGardenConcept}
                    alt="Illustrative architectural photograph of a peaceful sunlit hospice garden courtyard and veranda in South India"
                    referrerPolicy="no-referrer"
                    onError={() => markFailed('ramila')}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-stone-100 text-stone-500 text-sm">
                    Palliative Care Courtyard Concept
                  </div>
                )}
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-stone-500 font-mono">
                    <span className="text-stone-800 font-medium">Rank #2 · 91.75 / 100</span>
                    <span aria-hidden="true">·</span>
                    <span>{WEBSITE_STATUS_META[ramila.websiteStatus].shortLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{ramila.locality}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-medium text-stone-900">
                    {ramila.name}
                  </h3>

                  <p className="text-sm text-stone-600 leading-relaxed">{ramila.uniqueness}</p>

                  <p className="text-xs text-stone-500 italic">
                    Illustrative courtyard visual — chosen to honor terminal-care patient privacy
                    and institutional consent protocols.
                  </p>
                </div>

                <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                  <span className="text-xs font-mono text-stone-600 tabular-nums">
                    30 Beds · Free Male &amp; Female Wards
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => onInspectBusiness(ramila)}
                      className="text-xs font-medium text-stone-700 hover:text-stone-950 underline underline-offset-4 whitespace-nowrap shrink-0"
                    >
                      Verification Record
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('top10')}
                      className="text-xs font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0"
                    >
                      Full Dossier →
                    </button>
                  </div>
                </div>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* Five Industry Groups Investigated */}
      <section className="space-y-6">
        <div className="border-b border-stone-200 pb-4">
          <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
            02. Sector Coverage
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900 mt-1">
            Five Industry Groups Audited Across Hubballi–Dharwad
          </h2>
        </div>

        <div className="divide-y divide-stone-200 border-b border-stone-200">
          {INDUSTRY_GROUPS.map((item, idx) => {
            const members = businesses.filter((b) => b.group === item.group);
            const gapCount = members.filter(
              (b) => b.websiteStatus === 'A' || b.websiteStatus === 'B' || b.websiteStatus === 'C'
            ).length;

            return (
              <div
                key={item.group}
                className="py-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
              >
                <div className="md:col-span-4">
                  <div className="text-xs font-mono text-stone-400">0{idx + 1}</div>
                  <h3 className="font-serif text-lg font-medium text-stone-900 mt-0.5">
                    {item.group}
                  </h3>
                </div>
                <p className="md:col-span-5 text-sm text-stone-600 leading-relaxed">
                  {item.description}
                </p>
                <div className="md:col-span-3 flex items-center md:justify-end justify-between gap-4">
                  <div className="text-xs font-mono text-stone-500 tabular-nums">
                    {members.length} audited · {gapCount} gap
                  </div>
                  <button
                    type="button"
                    onClick={() => onJumpToGroup(item.group)}
                    className="text-xs font-medium text-[#14532D] hover:underline whitespace-nowrap shrink-0"
                  >
                    Filter group →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
