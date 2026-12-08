import { ArrowLeftRight, ExternalLink, MapPin } from 'lucide-react';
import { useState } from 'react';
import type { BusinessRecord, TopTenDossier } from '../types/research';
import { WEBSITE_STATUS_META } from '../utils/researchScoring';

interface TopTenSectionProps {
  businesses: BusinessRecord[];
  dossiers: TopTenDossier[];
  onInspectBusiness: (business: BusinessRecord) => void;
}

export function TopTenSection({
  businesses,
  dossiers,
  onInspectBusiness,
}: TopTenSectionProps) {
  const [activeId, setActiveId] = useState<string>(dossiers[0]?.businessId ?? '');
  const [compareMode, setCompareMode] = useState(false);
  const [compareIdA, setCompareIdA] = useState<string>(dossiers[0]?.businessId ?? '');
  const [compareIdB, setCompareIdB] = useState<string>(dossiers[1]?.businessId ?? '');

  const byId = new Map(businesses.map((b) => [b.id, b]));
  const dossierById = new Map(dossiers.map((d) => [d.businessId, d]));

  const activeDossier = dossierById.get(activeId) ?? dossiers[0];
  const activeBusiness = byId.get(activeDossier.businessId);

  const compA = { dossier: dossierById.get(compareIdA), business: byId.get(compareIdA) };
  const compB = { dossier: dossierById.get(compareIdB), business: byId.get(compareIdB) };

  return (
    <div className="py-10 space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
            Shortlist Analysis · Categories A, B &amp; High-Impact C
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-stone-900">
            Top 10 Shortlisted Local Business Candidates
          </h1>
          <p className="text-sm text-stone-600 max-w-2xl">
            Detailed evaluation of the ten strongest Hubballi website-development opportunities,
            explicitly separating verified business records from proposed website features.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCompareMode((prev) => !prev)}
          aria-pressed={compareMode}
          className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 self-start md:self-auto ${
            compareMode
              ? 'bg-[#14532D] text-[#FBF9F5] border-[#14532D]'
              : 'bg-white text-stone-800 border-stone-300 hover:bg-stone-100'
          }`}
        >
          <ArrowLeftRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{compareMode ? 'Exit Side-by-Side' : 'Compare Two Candidates'}</span>
        </button>
      </div>

      {compareMode ? (
        /* Side-by-Side Comparison View */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white border border-stone-200 rounded-lg p-4">
            <div>
              <label
                htmlFor="compare-select-a"
                className="block text-xs font-mono uppercase tracking-wider text-stone-500 mb-1.5"
              >
                Candidate A
              </label>
              <select
                id="compare-select-a"
                value={compareIdA}
                onChange={(e) => setCompareIdA(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-300 rounded-md text-stone-900"
              >
                {dossiers.map((d) => {
                  const b = byId.get(d.businessId);
                  return (
                    <option key={d.businessId} value={d.businessId}>
                      #{d.rank} — {b?.name}
                    </option>
                  );
                })}
              </select>
            </div>
            <div>
              <label
                htmlFor="compare-select-b"
                className="block text-xs font-mono uppercase tracking-wider text-stone-500 mb-1.5"
              >
                Candidate B
              </label>
              <select
                id="compare-select-b"
                value={compareIdB}
                onChange={(e) => setCompareIdB(e.target.value)}
                className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-stone-300 rounded-md text-stone-900"
              >
                {dossiers.map((d) => {
                  const b = byId.get(d.businessId);
                  return (
                    <option key={d.businessId} value={d.businessId}>
                      #{d.rank} — {b?.name}
                    </option>
                  );
                })}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {[compA, compB].map((item, idx) => {
              if (!item.business || !item.dossier) return null;
              const { business, dossier } = item;
              return (
                <article
                  key={`${business.id}-${idx}`}
                  className="bg-white border border-stone-200 rounded-lg p-6 space-y-5 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="border-b border-stone-200 pb-3">
                      <div className="text-xs font-mono text-[#14532D]">
                        Shortlist #{dossier.rank} · {WEBSITE_STATUS_META[business.websiteStatus].shortLabel}
                      </div>
                      <h2 className="font-serif text-2xl font-medium text-stone-900 mt-1">
                        {business.name}
                      </h2>
                      <div className="text-xs text-stone-500 mt-0.5">
                        {business.locality}, {business.city} · {business.category}
                      </div>
                    </div>

                    <div className="space-y-3 text-sm text-stone-700 leading-relaxed">
                      <div>
                        <h3 className="font-sans text-xs font-mono uppercase tracking-wider text-stone-500 mb-1">
                          Differentiator
                        </h3>
                        <p>{dossier.differentiator}</p>
                      </div>
                      <div>
                        <h3 className="font-sans text-xs font-mono uppercase tracking-wider text-stone-500 mb-1">
                          Verified Digital Gap
                        </h3>
                        <p>{dossier.verifiedWebsiteAudit}</p>
                      </div>
                      <div>
                        <h3 className="font-sans text-xs font-mono uppercase tracking-wider text-stone-500 mb-1">
                          Proposed Pages ({dossier.proposedPagesAndFeatures.length})
                        </h3>
                        <ul className="list-disc pl-5 space-y-1">
                          {dossier.proposedPagesAndFeatures.map((p) => (
                            <li key={p.page}>{p.page}</li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h3 className="font-sans text-xs font-mono uppercase tracking-wider text-stone-500 mb-1">
                          Key Challenges
                        </h3>
                        <ul className="list-disc pl-5 space-y-1">
                          {dossier.developmentChallenges.map((c) => (
                            <li key={c}>{c}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-stone-200 flex items-center justify-between text-xs">
                    <span className="font-mono text-stone-500">{business.phone}</span>
                    <button
                      type="button"
                      onClick={() => onInspectBusiness(business)}
                      className="font-medium text-[#14532D] hover:underline"
                    >
                      Open Full Verification Record →
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      ) : (
        /* Master-Detail Dossier Reader */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Candidate Index Rail */}
          <aside className="lg:col-span-4 space-y-1.5" aria-label="Top 10 candidate index">
            {dossiers.map((d) => {
              const b = byId.get(d.businessId);
              if (!b) return null;
              const isSelected = d.businessId === activeDossier.businessId;
              return (
                <button
                  key={d.businessId}
                  type="button"
                  onClick={() => setActiveId(d.businessId)}
                  aria-current={isSelected ? 'true' : undefined}
                  className={`w-full text-left px-4 py-3.5 rounded-md border transition-colors ${
                    isSelected
                      ? 'bg-white border-[#14532D] text-stone-900'
                      : 'bg-transparent border-stone-200/80 text-stone-700 hover:bg-white/80 hover:border-stone-300'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-mono text-stone-500 tabular-nums">
                      {String(d.rank).padStart(2, '0')} · {WEBSITE_STATUS_META[b.websiteStatus].shortLabel}
                    </span>
                    {b.isTopFive && (
                      <span className="text-[11px] font-mono text-[#14532D] font-medium">
                        Top 5
                      </span>
                    )}
                  </div>
                  <div className="font-serif text-base font-medium text-stone-900 mt-0.5 leading-snug">
                    {b.name}
                  </div>
                  <div className="text-xs text-stone-500 mt-0.5">
                    {b.locality} · {b.category}
                  </div>
                </button>
              );
            })}
          </aside>

          {/* Active Editorial Dossier */}
          {activeBusiness && (
            <article className="lg:col-span-8 bg-white border border-stone-200 rounded-lg p-6 sm:p-8 space-y-8">
              {/* Dossier Header */}
              <header className="space-y-3 border-b border-stone-200 pb-6">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-stone-500">
                  <span className="text-[#14532D] font-medium">
                    Shortlist Candidate #{activeDossier.rank}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeBusiness.group}</span>
                  <span aria-hidden="true">·</span>
                  <span>{WEBSITE_STATUS_META[activeBusiness.websiteStatus].shortLabel}</span>
                </div>

                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
                  {activeBusiness.name}
                </h2>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-stone-600">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" aria-hidden="true" />
                    {activeBusiness.address}
                  </span>
                  <span className="font-mono">{activeBusiness.phone}</span>
                </div>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => onInspectBusiness(activeBusiness)}
                    className="text-xs font-medium text-[#14532D] hover:underline"
                  >
                    View Complete Authenticity Record &amp; Save Notes →
                  </button>
                </div>
              </header>

              {/* Editorial Narrative Sections */}
              <div className="space-y-6 text-sm sm:text-[15px] leading-relaxed text-stone-700 max-w-prose">
                <section className="space-y-1.5">
                  <h3 className="font-serif text-lg font-medium text-stone-900">
                    1. Business Introduction
                  </h3>
                  <p>{activeDossier.introduction}</p>
                </section>

                <section className="space-y-1.5">
                  <h3 className="font-serif text-lg font-medium text-stone-900">
                    2. Why This Business Is Interesting
                  </h3>
                  <p>{activeDossier.whyInteresting}</p>
                </section>

                <section className="space-y-1.5">
                  <h3 className="font-serif text-lg font-medium text-stone-900">
                    3. What Makes It Different from Local Competitors
                  </h3>
                  <p>{activeDossier.differentiator}</p>
                </section>

                <section className="space-y-1.5">
                  <h3 className="font-serif text-lg font-medium text-stone-900">
                    4. Verified Website Availability
                  </h3>
                  <p>{activeDossier.verifiedWebsiteAudit}</p>
                </section>

                <section className="space-y-1.5">
                  <h3 className="font-serif text-lg font-medium text-stone-900">
                    5. Why It Deserves a Dedicated Website
                  </h3>
                  <p>{activeDossier.whyItDeservesWebsite}</p>
                </section>
              </div>

              {/* Explicit Separation: Verified Business Facts vs Proposed Website Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-stone-200">
                <section className="space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-stone-500">
                    Verified Business Facts Only
                  </p>
                  <ul className="space-y-2 text-sm text-stone-700 list-disc pl-5">
                    {activeDossier.verifiedFactsSummary.map((fact) => (
                      <li key={fact}>{fact}</li>
                    ))}
                  </ul>
                </section>

                <section className="space-y-3">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#14532D]">
                    Proposed Website Pages &amp; Features
                  </p>
                  <ul className="space-y-2.5 text-sm text-stone-700">
                    {activeDossier.proposedPagesAndFeatures.map((item) => (
                      <li key={item.page} className="leading-snug">
                        <span className="font-semibold text-stone-900">{item.page}:</span>{' '}
                        {item.purpose}
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Challenges & Sources */}
              <div className="space-y-6 pt-4 border-t border-stone-200">
                <section className="space-y-2">
                  <h3 className="font-serif text-lg font-medium text-stone-900">
                    6. Potential Challenges in Developing Its Website
                  </h3>
                  <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-5">
                    {activeDossier.developmentChallenges.map((challenge) => (
                      <li key={challenge}>{challenge}</li>
                    ))}
                  </ul>
                </section>

                <section className="space-y-2">
                  <h3 className="font-serif text-lg font-medium text-stone-900">
                    7. Direct Verification Sources
                  </h3>
                  <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                    {activeBusiness.sources.map((src) => (
                      <a
                        key={src.label}
                        href={src.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#14532D] hover:underline"
                      >
                        <span>{src.label}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </section>
              </div>
            </article>
          )}
        </div>
      )}
    </div>
  );
}
