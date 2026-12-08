import { useState } from 'react';
import { ArrowUpRight, ExternalLink, RotateCcw } from 'lucide-react';
import { COMPONENT_INSPIRATION_MAP } from '../../data/designReferences';
import type { RubricWeights } from '../../types/designBlueprint';
import { DEFAULT_DESIGN_WEIGHTS, type RankedReferenceSite } from '../../utils/designScoring';

interface TopFivePickSectionProps {
  rankedSites: RankedReferenceSite[];
  weights: RubricWeights;
  onChangeWeights: (next: RubricWeights) => void;
  onInspectSite: (site: RankedReferenceSite) => void;
}

const WEIGHT_FIELDS: { key: keyof RubricWeights; label: string; defaultVal: number }[] = [
  { key: 'industryRelevance', label: 'Industry Relevance', defaultVal: 25 },
  { key: 'visualDesign', label: 'Premium Visual Design', defaultVal: 20 },
  { key: 'uxUiQuality', label: 'UX/UI Quality', defaultVal: 20 },
  { key: 'architecture', label: 'Website Architecture', defaultVal: 15 },
  { key: 'functionality', label: 'Functionality & Interactions', defaultVal: 10 },
  { key: 'projectSuitability', label: 'Suitability for Project', defaultVal: 10 },
];

export function TopFivePickSection({
  rankedSites,
  weights,
  onChangeWeights,
  onInspectSite,
}: TopFivePickSectionProps) {
  const [showSliders, setShowSliders] = useState(false);

  const topFive = rankedSites.slice(0, 5);
  const primaryPick = rankedSites.find((s) => s.isPrimaryInspiration) ?? rankedSites[0];
  const totalWeight =
    weights.industryRelevance +
    weights.visualDesign +
    weights.uxUiQuality +
    weights.architecture +
    weights.functionality +
    weights.projectSuitability;

  const isCustomWeights = WEIGHT_FIELDS.some((f) => weights[f.key] !== f.defaultVal);

  const siteById = new Map(rankedSites.map((s) => [s.id, s]));

  return (
    <section aria-labelledby="top-five-heading" className="space-y-12">
      {/* Header */}
      <div className="border-b border-[#E6E1D8] pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
          Deliverables 03, 04 & 05 · Weighted Evaluation & Primary Selection
        </p>
        <h1
          id="top-five-heading"
          className="mt-2 font-serif text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-[#1C1917] sm:text-[44px]"
        >
          Weighted Top 5 shortlist & primary design inspiration
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#57534E]">
          Every one of the 18 live-audited websites was scored against the exact 6-criterion
          weighted rubric. Below is our ranked Top 5, a deep multi-page study of our #1 primary
          inspiration (<strong>Bodyset</strong>), and component-level secondary references for
          Sanmati’s indoor aqua therapy pool and Hubballi patient booking UX.
        </p>
      </div>

      {/* Weighted Scoring Matrix + Optional Sensitivity Sliders */}
      <div className="rounded-lg border border-[#E6E1D8] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E1D8] px-5 py-4">
          <div>
            <h2 className="font-serif text-[22px] font-medium text-[#1C1917]">
              Top 5 Weighted Rubric Matrix
            </h2>
            <p className="mt-0.5 font-mono text-[11.5px] text-[#57534E]">
              25% Relevance · 20% Visual · 20% UX/UI · 15% Architecture · 10% Interactions · 10%
              Suitability
            </p>
          </div>

          <div className="flex items-center gap-2">
            {isCustomWeights && (
              <button
                type="button"
                onClick={() => onChangeWeights(DEFAULT_DESIGN_WEIGHTS)}
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-[#E6E1D8] bg-[#FBF9F5] px-3 text-[12.5px] font-medium text-[#1C1917] hover:bg-[#EFECE5]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Weights</span>
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowSliders((prev) => !prev)}
              className="inline-flex h-9 items-center rounded-md border border-[#E6E1D8] bg-white px-3.5 text-[12.5px] font-medium text-[#14532D] hover:bg-[#EEF4F0]"
            >
              {showSliders ? 'Hide Weight Sliders' : 'Test Weight Sensitivity'}
            </button>
          </div>
        </div>

        {showSliders && (
          <div className="border-b border-[#E6E1D8] bg-[#FBF9F5] px-5 py-4">
            <div className="flex items-center justify-between font-mono text-[11.5px] text-[#57534E]">
              <span>Adjust weights to verify ranking stability across all 18 sites</span>
              <span className="tabular-nums text-[#1C1917]">
                Weight Sum: <strong>{totalWeight}</strong> (auto-normalized)
              </span>
            </div>
            <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WEIGHT_FIELDS.map((field) => (
                <label key={field.key} className="block">
                  <div className="flex items-center justify-between text-[12.5px] text-[#1C1917]">
                    <span>{field.label}</span>
                    <span className="font-mono font-medium tabular-nums text-[#14532D]">
                      {weights[field.key]}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={50}
                    step={5}
                    value={weights[field.key]}
                    onChange={(e) =>
                      onChangeWeights({
                        ...weights,
                        [field.key]: Number(e.target.value),
                      })
                    }
                    className="mt-1.5 w-full accent-[#14532D]"
                  />
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="overflow-x-auto">
          <table className="w-full min-w-[780px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E6E1D8] bg-[#F6F3EC] font-mono text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
                <th className="px-4 py-3">Rank</th>
                <th className="px-4 py-3">Reference Website</th>
                <th className="px-3 py-3 text-right">Rel. ({weights.industryRelevance}%)</th>
                <th className="px-3 py-3 text-right">Vis. ({weights.visualDesign}%)</th>
                <th className="px-3 py-3 text-right">UX ({weights.uxUiQuality}%)</th>
                <th className="px-3 py-3 text-right">Arch. ({weights.architecture}%)</th>
                <th className="px-3 py-3 text-right">Func. ({weights.functionality}%)</th>
                <th className="px-3 py-3 text-right">Suit. ({weights.projectSuitability}%)</th>
                <th className="px-4 py-3 text-right">Weighted</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E1D8]">
              {topFive.map((site) => (
                <tr
                  key={site.id}
                  className={site.rank === 1 ? 'bg-[#EEF4F0]/55' : 'hover:bg-[#FBF9F5]'}
                >
                  <td className="px-4 py-4 font-mono font-semibold tabular-nums text-[#14532D]">
                    #{site.rank}
                  </td>
                  <td className="px-4 py-4">
                    <button
                      type="button"
                      onClick={() => onInspectSite(site)}
                      className="font-medium text-[#1C1917] hover:text-[#14532D] hover:underline"
                    >
                      {site.name}
                    </button>
                    <div className="font-mono text-[11px] text-[#57534E]">
                      {site.country} · {site.specialty}
                    </div>
                  </td>
                  <td className="px-3 py-4 text-right font-mono tabular-nums text-[#1C1917]">
                    {site.scores.industryRelevance}
                  </td>
                  <td className="px-3 py-4 text-right font-mono tabular-nums text-[#1C1917]">
                    {site.scores.visualDesign}
                  </td>
                  <td className="px-3 py-4 text-right font-mono tabular-nums text-[#1C1917]">
                    {site.scores.uxUiQuality}
                  </td>
                  <td className="px-3 py-4 text-right font-mono tabular-nums text-[#1C1917]">
                    {site.scores.architecture}
                  </td>
                  <td className="px-3 py-4 text-right font-mono tabular-nums text-[#1C1917]">
                    {site.scores.functionality}
                  </td>
                  <td className="px-3 py-4 text-right font-mono tabular-nums text-[#1C1917]">
                    {site.scores.projectSuitability}
                  </td>
                  <td className="px-4 py-4 text-right font-mono text-[16px] font-semibold tabular-nums text-[#14532D]">
                    {site.weightedScore.toFixed(1)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Ranking Rationales List */}
        <div className="divide-y divide-[#E6E1D8] border-t border-[#E6E1D8]">
          {topFive.map((site) => (
            <div
              key={site.id}
              className="grid gap-3 px-5 py-4 sm:grid-cols-[200px_1fr_auto] sm:items-start"
            >
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#14532D]">
                  Rank #{site.rank} · {site.weightedScore.toFixed(1)}/100
                </div>
                <div className="mt-0.5 font-serif text-[18px] font-medium text-[#1C1917]">
                  {site.name}
                </div>
              </div>
              <p className="text-[13.5px] leading-relaxed text-[#57534E]">
                {site.rankingRationale ?? site.overallUxUi}
              </p>
              <button
                type="button"
                onClick={() => onInspectSite(site)}
                className="inline-flex items-center gap-1 whitespace-nowrap text-[13px] font-medium text-[#14532D] hover:underline"
              >
                <span>Open Audit</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* #1 Primary Design Inspiration Deep Visual Study */}
      <div className="overflow-hidden rounded-lg border border-[#E6E1D8] bg-white">
        <div className="border-b border-[#E6E1D8] bg-[#EEF4F0] px-6 py-5">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
                Primary Design Inspiration · Selected #1 Reference
              </p>
              <h2 className="mt-1 font-serif text-[28px] font-medium text-[#1C1917] sm:text-[32px]">
                {primaryPick.name} — Multi-Page Visual & Architectural Study
              </h2>
            </div>
            <a
              href={primaryPick.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] font-medium text-[#14532D] hover:underline"
            >
              <span>{primaryPick.url}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-[#1C1917]/85">
            {primaryPick.rankingRationale}
          </p>
        </div>

        {/* 3 Real Live Screenshots (Homepage + Services + Clinicians) */}
        <div className="grid gap-6 p-6 lg:grid-cols-3">
          {[
            {
              label: '01 · Homepage Hero & Trust',
              imagePath: primaryPick.screenshotPath,
              note: 'Uncluttered 4-link dark slate nav, direct phone pill, high-contrast teal Book CTA, expressive italic-serif + Inter headline, and 4.9★ Google social proof above the fold.',
            },
            ...(primaryPick.innerScreenshots ?? []).map((s, idx) => ({
              label: `0${idx + 2} · ${s.label}`,
              imagePath: s.imagePath,
              note: s.takeaway,
            })),
          ].map((shot) => (
            <figure key={shot.label} className="flex flex-col">
              <div className="overflow-hidden rounded-md border border-[#E6E1D8] bg-[#F4F1EA]">
                <img
                  src={shot.imagePath}
                  alt={shot.label}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#14532D]">
                  {shot.label}
                </div>
                <p className="mt-1 text-[13px] leading-relaxed text-[#57534E]">{shot.note}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Component-by-Component Secondary Reference Matrix */}
      <div className="space-y-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D7490]">
            Best-of-Breed Synthesis
          </p>
          <h2 className="mt-1 font-serif text-[26px] font-medium text-[#1C1917]">
            Component-level inspiration map for Sanmati Physiotherapy Clinic
          </h2>
          <p className="mt-1 text-[14px] text-[#57534E]">
            Because no single clinic website excels at both luxury MSK editorial design and heated
            hydrotherapy + Indian WhatsApp booking UX, we pair Bodyset’s visual language with five
            specialized live references.
          </p>
        </div>

        <div className="divide-y divide-[#E6E1D8] rounded-lg border border-[#E6E1D8] bg-white">
          {COMPONENT_INSPIRATION_MAP.map((item) => {
            const matched = siteById.get(item.referenceSiteId);
            return (
              <div
                key={item.component}
                className="grid gap-4 p-5 lg:grid-cols-[240px_1fr_1fr]"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#14532D]">
                    {item.referenceSiteName}
                  </div>
                  <h3 className="mt-1 font-sans text-[15px] font-semibold text-[#1C1917]">
                    {item.component}
                  </h3>
                  {matched && (
                    <button
                      type="button"
                      onClick={() => onInspectSite(matched)}
                      className="mt-2 inline-flex items-center gap-1 font-mono text-[11px] text-[#0D7490] hover:underline"
                    >
                      <span>View Live Screenshots</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div>
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#57534E]">
                    Adopted Live Pattern
                  </div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#57534E]">
                    {item.adoptedPattern}
                  </p>
                </div>

                <div>
                  <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#14532D]">
                    Sanmati Hubballi Adaptation
                  </div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#1C1917]">
                    {item.sanmatiAdaptation}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Real Inner-Page Evidence Strip from Secondary Picks */}
      <div className="rounded-lg border border-[#E6E1D8] bg-white p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534E]">
          Captured Inner-Page Architecture Evidence (Hydrotherapy, Condition Sidebar, Service Menu &
          Karnataka Contact)
        </p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: 'Sportsmed · Hydrotherapy',
              img: '/src/assets/references/sportsmed-hydro.jpg',
              caption: 'Pre-pool assessment + indoor aquatic visual hierarchy.',
            },
            {
              title: 'Complete Physio · Back Pain',
              img: '/src/assets/references/complete-physio-services.jpg',
              caption: 'Sticky booking sidebar + anatomical diagram + article TOC.',
            },
            {
              title: 'West 1 Health · Service Detail',
              img: '/src/assets/references/west1-service.jpg',
              caption: 'Sticky left "All Services" modality switcher.',
            },
            {
              title: 'Physiotattva · Contact (+91)',
              img: '/src/assets/references/physiotattva-contact.jpg',
              caption: 'Karnataka callback form + floating Call & WhatsApp triggers.',
            },
          ].map((ev) => (
            <figure key={ev.title}>
              <div className="overflow-hidden rounded border border-[#E6E1D8] bg-[#F4F1EA]">
                <img
                  src={ev.img}
                  alt={ev.title}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-2.5">
                <div className="font-mono text-[11px] font-medium text-[#1C1917]">{ev.title}</div>
                <div className="mt-0.5 text-[12.5px] leading-snug text-[#57534E]">{ev.caption}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
