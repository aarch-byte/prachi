import { useState } from 'react';
import { ArrowRight, CheckCircle2, Waves } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BODY_ZONE_PATHWAYS } from '../../data/sanmatiClinicData';
import type { ClinicPageId } from '../../utils/clinicHelpers';

interface SignatureBodyExplorerProps {
  onNavigate: (page: ClinicPageId, slug?: string) => void;
  onBookWithConcern: (concern: string) => void;
}

const EASE_CLINICAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SignatureBodyExplorer({
  onNavigate,
  onBookWithConcern,
}: SignatureBodyExplorerProps) {
  const [selectedId, setSelectedId] = useState(BODY_ZONE_PATHWAYS[2].id); // Default to Lower Back & Sciatica
  const prefersReduced = useReducedMotion();

  const activeZone =
    BODY_ZONE_PATHWAYS.find((zone) => zone.id === selectedId) ?? BODY_ZONE_PATHWAYS[0];

  return (
    <section aria-labelledby="body-explorer-heading" className="bg-[#FBF9F5] py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* Section Heading */}
        <div className="grid gap-6 pb-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
              Interactive Care Pathway Explorer
            </p>
            <h2
              id="body-explorer-heading"
              className="mt-2 font-serif text-[34px] font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1917] sm:text-[46px]"
            >
              Where does pain <em className="italic text-[#14532D]">hold you back?</em>
            </h2>
          </div>
          <p className="text-[16px] leading-relaxed text-[#57534E]">
            Select any body region on the movement figure or selector list to view common symptoms,
            Dr. Harsha Yalgi’s diagnostic focus, and the exact Sanmati therapies recommended for
            recovery.
          </p>
        </div>

        {/* Interactive Explorer Stage */}
        <div className="grid gap-8 rounded-2xl border border-[#E5E0D6] bg-white p-5 sm:p-8 lg:grid-cols-[360px_1fr] lg:gap-10">
          {/* Left Stage: Interactive Architectural Movement Silhouette + Zone Tabs */}
          <div className="flex flex-col items-center rounded-xl border border-[#E6ECE9] bg-[#F4F8F6] p-5">
            <div className="w-full font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#57534E]">
              Tap or Click a Clinical Landmark
            </div>

            <div className="relative my-3 w-[230px]">
              <svg
                viewBox="0 0 240 440"
                className="h-auto w-full"
                role="img"
                aria-label="Interactive human anatomical movement silhouette with five selectable physiotherapy zones"
              >
                {/* Architectural vertical equilibrium axis */}
                <line
                  x1="120"
                  y1="18"
                  x2="120"
                  y2="424"
                  stroke="#D3E0DB"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />

                {/* Refined Minimalist Human Movement Silhouette (Clinical architectural line art) */}
                <g
                  fill="#FFFFFF"
                  stroke="#9EB2AA"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  {/* Head & Neck */}
                  <circle cx="120" cy="48" r="24" />
                  <path d="M109 71 L109 94 L131 94 L131 71" />
                  {/* Shoulders & Torso */}
                  <path d="M74 108 C88 94, 152 94, 166 108 L156 218 C144 234, 96 234, 84 218 Z" />
                  {/* Left & Right Arms */}
                  <path d="M74 108 L54 182 L44 242 C43 249, 53 251, 56 244 L72 184 L82 142" />
                  <path d="M166 108 L186 182 L196 242 C197 249, 187 251, 184 244 L168 184 L158 142" />
                  {/* Pelvis & Legs */}
                  <path d="M84 218 L76 314 L74 402 C74 410, 92 410, 94 402 L104 316 L116 248 L124 248 L136 316 L146 402 C148 410, 166 410, 166 402 L164 314 L156 218" />
                </g>

                {/* Subtle central spinal alignment trace */}
                <path
                  d="M120 84 C116 122, 124 162, 120 206"
                  stroke="#14532D"
                  strokeOpacity="0.35"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                />

                {/* Animated Active Focus Beacon Gliding Smoothly to Selected Landmark */}
                <motion.g
                  animate={{ x: activeZone.cx, y: activeZone.cy }}
                  transition={{ duration: 0.45, ease: EASE_CLINICAL }}
                >
                  <circle
                    cx="0"
                    cy="0"
                    r="20"
                    fill="rgba(13, 116, 144, 0.14)"
                    className="animate-clinical-ripple"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="13"
                    fill="none"
                    stroke="#0D7490"
                    strokeWidth="1.6"
                  />
                </motion.g>

                {/* Clickable SVG Landmark Nodes */}
                {BODY_ZONE_PATHWAYS.map((zone) => {
                  const isSelected = zone.id === activeZone.id;
                  return (
                    <g
                      key={zone.id}
                      onClick={() => setSelectedId(zone.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${zone.label}`}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(zone.id);
                        }
                      }}
                    >
                      <circle cx={zone.cx} cy={zone.cy} r="18" fill="transparent" />
                      <circle
                        cx={zone.cx}
                        cy={zone.cy}
                        r={isSelected ? 7.5 : 5.5}
                        fill={isSelected ? '#14532D' : '#FFFFFF'}
                        stroke={isSelected ? '#FFFFFF' : '#14532D'}
                        strokeWidth="2"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Accessible Keyboard & Touch Zone Selector Buttons */}
            <div className="mt-2 flex w-full flex-wrap justify-center gap-1.5">
              {BODY_ZONE_PATHWAYS.map((zone) => {
                const isSelected = zone.id === activeZone.id;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setSelectedId(zone.id)}
                    aria-pressed={isSelected}
                    className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium transition-colors ${
                      isSelected
                        ? 'bg-[#14532D] text-white'
                        : 'border border-[#D7E2DD] bg-white text-[#57534E] hover:border-[#14532D] hover:text-[#1C1917]'
                    }`}
                  >
                    {zone.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Stage: Synchronized Clinical Care Pathway Card */}
          <div className="flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeZone.id}
                initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: EASE_CLINICAL }}
                className="space-y-6"
              >
                <div className="border-b border-[#E5E0D6] pb-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#0D7490]">
                    Selected Care Pathway · Sanmati Clinic Protocol
                  </div>
                  <h3 className="mt-1 font-serif text-[28px] font-medium leading-tight text-[#1C1917] sm:text-[32px]">
                    {activeZone.label}
                  </h3>
                </div>

                {/* Common Symptoms */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                    Common Patient Symptoms We Treat
                  </div>
                  <ul className="mt-3 space-y-2.5">
                    {activeZone.commonSymptoms.map((symptom) => (
                      <li
                        key={symptom}
                        className="flex items-start gap-2.5 text-[15px] leading-relaxed text-[#1C1917]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                          aria-hidden="true"
                        />
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended Sanmati Modalities */}
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                    Recommended Modalities at Keshwapur Clinic
                  </div>
                  <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                    {activeZone.recommendedModalities.map((mod) => (
                      <button
                        key={mod.slug}
                        type="button"
                        onClick={() =>
                          mod.slug === 'aqua-therapy'
                            ? onNavigate('aqua-therapy')
                            : onNavigate('services', mod.slug)
                        }
                        className="group flex items-center justify-between rounded-lg border border-[#E5E0D6] bg-[#FBF9F5] px-3.5 py-3 text-left text-[13.5px] font-medium text-[#1C1917] transition-colors hover:border-[#14532D] hover:bg-[#EEF4F0]"
                      >
                        <span>{mod.name}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 shrink-0 text-[#14532D] transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Clinical Assessment & Aqua Benefit Split */}
                <div className="grid gap-4 border-t border-[#E5E0D6] pt-5 sm:grid-cols-2">
                  <div>
                    <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#14532D]">
                      Dr. Harsha Yalgi’s Assessment Focus
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#57534E]">
                      {activeZone.assessmentFocus}
                    </p>
                  </div>

                  <div className="rounded-lg bg-[#E7F0EC]/70 p-4">
                    <div className="flex items-center gap-1.5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#0D7490]">
                      <Waves className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Indoor Aqua Therapy Advantage</span>
                    </div>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#1C1917]">
                      {activeZone.aquaBenefitNote}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Direct Pre-Filled Conversion Action */}
            <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E0D6] pt-5">
              <button
                type="button"
                onClick={() => onBookWithConcern(activeZone.bookingConcernValue)}
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-[#14532D] px-6 text-[14px] font-semibold text-white transition-colors hover:bg-[#0E3D21]"
              >
                <span>Book Assessment for {activeZone.shortLabel}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <span className="font-mono text-[11.5px] text-[#57534E]">
                Pre-fills your Keshwapur appointment form automatically
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
