import { useRef, useState } from 'react';
import { ArrowRight, Waves } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { AQUA_SCROLL_CHAPTERS, CLINIC_IMAGES } from '../../data/sanmatiClinicData';
import { computeBuoyancyStage, type ClinicPageId } from '../../utils/clinicHelpers';

interface SignatureAquaScrollProps {
  onNavigate: (page: ClinicPageId, slug?: string) => void;
}

const EASE_WATER: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SignatureAquaScroll({ onNavigate }: SignatureAquaScrollProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 25%', 'end 75%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    // Only auto-advance via scroll on desktop widths where sticky stage sits beside chapters
    if (typeof window !== 'undefined' && window.innerWidth >= 1024 && !prefersReduced) {
      const stage = computeBuoyancyStage(latest);
      setActiveIndex(stage.chapterIndex);
    }
  });

  const activeChapter = AQUA_SCROLL_CHAPTERS[activeIndex] ?? AQUA_SCROLL_CHAPTERS[0];
  // Convert waterDepthPercent (34..76) into SVG y coordinate inside 280px tank (lower y = deeper water)
  const waterTopY = 260 - Math.round((activeChapter.waterDepthPercent / 100) * 215);

  return (
    <section
      ref={containerRef}
      aria-labelledby="aqua-story-heading"
      data-cursor-mode="aqua"
      className="border-y border-[#DCE6E1] bg-[#E7F0EC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* Section Editorial Header */}
        <div className="grid gap-6 pb-12 lg:grid-cols-[1.25fr_1fr] lg:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D7490]">
              Signature Facility · Indoor Aqua Therapy Pool
            </p>
            <h2
              id="aqua-story-heading"
              className="mt-2 font-serif text-[34px] font-normal leading-[1.08] tracking-[-0.02em] text-[#1C1917] sm:text-[48px]"
            >
              The science of <em className="italic text-[#0D7490]">weightless</em>{' '}
              <span className="font-sans font-semibold tracking-[-0.025em]">recovery.</span>
            </h2>
          </div>
          <p className="text-[16px] leading-relaxed text-[#57534E]">
            Sanmati operates one of Hubballi’s few dedicated indoor hydrotherapy pools directly
            supervised by a physiotherapist. Scroll through the four buoyancy stages below—or select
            any stage—to see how water depth transforms joint load.
          </p>
        </div>

        {/* Two-Column Scrollytelling Grid */}
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          {/* Left Column: 4 Progressive Clinical Chapters */}
          <div className="space-y-4 lg:space-y-8">
            {AQUA_SCROLL_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isActive}
                  className={`block w-full rounded-xl border p-6 text-left transition-all duration-200 sm:p-7 ${
                    isActive
                      ? 'border-[#0D7490] bg-white shadow-[0_8px_28px_rgba(13,116,144,0.08)]'
                      : 'border-[#D5E1DC] bg-white/60 hover:border-[#0D7490]/50 hover:bg-white'
                  }`}
                >
                  <div className="flex items-baseline justify-between gap-4">
                    <span
                      className={`font-mono text-[11px] uppercase tracking-[0.14em] ${
                        isActive ? 'font-semibold text-[#0D7490]' : 'text-[#57534E]'
                      }`}
                    >
                      Stage {chapter.stepNumber} · {chapter.subtitle}
                    </span>
                    <span className="shrink-0 whitespace-nowrap font-mono text-[18px] font-semibold tabular-nums text-[#0D7490]">
                      {chapter.clinicalMetric}
                    </span>
                  </div>

                  <h3 className="mt-2 font-serif text-[23px] font-medium leading-snug text-[#1C1917]">
                    {chapter.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#57534E]">
                    {chapter.description}
                  </p>

                  {/* Mini progress bar inside active card */}
                  <div className="mt-4 flex items-center justify-between border-t border-[#E6ECE9] pt-3 font-mono text-[11px] text-[#57534E]">
                    <span>{chapter.metricLabel}</span>
                    <span className="tabular-nums text-[#14532D]">
                      Effective Joint Load: {chapter.jointLoadPercent}%
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Column: Sticky Animated Hydrotherapy Buoyancy Stage */}
          <div className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl border border-[#D3E0DB] bg-white shadow-[0_14px_40px_rgba(18,43,36,0.08)]">
              {/* Top Real Pool Visual Frame */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E0D6] bg-[#122B24]">
                <img
                  src={CLINIC_IMAGES.aquaPool}
                  alt="Supervised indoor hydrotherapy pool mobility rehabilitation"
                  className="h-full w-full object-cover object-center transition-transform duration-700"
                  style={{
                    transform: prefersReduced
                      ? 'none'
                      : `scale(${1 + activeIndex * 0.025})`,
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(18,43,36,0.12) 0%, rgba(18,43,36,0.72) 100%)',
                  }}
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-3 text-white">
                  <div>
                    <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#7DD3FC]">
                      Stage {activeChapter.stepNumber} · Buoyancy Depth
                    </div>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeChapter.id}
                        initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.25, ease: EASE_WATER }}
                        className="mt-0.5 font-serif text-[20px] font-medium"
                      >
                        {activeChapter.title}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <div className="shrink-0 text-right font-mono">
                    <div className="text-[24px] font-semibold leading-none tabular-nums text-[#7DD3FC]">
                      -{activeChapter.offloadPercent}%
                    </div>
                    <div className="mt-1 text-[10px] uppercase tracking-[0.1em] text-white/80">
                      Joint Load
                    </div>
                  </div>
                </div>
              </div>

              {/* Architectural SVG Buoyancy Tank Visualizer */}
              <div className="grid gap-5 p-6 sm:grid-cols-[185px_1fr] sm:items-center">
                <div className="relative mx-auto w-[185px] overflow-hidden rounded-xl border border-[#D3E3E8] bg-[#F4FAFC]">
                  <svg
                    viewBox="0 0 185 260"
                    className="block h-[240px] w-full"
                    role="img"
                    aria-label={`Buoyancy diagram showing ${activeChapter.waterDepthPercent}% water depth and ${activeChapter.offloadPercent}% joint weight offload`}
                  >
                    <defs>
                      <linearGradient id="aquaDepthGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#0D7490" stopOpacity="0.28" />
                        <stop offset="100%" stopColor="#0D7490" stopOpacity="0.62" />
                      </linearGradient>
                    </defs>

                    {/* Architectural depth tick marks */}
                    {[70, 120, 170, 220].map((y) => (
                      <line
                        key={y}
                        x1="8"
                        y1={y}
                        x2="24"
                        y2={y}
                        stroke="#94B7C2"
                        strokeWidth="1"
                      />
                    ))}

                    {/* Minimalist Human Posture Figure inside Pool */}
                    <g stroke="#122B24" strokeWidth="2.2" strokeLinecap="round" fill="none">
                      <circle cx="96" cy="52" r="14" fill="#FBF9F5" />
                      {/* Torso & Spine */}
                      <path d="M96 66 L96 146" />
                      {/* Shoulders & Arms resting lightly on water */}
                      <path d="M74 88 Q96 80 118 88" />
                      <path d="M74 88 L60 128" />
                      <path d="M118 88 L132 128" />
                      {/* Legs */}
                      <path d="M96 146 L82 238" />
                      <path d="M96 146 L110 238" />
                    </g>

                    {/* Animated Joint-Decompression Rings at Knee & Lumbar */}
                    <motion.circle
                      cx="96"
                      cy="134"
                      r={8}
                      initial={{ scale: 1, opacity: 0.5 }}
                      animate={{
                        scale: activeIndex === 2 ? 1.45 : 1,
                        opacity: activeIndex >= 1 ? 0.9 : 0.45,
                      }}
                      transition={{ duration: 0.55, ease: EASE_WATER }}
                      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                      stroke="#0D7490"
                      strokeWidth="1.5"
                      fill="rgba(13,116,144,0.16)"
                    />
                    <motion.circle
                      cx="88"
                      cy="192"
                      r={9}
                      initial={{ scale: 1, opacity: 0.9 }}
                      animate={{ scale: activeIndex === 2 ? 1.45 : 1, opacity: 0.9 }}
                      transition={{ duration: 0.55, ease: EASE_WATER }}
                      style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
                      stroke="#14532D"
                      strokeWidth="1.5"
                      fill="rgba(20,83,45,0.14)"
                    />

                    {/* Dynamic Rising Hydrotherapy Water Column */}
                    <motion.g
                      animate={{ y: waterTopY }}
                      transition={{ duration: 0.65, ease: EASE_WATER }}
                    >
                      <path
                        d="M-12 6 Q 40 -4, 96 6 T 204 6 L 204 280 L -12 280 Z"
                        fill="url(#aquaDepthGrad)"
                        className="animate-waterline"
                      />
                      <path
                        d="M-12 6 Q 40 -4, 96 6 T 204 6"
                        stroke="#0D7490"
                        strokeWidth="2"
                        fill="none"
                        className="animate-waterline"
                      />
                    </motion.g>
                  </svg>
                </div>

                {/* Live Buoyancy Metrics & CTA */}
                <div className="space-y-4">
                  <div>
                    <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#57534E]">
                      Water Immersion Level
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E6ECE9]">
                      <motion.div
                        className="h-full rounded-full bg-[#0D7490]"
                        animate={{ width: `${activeChapter.waterDepthPercent}%` }}
                        transition={{ duration: 0.55, ease: EASE_WATER }}
                      />
                    </div>
                    <div className="mt-1 flex justify-between font-mono text-[11px] tabular-nums text-[#57534E]">
                      <span>Pool Entry</span>
                      <span className="font-semibold text-[#0D7490]">
                        {activeChapter.waterDepthPercent}% Immersion
                      </span>
                    </div>
                  </div>

                  <div>
                    <div className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-[#57534E]">
                      Compressive Weight on Knees & Spine
                    </div>
                    <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#E6ECE9]">
                      <motion.div
                        className="h-full rounded-full bg-[#14532D]"
                        animate={{ width: `${activeChapter.jointLoadPercent}%` }}
                        transition={{ duration: 0.55, ease: EASE_WATER }}
                      />
                    </div>
                    <div className="mt-1 flex justify-between font-mono text-[11px] tabular-nums text-[#57534E]">
                      <span>Weightless</span>
                      <span className="font-semibold text-[#14532D]">
                        {activeChapter.jointLoadPercent}% Load (vs 100% on Land)
                      </span>
                    </div>
                  </div>

                  <p className="border-t border-[#E5E0D6] pt-3 text-[13px] leading-relaxed text-[#57534E]">
                    Non-swimmers welcome: standing depth, stainless handrails, and direct 1-on-1
                    clinical guidance throughout every session.
                  </p>

                  <button
                    type="button"
                    onClick={() => onNavigate('aqua-therapy')}
                    className="group inline-flex items-center gap-2 text-[14px] font-semibold text-[#0D7490] hover:underline"
                  >
                    <Waves className="h-4 w-4" aria-hidden="true" />
                    <span>Read Complete Indoor Aqua Therapy Guide</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
