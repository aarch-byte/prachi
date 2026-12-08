import { ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { useMemo, useState } from 'react';
import type {
  BusinessRecord,
  ScoringWeights,
  TopFiveEvaluation,
} from '../types/research';
import {
  DEFAULT_SCORING_WEIGHTS,
  normalizeWeights,
  rankTopFiveCandidates,
  WEBSITE_STATUS_META,
} from '../utils/researchScoring';

interface ScoringSectionProps {
  businesses: BusinessRecord[];
  evaluations: TopFiveEvaluation[];
  weights: ScoringWeights;
  onChangeWeights: (weights: ScoringWeights) => void;
  onInspectBusiness: (business: BusinessRecord) => void;
}

const CRITERIA_META: {
  key: keyof ScoringWeights;
  label: string;
  shortLabel: string;
  defaultPct: number;
}[] = [
  {
    key: 'digitalGap',
    label: 'No official website / digital presence gap',
    shortLabel: 'Digital Gap',
    defaultPct: 25,
  },
  {
    key: 'uniqueness',
    label: 'Uniqueness and innovation',
    shortLabel: 'Uniqueness',
    defaultPct: 20,
  },
  {
    key: 'webPotential',
    label: 'Website development potential',
    shortLabel: 'Web Potential',
    defaultPct: 20,
  },
  {
    key: 'businessBenefit',
    label: 'Potential benefit to the business',
    shortLabel: 'Biz Benefit',
    defaultPct: 15,
  },
  {
    key: 'mbbsRelevance',
    label: 'Relevance to MBBS background',
    shortLabel: 'MBBS Link',
    defaultPct: 10,
  },
  {
    key: 'infoAvailability',
    label: 'Availability of reliable info & photographs',
    shortLabel: 'Info & Media',
    defaultPct: 10,
  },
];

export function ScoringSection({
  businesses,
  evaluations,
  weights,
  onChangeWeights,
  onInspectBusiness,
}: ScoringSectionProps) {
  const [expandedId, setExpandedId] = useState<string>('');

  const byId = useMemo(() => new Map(businesses.map((b) => [b.id, b])), [businesses]);
  const evalById = useMemo(
    () => new Map(evaluations.map((e) => [e.businessId, e])),
    [evaluations]
  );

  const normalized = useMemo(() => normalizeWeights(weights), [weights]);
  const ranked = useMemo(
    () => rankTopFiveCandidates(evaluations, weights),
    [evaluations, weights]
  );

  const isDefault =
    weights.digitalGap === DEFAULT_SCORING_WEIGHTS.digitalGap &&
    weights.uniqueness === DEFAULT_SCORING_WEIGHTS.uniqueness &&
    weights.webPotential === DEFAULT_SCORING_WEIGHTS.webPotential &&
    weights.businessBenefit === DEFAULT_SCORING_WEIGHTS.businessBenefit &&
    weights.mbbsRelevance === DEFAULT_SCORING_WEIGHTS.mbbsRelevance &&
    weights.infoAvailability === DEFAULT_SCORING_WEIGHTS.infoAvailability;

  const updateSingleWeight = (key: keyof ScoringWeights, value: number) => {
    onChangeWeights({ ...weights, [key]: value });
  };

  return (
    <div className="py-10 space-y-10 pb-20">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-200 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
            Weighted Decision Model · Scale 0–10 per Criterion
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-stone-900">
            Top 5 Weighted Ranking &amp; Sensitivity Analysis
          </h1>
          <p className="text-sm text-stone-600 max-w-2xl">
            Ranked strictly using your six-criterion weighted rubric (25% / 20% / 20% / 15% / 10% /
            10%). Adjust the sensitivity sliders below to verify how shifts in MBBS priority or
            media availability affect the Top 5 order.
          </p>
        </div>

        {!isDefault && (
          <button
            type="button"
            onClick={() => onChangeWeights({ ...DEFAULT_SCORING_WEIGHTS })}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium text-stone-800 bg-white border border-stone-300 rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Reset to Default Rubric</span>
          </button>
        )}
      </div>

      {/* Main Weighted Comparison Matrix */}
      <section className="bg-white border border-stone-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-stone-200 bg-[#F7F4EE] text-xs font-mono text-stone-500">
                <th className="py-3.5 px-4 font-medium">Rank</th>
                <th className="py-3.5 px-4 font-medium">Candidate Business</th>
                {CRITERIA_META.map((c) => (
                  <th key={c.key} className="py-3.5 px-3 font-medium text-right whitespace-nowrap">
                    <div>{c.shortLabel}</div>
                    <div className="text-[11px] text-stone-400 tabular-nums">
                      ({normalized[c.key].toFixed(0)}%)
                    </div>
                  </th>
                ))}
                <th className="py-3.5 px-4 font-medium text-right whitespace-nowrap">
                  Weighted Total
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200 text-sm">
              {ranked.map((row) => {
                const business = byId.get(row.businessId);
                const evaluation = evalById.get(row.businessId);
                if (!business || !evaluation) return null;
                const isExpanded = expandedId === row.businessId;

                return (
                  <tr
                    key={row.businessId}
                    className={`transition-colors ${
                      row.rank === 1 ? 'bg-[#14532D]/[0.03]' : 'hover:bg-[#FBF9F5]'
                    }`}
                  >
                    <td className="py-4 px-4 font-mono text-sm font-medium text-stone-900 tabular-nums align-top">
                      #{row.rank}
                    </td>
                    <td className="py-4 px-4 min-w-[240px] align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <button
                            type="button"
                            onClick={() => onInspectBusiness(business)}
                            className="font-serif text-base font-medium text-stone-900 hover:text-[#14532D] text-left"
                          >
                            {business.name}
                          </button>
                          <div className="text-xs text-stone-500 mt-0.5">
                            {business.locality} · {WEBSITE_STATUS_META[business.websiteStatus].shortLabel}
                          </div>
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center gap-3">
                        <div className="flex-1 h-1.5 bg-stone-200 rounded-full overflow-hidden max-w-[180px]">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${
                              row.rank === 1 ? 'bg-[#14532D]' : 'bg-stone-500'
                            }`}
                            style={{ width: `${Math.min(100, row.weightedScore)}%` }}
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            setExpandedId(isExpanded ? '' : row.businessId)
                          }
                          aria-expanded={isExpanded}
                          className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 hover:text-[#14532D] whitespace-nowrap"
                        >
                          <span>{isExpanded ? 'Hide rationale' : 'Rationale'}</span>
                          {isExpanded ? (
                            <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="mt-4 pt-3 border-t border-stone-200 space-y-2 text-xs text-stone-600 leading-relaxed">
                          {CRITERIA_META.map((c) => (
                            <p key={c.key}>
                              <span className="font-semibold text-stone-800">{c.shortLabel}:</span>{' '}
                              {evaluation.rationale[c.key]}
                            </p>
                          ))}
                        </div>
                      )}
                    </td>
                    {CRITERIA_META.map((c) => (
                      <td
                        key={c.key}
                        className="py-4 px-3 text-right font-mono text-xs sm:text-sm text-stone-700 tabular-nums align-top"
                      >
                        <div>{row.scores[c.key].toFixed(1)}</div>
                        <div className="text-[11px] text-stone-400">
                          +{row.breakdown[c.key].toFixed(1)}
                        </div>
                      </td>
                    ))}
                    <td
                      data-testid={`score-${row.businessId}`}
                      className="py-4 px-4 text-right font-mono text-base font-medium tabular-nums align-top whitespace-nowrap"
                    >
                      <span className={row.rank === 1 ? 'text-[#14532D]' : 'text-stone-900'}>
                        {row.weightedScore.toFixed(2)}
                      </span>
                      <span className="text-xs text-stone-400"> / 100</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Sensitivity Sliders */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 space-y-3">
          <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
            Decision Sensitivity Lab
          </p>
          <h2 className="font-serif text-2xl font-medium text-stone-900">
            Test Your Personal Project Priorities
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Notice how closely #1 Sanmati Physiotherapy Clinic (92.25) and #2 Ramila Prashanti
            Mandir Hospice (91.75) sit under the default rubric. If you prioritize pure zero-website
            gap and palliative MBBS ethics over ease of photography and single-owner access, watch
            Ramila Prashanti Mandir overtake #1 in real time.
          </p>
          <div className="pt-2 text-xs font-mono text-stone-500">
            Current Leading Recommendation:{' '}
            <span data-testid="scoring-leader" className="text-[#14532D] font-medium">
              {byId.get(ranked[0]?.businessId ?? '')?.name} ({ranked[0]?.weightedScore.toFixed(2)})
            </span>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-stone-200 rounded-lg p-6 space-y-5">
          {CRITERIA_META.map((c) => (
            <div key={c.key} className="space-y-1.5">
              <div className="flex items-center justify-between gap-4 text-xs sm:text-sm">
                <label htmlFor={`weight-${c.key}`} className="font-medium text-stone-800">
                  {c.label}
                </label>
                <span className="font-mono text-xs text-stone-600 tabular-nums whitespace-nowrap">
                  Weight: {weights[c.key]} → Effective {normalized[c.key].toFixed(1)}%
                </span>
              </div>
              <input
                id={`weight-${c.key}`}
                type="range"
                min={0}
                max={50}
                step={5}
                value={weights[c.key]}
                onChange={(e) => updateSingleWeight(c.key, Number(e.target.value))}
                className="w-full accent-[#14532D] cursor-pointer"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
