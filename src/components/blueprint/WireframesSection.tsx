import { useState } from 'react';
import {
  HOMEPAGE_WIREFRAME_BLOCKS,
  INNER_PAGE_BLUEPRINTS,
  SANMATI_SITEMAP,
} from '../../data/sanmatiBlueprint';
import type { WireframeBlock } from '../../types/designBlueprint';

function WireframeSchematicPreview({ block }: { block: WireframeBlock }) {
  switch (block.wireframePreviewType) {
    case 'header':
      return (
        <div className="space-y-3 rounded-md border border-[#E6E1D8] bg-[#FBF9F5] p-4">
          <div className="flex items-center justify-between gap-2 border-b border-[#E6E1D8] pb-3">
            <div className="font-serif text-[14px] font-semibold text-[#1C1917]">
              Sanmati Physiotherapy
            </div>
            <div className="hidden gap-3 font-mono text-[10px] text-[#57534E] sm:flex">
              <span>Services</span>
              <span>Aqua Therapy</span>
              <span>Conditions</span>
              <span>About</span>
              <span>Videos</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden font-mono text-[10px] text-[#14532D] sm:inline">
                +91 98447 64551
              </span>
              <span className="rounded bg-[#14532D] px-2.5 py-1 font-mono text-[10px] text-white">
                Book Visit
              </span>
            </div>
          </div>
          <div className="font-mono text-[10.5px] text-[#57534E]">
            72px sticky desktop height · 3-zone balance · Mobile docks 56px Call + WhatsApp bar
          </div>
        </div>
      );
    case 'hero':
      return (
        <div className="grid gap-4 rounded-md border border-[#E6E1D8] bg-[#FBF9F5] p-4 sm:grid-cols-[1.3fr_1fr]">
          <div className="space-y-2.5">
            <div className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#14532D]">
              Keshwapur, Hubballi · Est. 2015
            </div>
            <div className="font-serif text-[18px] font-medium leading-snug text-[#1C1917]">
              Evidence-led physiotherapy & indoor aqua therapy for lasting mobility.
            </div>
            <div className="h-2.5 w-11/12 rounded bg-[#E6E1D8]" />
            <div className="h-2.5 w-3/4 rounded bg-[#E6E1D8]" />
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="rounded bg-[#14532D] px-3 py-1.5 font-mono text-[10px] text-white">
                Book an Assessment
              </span>
              <span className="rounded border border-[#0D7490] bg-white px-3 py-1.5 font-mono text-[10px] text-[#0D7490]">
                Explore Aqua Therapy
              </span>
            </div>
          </div>
          <div className="flex min-h-[120px] flex-col items-center justify-center rounded border border-dashed border-[#0D7490]/50 bg-[#EEF4F0] p-3 text-center">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#0D7490]">
              16:10 Authentic Visual
            </span>
            <span className="mt-1 text-[11px] text-[#57534E]">
              Keshwapur Clinic / Indoor Pool Photo
            </span>
          </div>
        </div>
      );
    case 'trust-strip':
      return (
        <div className="grid grid-cols-2 gap-3 rounded-md border border-[#E6E1D8] bg-white p-4 sm:grid-cols-4">
          {[
            ['10+ Yrs', 'Hubballi Practice'],
            ['4.8 ★', '200+ Reviews'],
            ['Indoor Pool', 'Aqua Therapy'],
            ['BPT, MHM', 'Dr. Harsha Yalgi'],
          ].map(([k, v]) => (
            <div key={k} className="border-t border-[#E6E1D8] pt-2">
              <div className="font-mono text-[14px] font-semibold text-[#14532D]">{k}</div>
              <div className="text-[11px] text-[#57534E]">{v}</div>
            </div>
          ))}
        </div>
      );
    case 'services-grid':
      return (
        <div className="grid grid-cols-2 gap-2.5 rounded-md border border-[#E6E1D8] bg-[#FBF9F5] p-4 sm:grid-cols-3">
          {[
            'Physiotherapy',
            'Indoor Aqua Therapy',
            'Chiropractic',
            'Acupuncture',
            'Spine & Joint Rehab',
            'Therapeutic Diet',
          ].map((s) => (
            <div
              key={s}
              className="rounded border border-[#E6E1D8] bg-white p-2.5 font-sans text-[11.5px] font-medium text-[#1C1917]"
            >
              <div className="mb-1.5 h-2 w-2 rounded-full bg-[#14532D]" />
              {s}
              <div className="mt-1 font-mono text-[9.5px] text-[#14532D]">Learn more →</div>
            </div>
          ))}
        </div>
      );
    case 'hydro-spotlight':
      return (
        <div className="grid gap-4 rounded-md border border-[#0D7490]/30 bg-[#EEF4F0] p-4 sm:grid-cols-2">
          <div className="flex min-h-[105px] items-center justify-center rounded border border-dashed border-[#0D7490]/50 bg-white/80 font-mono text-[10.5px] text-[#0D7490]">
            Real Indoor Pool Supervision Photo
          </div>
          <div className="space-y-1.5">
            <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#0D7490]">
              Signature Differentiator
            </div>
            <div className="font-serif text-[16px] font-medium text-[#1C1917]">
              Indoor Aqua Therapy Pool
            </div>
            <div className="text-[11.5px] text-[#57534E]">
              · Joint Buoyancy · Arthritis Safe · 1-on-1 Physio Guided
            </div>
            <div className="pt-1.5">
              <span className="inline-block rounded bg-[#0D7490] px-2.5 py-1 font-mono text-[10px] text-white">
                Explore Aqua Therapy →
              </span>
            </div>
          </div>
        </div>
      );
    case 'conditions-matrix':
      return (
        <div className="space-y-3 rounded-md border border-[#E6E1D8] bg-white p-4">
          <div className="flex flex-wrap gap-2 border-b border-[#E6E1D8] pb-2 font-mono text-[10px]">
            <span className="rounded bg-[#14532D] px-2 py-0.5 text-white">Spine & Back</span>
            <span className="px-2 py-0.5 text-[#57534E]">Neck & Shoulder</span>
            <span className="px-2 py-0.5 text-[#57534E]">Knee & Hip</span>
            <span className="px-2 py-0.5 text-[#57534E]">Post-Surgical</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-[11.5px]">
            <div className="rounded border border-[#E6E1D8] bg-[#FBF9F5] p-2.5">
              <div className="font-medium text-[#1C1917]">Slip Disc & Sciatica</div>
              <div className="text-[10.5px] text-[#57534E]">Chiropractic + Decompression</div>
            </div>
            <div className="rounded border border-[#E6E1D8] bg-[#FBF9F5] p-2.5">
              <div className="font-medium text-[#1C1917]">Knee Osteoarthritis</div>
              <div className="text-[10.5px] text-[#57534E]">Aqua Therapy + Strength</div>
            </div>
          </div>
        </div>
      );
    case 'doctor-profile':
      return (
        <div className="grid gap-4 rounded-md border border-[#E6E1D8] bg-white p-4 sm:grid-cols-[100px_1fr]">
          <div className="flex h-28 items-center justify-center rounded border border-dashed border-[#D6D1C7] bg-[#FBF9F5] font-mono text-[10px] text-[#57534E]">
            3:4 Portrait
          </div>
          <div className="space-y-1.5">
            <div className="font-serif text-[16px] font-medium text-[#1C1917]">
              Dr. Harsha Bharatraj Yalgi
            </div>
            <div className="font-mono text-[10.5px] text-[#14532D]">
              BPT, MHM · Lead Physiotherapist · Est. 2015
            </div>
            <div className="text-[11.5px] text-[#57534E]">
              Step 01 Diagnose → Step 02 Hands-on / Aqua Plan → Step 03 Sustain
            </div>
          </div>
        </div>
      );
    case 'video-library':
      return (
        <div className="grid grid-cols-3 gap-2.5 rounded-md border border-[#E6E1D8] bg-[#FBF9F5] p-4">
          {['Lower Back Mobility', 'Cervical Posture', 'Aqua Rehab Intro'].map((v) => (
            <div key={v} className="rounded border border-[#E6E1D8] bg-white p-2">
              <div className="flex aspect-video items-center justify-center rounded bg-[#1C1917]/10 font-mono text-[9.5px] text-[#1C1917]">
                ▶ Play
              </div>
              <div className="mt-1.5 text-[10.5px] font-medium text-[#1C1917]">{v}</div>
            </div>
          ))}
        </div>
      );
    case 'testimonials':
      return (
        <div className="grid grid-cols-3 gap-2.5 rounded-md border border-[#E6E1D8] bg-white p-4">
          {['Sciatica Recovery · Keshwapur', 'Knee OA Pool Rehab · Hubballi', 'Frozen Shoulder · Dharwad'].map(
            (t) => (
              <div key={t} className="rounded border border-[#E6E1D8] bg-[#FBF9F5] p-2.5">
                <div className="font-mono text-[10px] text-[#14532D]">★★★★★</div>
                <div className="mt-1 h-2 w-full rounded bg-[#E6E1D8]" />
                <div className="mt-1 h-2 w-4/5 rounded bg-[#E6E1D8]" />
                <div className="mt-2 font-mono text-[9.5px] text-[#57534E]">{t}</div>
              </div>
            ),
          )}
        </div>
      );
    case 'location-cta':
      return (
        <div className="grid gap-3 rounded-md border border-[#E6E1D8] bg-[#FBF9F5] p-4 sm:grid-cols-2">
          <div className="space-y-1 text-[11px] text-[#57534E]">
            <div className="font-medium text-[#1C1917]">Plot No. 9, Shanti Nagar, Keshwapur</div>
            <div>Hubballi, Karnataka 580023</div>
            <div className="font-mono text-[#14532D]">+91 98447 64551 · WhatsApp</div>
            <div className="mt-2 flex h-12 items-center justify-center rounded border border-dashed border-[#D6D1C7] bg-white font-mono text-[10px]">
              Embedded Google Map
            </div>
          </div>
          <div className="space-y-1.5 rounded border border-[#E6E1D8] bg-white p-2.5">
            <div className="font-mono text-[10px] uppercase text-[#14532D]">Quick Callback Form</div>
            <div className="h-5 rounded border border-[#E6E1D8] bg-[#FBF9F5]" />
            <div className="h-5 rounded border border-[#E6E1D8] bg-[#FBF9F5]" />
            <div className="rounded bg-[#14532D] py-1 text-center font-mono text-[10px] text-white">
              Request Appointment
            </div>
          </div>
        </div>
      );
    case 'footer':
      return (
        <div className="grid grid-cols-2 gap-3 rounded-md bg-[#14261C] p-4 text-white sm:grid-cols-4">
          {['Sanmati Clinic', 'Therapies', 'Patient Guide', 'Hours & Social'].map((col) => (
            <div key={col} className="space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#A7D7B8]">
                {col}
              </div>
              <div className="h-1.5 w-3/4 rounded bg-white/25" />
              <div className="h-1.5 w-2/3 rounded bg-white/20" />
            </div>
          ))}
        </div>
      );
  }
}

export function WireframesSection() {
  const [activeBlockId, setActiveBlockId] = useState(HOMEPAGE_WIREFRAME_BLOCKS[0].id);
  const [activeInnerId, setActiveInnerId] = useState(INNER_PAGE_BLUEPRINTS[0].id);

  const selectedBlock =
    HOMEPAGE_WIREFRAME_BLOCKS.find((b) => b.id === activeBlockId) ?? HOMEPAGE_WIREFRAME_BLOCKS[0];
  const selectedInner =
    INNER_PAGE_BLUEPRINTS.find((p) => p.id === activeInnerId) ?? INNER_PAGE_BLUEPRINTS[0];

  return (
    <section aria-labelledby="wireframes-heading" className="space-y-14">
      {/* Header */}
      <div className="border-b border-[#E6E1D8] pb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
          Deliverables 07, 08 & 09 · Information Architecture & Page Wireframes
        </p>
        <h1
          id="wireframes-heading"
          className="mt-2 font-serif text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-[#1C1917] sm:text-[44px]"
        >
          Complete sitemap, homepage layout & inner-page wireframes
        </h1>
        <p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[#57534E]">
          Structured end-to-end blueprint for <strong>Sanmati Physiotherapy Clinic</strong>. Inspect
          the full route tree, step through all 11 homepage sections with live schematic previews,
          and examine every inner page’s content hierarchy and cross-linking strategy.
        </p>
      </div>

      {/* 1. Complete Website Sitemap */}
      <div className="space-y-4">
        <div>
          <h2 className="font-serif text-[26px] font-medium text-[#1C1917]">
            01 · Website Sitemap (7 Primary Routes + 9 Specialty Sub-Pages)
          </h2>
          <p className="mt-1 text-[14px] text-[#57534E]">
            Right-sized for a high-trust single-location clinic in Keshwapur—deep enough for local
            SEO across spine, joint, and hydrotherapy queries while remaining navigable in two
            clicks.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SANMATI_SITEMAP.map((node) => (
            <div
              key={node.id}
              className="flex flex-col rounded-lg border border-[#E6E1D8] bg-white p-5"
            >
              <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                <span className="text-[#14532D]">{node.path}</span>
                <span className="uppercase tracking-[0.1em] text-[#57534E]">{node.priority}</span>
              </div>
              <h3 className="mt-1.5 font-serif text-[20px] font-medium text-[#1C1917]">
                {node.title}
              </h3>
              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#57534E]">{node.purpose}</p>

              {node.children && (
                <ul className="mt-4 space-y-2 border-t border-[#E6E1D8] pt-3">
                  {node.children.map((child) => (
                    <li key={child.path} className="text-[12.5px]">
                      <div className="font-medium text-[#1C1917]">{child.title}</div>
                      <div className="font-mono text-[10.5px] text-[#57534E]">
                        {child.path} · {child.note}
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 2. Interactive Homepage Section-by-Section Wireframe */}
      <div className="space-y-4">
        <div>
          <h2 className="font-serif text-[26px] font-medium text-[#1C1917]">
            02 · Homepage Wireframe — Top-to-Bottom Section Explorer
          </h2>
          <p className="mt-1 text-[14px] text-[#57534E]">
            Select any of the 11 vertical sections on the left to inspect its structural wireframe,
            required content modules, and live reference lineage.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
          {/* Section Index Selector */}
          <div className="divide-y divide-[#E6E1D8] overflow-hidden rounded-lg border border-[#E6E1D8] bg-white">
            {HOMEPAGE_WIREFRAME_BLOCKS.map((block) => {
              const active = block.id === selectedBlock.id;
              return (
                <button
                  key={block.id}
                  type="button"
                  onClick={() => setActiveBlockId(block.id)}
                  className={`flex w-full items-start gap-3 px-4 py-3 text-left transition-colors ${
                    active ? 'bg-[#EEF4F0] text-[#14532D]' : 'hover:bg-[#FBF9F5] text-[#1C1917]'
                  }`}
                >
                  <span className="mt-0.5 font-mono text-[11px] font-semibold tabular-nums text-[#57534E]">
                    {String(block.order).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <div className="text-[13.5px] font-semibold leading-snug">
                      {block.sectionName}
                    </div>
                    <div className="mt-0.5 truncate font-mono text-[10.5px] text-[#57534E]">
                      {block.layoutPattern}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Schematic Inspector */}
          <div className="flex flex-col rounded-lg border border-[#E6E1D8] bg-white p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#E6E1D8] pb-4">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#14532D]">
                  Homepage Block {String(selectedBlock.order).padStart(2, '0')} of 11 ·{' '}
                  {selectedBlock.layoutPattern}
                </div>
                <h3 className="mt-1 font-serif text-[26px] font-medium text-[#1C1917]">
                  {selectedBlock.sectionName}
                </h3>
              </div>
              <div className="font-mono text-[11px] text-[#57534E]">
                Inspired by: <strong className="text-[#1C1917]">{selectedBlock.inspirationSource}</strong>
              </div>
            </div>

            <p className="mt-4 text-[14.5px] leading-relaxed text-[#57534E]">
              <strong className="text-[#1C1917]">Strategic Objective: </strong>
              {selectedBlock.objective}
            </p>

            {/* Schematic Visual */}
            <div className="mt-5">
              <div className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#57534E]">
                Structural Wireframe Schematic
              </div>
              <WireframeSchematicPreview block={selectedBlock} />
            </div>

            {/* Required Elements Checklist */}
            <div className="mt-6 border-t border-[#E6E1D8] pt-5">
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#14532D]">
                Exact Content & UI Elements
              </div>
              <ul className="mt-3 space-y-2 text-[14px] leading-relaxed text-[#1C1917]">
                {selectedBlock.elements.map((el) => (
                  <li key={el} className="flex gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#14532D]" />
                    <span>{el}</span>
                  </li>
                ))}
              </ul>
              {selectedBlock.primaryCta && (
                <div className="mt-4 font-mono text-[12px] text-[#57534E]">
                  Primary Section CTA:{' '}
                  <strong className="text-[#14532D]">“{selectedBlock.primaryCta}”</strong>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 3. Inner-Page Wireframe Blueprints */}
      <div className="space-y-4">
        <div>
          <h2 className="font-serif text-[26px] font-medium text-[#1C1917]">
            03 · Inner-Page Wireframes & Content Hierarchy
          </h2>
          <p className="mt-1 text-[14px] text-[#57534E]">
            Switch tabs to inspect the exact structure, conversion flow, and inter-page linking of
            every non-homepage destination.
          </p>
        </div>

        <div className="overflow-hidden rounded-lg border border-[#E6E1D8] bg-white">
          <div className="flex flex-wrap gap-1 border-b border-[#E6E1D8] bg-[#F6F3EC] p-2">
            {INNER_PAGE_BLUEPRINTS.map((page) => {
              const active = page.id === selectedInner.id;
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => setActiveInnerId(page.id)}
                  className={`rounded px-3 py-2 text-[13px] font-medium transition-colors ${
                    active
                      ? 'bg-[#14532D] text-white'
                      : 'text-[#57534E] hover:bg-white hover:text-[#1C1917]'
                  }`}
                >
                  {page.pageTitle.split(' (')[0]}
                </button>
              );
            })}
          </div>

          <div className="p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#E6E1D8] pb-4">
              <div>
                <div className="font-mono text-[11.5px] text-[#0D7490]">{selectedInner.route}</div>
                <h3 className="mt-1 font-serif text-[24px] font-medium text-[#1C1917]">
                  {selectedInner.pageTitle}
                </h3>
              </div>
              <div className="font-mono text-[11px] text-[#57534E]">
                Reference: <strong className="text-[#1C1917]">{selectedInner.inspirationRef}</strong>
              </div>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#57534E]">
                  Primary Page Goal
                </div>
                <p className="mt-1 text-[14px] leading-relaxed text-[#1C1917]">
                  {selectedInner.primaryGoal}
                </p>
              </div>
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#57534E]">
                  Layout Architecture
                </div>
                <p className="mt-1 font-mono text-[12.5px] leading-relaxed text-[#14532D]">
                  {selectedInner.layoutArchitecture}
                </p>
              </div>
            </div>

            <div className="mt-6 divide-y divide-[#E6E1D8] border-t border-[#E6E1D8]">
              {selectedInner.sections.map((sec) => (
                <div key={sec.heading} className="grid gap-4 py-4 md:grid-cols-[1.2fr_1fr]">
                  <div>
                    <h4 className="font-sans text-[15px] font-semibold text-[#1C1917]">
                      {sec.heading}
                    </h4>
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[#57534E]">
                      {sec.contentHierarchy}
                    </p>
                  </div>
                  <div>
                    <div className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#57534E]">
                      Key UI Components
                    </div>
                    <ul className="mt-1.5 space-y-1 text-[13px] text-[#1C1917]">
                      {sec.keyComponents.map((comp) => (
                        <li key={comp}>· {comp}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 border-t border-[#E6E1D8] pt-4 font-mono text-[12px] text-[#57534E]">
              <span className="uppercase tracking-[0.1em] text-[#14532D]">Inter-Page Links: </span>
              {selectedInner.interPageLinks.join('  ·  ')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
