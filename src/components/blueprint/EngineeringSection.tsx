import { useState } from 'react';
import {
  INTERACTION_AND_UX_SPECS,
  RESPONSIVE_BREAKPOINTS,
  TECH_RECOMMENDATIONS,
} from '../../data/sanmatiBlueprint';
import type { TechCategory } from '../../types/designBlueprint';

const TECH_FILTERS: ('All' | TechCategory)[] = [
  'All',
  'HTML & CSS Only',
  'Client-Side JavaScript',
  'Frontend Prototype Demo',
  'Backend-Dependent',
];

export function EngineeringSection() {
  const [techFilter, setTechFilter] = useState<'All' | TechCategory>('All');

  const filteredTech =
    techFilter === 'All'
      ? TECH_RECOMMENDATIONS
      : TECH_RECOMMENDATIONS.filter((item) => item.category === techFilter);

  return (
    <section aria-labelledby="engineering-heading" className="space-y-12">
      {/* Header */}
      <div className="border-b border-[#E6E1D8] pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
          Deliverables 10, 11 & 12 · Interactions, Responsive Strategy & Technical Feasibility
        </p>
        <h1
          id="engineering-heading"
          className="mt-2 font-serif text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-[#1C1917] sm:text-[44px]"
        >
          Interactions, responsive design & build recommendations
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#57534E]">
          Practical engineering guide tailored to an MBBS student building a production-credible
          clinic website—explicitly separating zero-backend HTML/CSS & JS capabilities from
          frontend prototype demos and true backend clinic-management integrations.
        </p>
      </div>

      {/* 1. Interactions, Micro-UX, Forms & Accessibility */}
      <div className="space-y-4">
        <h2 className="font-serif text-[26px] font-medium text-[#1C1917]">
          01 · Interactions, Forms & Clinical Accessibility Spec
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {INTERACTION_AND_UX_SPECS.map((spec) => (
            <div
              key={spec.title}
              className="flex flex-col rounded-lg border border-[#E6E1D8] bg-white p-5"
            >
              <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#14532D]">
                {spec.category}
              </div>
              <h3 className="mt-1 font-sans text-[16px] font-semibold text-[#1C1917]">
                {spec.title}
              </h3>
              <p className="mt-2 text-[13.5px] leading-relaxed text-[#57534E]">{spec.behavior}</p>
              <div className="mt-auto border-t border-[#E6E1D8] pt-3 font-mono text-[11.5px] text-[#1C1917]">
                <span className="text-[#57534E]">Implementation: </span>
                {spec.implementationNote}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Responsive Strategy (Desktop, Tablet, Mobile) */}
      <div className="space-y-4">
        <div>
          <h2 className="font-serif text-[26px] font-medium text-[#1C1917]">
            02 · Responsive Breakpoint Strategy (Desktop · Tablet · Mobile)
          </h2>
          <p className="mt-1 text-[14px] text-[#57534E]">
            Over 75% of local Hubballi clinic searches happen on Android smartphones—every layout
            prioritizes thumb-reachable Call and WhatsApp conversion without hiding clinical depth.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {RESPONSIVE_BREAKPOINTS.map((bp) => (
            <div
              key={bp.device}
              className="flex flex-col rounded-lg border border-[#E6E1D8] bg-white p-5"
            >
              <div className="flex items-baseline justify-between border-b border-[#E6E1D8] pb-3">
                <h3 className="font-serif text-[22px] font-medium text-[#1C1917]">{bp.device}</h3>
                <span className="font-mono text-[11.5px] text-[#14532D]">{bp.viewportRange}</span>
              </div>
              <dl className="mt-4 space-y-3 text-[13.5px]">
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#57534E]">
                    Grid & Layout
                  </dt>
                  <dd className="mt-0.5 text-[#1C1917]">{bp.gridSystem}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#57534E]">
                    Navigation
                  </dt>
                  <dd className="mt-0.5 text-[#57534E]">{bp.navigationBehavior}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#57534E]">
                    Typography Scale
                  </dt>
                  <dd className="mt-0.5 text-[#57534E]">{bp.typographyAdjustment}</dd>
                </div>
                <div className="border-t border-[#E6E1D8] pt-3">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0D7490]">
                    Conversion Priority
                  </dt>
                  <dd className="mt-0.5 text-[#1C1917]">{bp.conversionFocus}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Technical Implementation & Feasibility Matrix */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-[26px] font-medium text-[#1C1917]">
              03 · Technical Feasibility & Build Layer Matrix
            </h2>
            <p className="mt-1 text-[14px] text-[#57534E]">
              Clear engineering separation between pure HTML/CSS, client-side JavaScript, frontend
              prototype demos, and true backend integrations.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {TECH_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setTechFilter(cat)}
                className={`rounded px-2.5 py-1.5 text-[12px] font-medium transition-colors ${
                  techFilter === cat
                    ? 'bg-[#14532D] text-white'
                    : 'border border-[#E6E1D8] bg-white text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-[#E6E1D8] rounded-lg border border-[#E6E1D8] bg-white">
          {filteredTech.map((row) => (
            <div
              key={row.feature}
              className="grid gap-4 p-5 lg:grid-cols-[240px_1fr_1fr]"
            >
              <div>
                <div
                  className={`font-mono text-[11px] font-semibold uppercase tracking-[0.12em] ${
                    row.category === 'Backend-Dependent'
                      ? 'text-[#9A3412]'
                      : row.category === 'Frontend Prototype Demo'
                        ? 'text-[#0D7490]'
                        : 'text-[#14532D]'
                  }`}
                >
                  {row.category} · {row.complexity} Effort
                </div>
                <h3 className="mt-1 font-sans text-[15px] font-semibold text-[#1C1917]">
                  {row.feature}
                </h3>
              </div>

              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#57534E]">
                  Recommended Student Project Build
                </div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#1C1917]">
                  {row.studentBuildAdvice}
                </p>
              </div>

              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#57534E]">
                  Live Clinic Production Upgrade Path
                </div>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#57534E]">
                  {row.productionUpgradePath}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
