import { useState } from 'react';
import { Check, Copy, Phone, Waves } from 'lucide-react';
import {
  SANMATI_COLOR_SYSTEM,
  SANMATI_COMPONENT_RULES,
  SANMATI_TYPE_SCALE,
} from '../../data/sanmatiBlueprint';

export function DesignSystemSection() {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1400);
  };

  return (
    <section aria-labelledby="design-system-heading" className="space-y-12">
      {/* Header */}
      <div className="border-b border-[#E6E1D8] pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
          Deliverable 06 · Sanmati Physiotherapy Clinic Visual Language
        </p>
        <h1
          id="design-system-heading"
          className="mt-2 font-serif text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-[#1C1917] sm:text-[44px]"
        >
          Complete design system & token specification
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#57534E]">
          Synthesized from Bodyset’s serene editorial poise, ReLiva’s Indian clinical forest-green
          trust, and Sportsmed’s aquatic accent discipline—engineered for AAA readability across
          both young desk-workers and senior arthritis patients in Hubballi.
        </p>
      </div>

      {/* 1. Interactive Colour System */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-serif text-[26px] font-medium text-[#1C1917]">
            01 · Colour Palette & WCAG Contrast Tokens
          </h2>
          <span className="font-mono text-[11.5px] text-[#57534E]">
            Click any HEX token to copy for CSS / Figma
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SANMATI_COLOR_SYSTEM.map((color) => (
            <div
              key={color.token}
              className="flex flex-col overflow-hidden rounded-lg border border-[#E6E1D8] bg-white"
            >
              <div
                className="flex h-24 items-end justify-between border-b border-[#E6E1D8] p-3.5"
                style={{ backgroundColor: color.hex }}
              >
                <button
                  type="button"
                  onClick={() => handleCopy(color.hex)}
                  className="inline-flex items-center gap-1.5 rounded bg-white/92 px-2 py-1 font-mono text-[12px] font-medium text-[#1C1917] shadow-xs hover:bg-white"
                >
                  <span>{color.hex}</span>
                  {copiedHex === color.hex ? (
                    <Check className="h-3.5 w-3.5 text-[#14532D]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5 text-[#57534E]" />
                  )}
                </button>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="font-sans text-[15px] font-semibold text-[#1C1917]">
                  {color.name}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-[#57534E]">{color.token}</div>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[#57534E]">{color.usage}</p>
                <div className="mt-auto border-t border-[#E6E1D8] pt-2.5 text-[11.5px] text-[#14532D]">
                  {color.contrastNote}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Typography Pairing & Live Hierarchy */}
      <div className="space-y-4">
        <div>
          <h2 className="font-serif text-[26px] font-medium text-[#1C1917]">
            02 · Typography Pairing & Responsive Scale
          </h2>
          <p className="mt-1 text-[14px] text-[#57534E]">
            <strong>Fraunces</strong> (editorial serif headings) +{' '}
            <strong>Plus Jakarta Sans</strong> (body & UI controls) +{' '}
            <strong>IBM Plex Mono</strong> (phone numbers, clinic timings, and tabular trust
            metrics). All 3 load cleanly from Google Fonts.
          </p>
        </div>

        <div className="divide-y divide-[#E6E1D8] rounded-lg border border-[#E6E1D8] bg-white">
          {SANMATI_TYPE_SCALE.map((row) => {
            const isSerif = row.font.includes('Fraunces');
            const isMono = row.font.includes('Mono');
            return (
              <div
                key={row.level}
                className="grid gap-4 p-5 lg:grid-cols-[260px_1fr] lg:items-center"
              >
                <div className="space-y-1">
                  <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#14532D]">
                    {row.level}
                  </div>
                  <div className="text-[13px] font-medium text-[#1C1917]">{row.font}</div>
                  <div className="font-mono text-[11px] text-[#57534E]">
                    Desktop {row.desktopSize} · Mobile {row.mobileSize}
                  </div>
                  <div className="font-mono text-[11px] text-[#57534E]">
                    {row.weight} · LH {row.lineHeight}
                  </div>
                </div>

                <div
                  className={
                    isSerif
                      ? row.level.includes('H1')
                        ? 'font-serif text-[30px] font-medium leading-[1.12] tracking-[-0.02em] text-[#1C1917] sm:text-[38px]'
                        : 'font-serif text-[24px] font-medium leading-[1.18] text-[#1C1917] sm:text-[28px]'
                      : isMono
                        ? 'font-mono text-[12.5px] uppercase tracking-[0.12em] text-[#14532D]'
                        : row.level.includes('H3')
                          ? 'font-sans text-[19px] font-semibold text-[#1C1917]'
                          : row.level.includes('Lead')
                            ? 'font-sans text-[17px] leading-relaxed text-[#1C1917]'
                            : 'font-sans text-[15px] leading-relaxed text-[#57534E]'
                  }
                >
                  {row.sample}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Live Interactive Button & Surface Specimens */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-lg border border-[#E6E1D8] bg-white p-6">
          <h2 className="font-serif text-[22px] font-medium text-[#1C1917]">
            03 · Button & Conversion CTA System
          </h2>

          {/* Interactive Live Preview Row */}
          <div className="mt-5 flex flex-wrap items-center gap-3 border-b border-[#E6E1D8] pb-5">
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center rounded-lg bg-[#14532D] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#0F3F22]"
            >
              Book an Assessment
            </button>
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0D7490] px-5 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#0A5D73]"
            >
              <Waves className="h-4 w-4" aria-hidden="true" />
              <span>Explore Aqua Therapy</span>
            </button>
            <button
              type="button"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#D6D1C7] bg-white px-4 text-[14px] font-medium text-[#1C1917] transition-colors hover:bg-[#F5F2EB]"
            >
              <Phone className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
              <span className="font-mono text-[13px]">+91 98447 64551</span>
            </button>
          </div>

          <div className="mt-4 divide-y divide-[#E6E1D8]">
            {SANMATI_COMPONENT_RULES.buttons.map((b) => (
              <div key={b.variant} className="py-3">
                <div className="text-[13.5px] font-semibold text-[#1C1917]">{b.variant}</div>
                <p className="mt-1 text-[13px] leading-relaxed text-[#57534E]">{b.spec}</p>
                <div className="mt-1 font-mono text-[11px] text-[#14532D]">Use: {b.useCase}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Grid, Spacing, Borders & Imagery Guidelines */}
        <div className="flex flex-col gap-6">
          <div className="rounded-lg border border-[#E6E1D8] bg-white p-6">
            <h2 className="font-serif text-[22px] font-medium text-[#1C1917]">
              04 · Layout, Spacing, Borders & Radius Rules
            </h2>
            <ul className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-[#57534E]">
              {SANMATI_COMPONENT_RULES.spacingAndGrid.map((rule) => (
                <li key={rule} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14532D]" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#E6E1D8] bg-white p-6">
            <h2 className="font-serif text-[22px] font-medium text-[#1C1917]">
              05 · Iconography & Clinical Photography Direction
            </h2>
            <ul className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-[#57534E]">
              {SANMATI_COMPONENT_RULES.imageryAndIcons.map((rule) => (
                <li key={rule} className="flex gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0D7490]" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
