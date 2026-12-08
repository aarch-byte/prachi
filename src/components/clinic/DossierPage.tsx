import { ArrowLeft, Check, ExternalLink, Globe, Layers, Sparkles, Terminal } from 'lucide-react';
import {
  DOSSIER_DOCUMENTATION,
  SANMATI_CLINIC_INFO,
} from '../../data/sanmatiClinicData';
import type { ClinicPageId } from '../../utils/clinicHelpers';

interface DossierPageProps {
  onNavigate: (page: ClinicPageId, slug?: string) => void;
}

const DESIGN_TOKENS = [
  { name: 'Warm Paper Canvas', hex: '#FBF9F5', usage: 'Primary page ground & editorial surfaces' },
  { name: 'Deep Forest Slate', hex: '#122B24', usage: 'Sticky header, dark hero canvas & footer' },
  { name: 'Clinical Forest', hex: '#14532D', usage: 'Primary trust accents, active links & CTA band' },
  { name: 'Hydrotherapy Aqua', hex: '#0D7490', usage: 'Indoor Aqua Therapy pool cues & numeric metrics' },
  { name: 'Calm Botanical Sage', hex: '#E7F0EC', usage: 'Alternating editorial storytelling bands' },
  { name: 'Deep Slate Ink', hex: '#1C1917', usage: 'Primary readable heading & body typography' },
];

const SITE_ARCHITECTURE = [
  { route: '#/', page: 'Home', purpose: 'Hero (#1), Trust Ledger, Brand Split, 6 Services, Aqua Scroll (#2), Body-Zone Explorer (#3), Dr. Yalgi, Stories & YouTube.' },
  { route: '#/services/:slug', page: 'Services & Modality Detail', purpose: 'Sticky 6-therapy switcher with conditions helped, 3-step protocol, FAQs, and pre-filled booking.' },
  { route: '#/aqua-therapy', page: 'Indoor Aqua Therapy', purpose: 'Dedicated flagship hydrotherapy page with buoyancy unloading science, non-swimmer safety & checklist.' },
  { route: '#/about', page: 'About & Clinician', purpose: 'Dr. Harsha Bharatraj Yalgi (BPT, MHM) biography, Diagnose-Restore-Sustain model & doctor referrals.' },
  { route: '#/resources', page: 'Videos, Gallery & FAQs', purpose: 'Filterable @SanmatiPhysiotherapyClinic YouTube hub, honestly labeled clinic gallery & patient FAQs.' },
  { route: '#/contact', page: 'Contact & Booking', purpose: 'Validated +91 appointment request form, WhatsApp handoff, click-to-call & Keshwapur Google Map.' },
];

export function DossierPage({ onNavigate }: DossierPageProps) {
  return (
    <div className="bg-[#FBF9F5] pt-16 sm:pt-[74px]">
      {/* Header Band */}
      <section className="border-b border-[#E5E0D6] bg-[#122B24] py-14 text-white sm:py-18">
        <div className="mx-auto max-w-[1160px] px-4 sm:px-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-1.5 font-mono text-[11.5px] uppercase tracking-[0.14em] text-[#CBEAE0] hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Live Clinic Website</span>
          </button>

          <h1 className="mt-4 font-serif text-[34px] font-normal leading-[1.08] tracking-[-0.02em] sm:text-[48px]">
            Design, Animation &amp; <em className="italic text-[#7DD3FC]">Deployment Dossier</em>
          </h1>
          <p className="mt-3 max-w-3xl text-[15.5px] leading-relaxed text-[#E7F0EC]/88">
            Complete Phase 1–8 architecture documentation for{' '}
            <strong className="font-semibold text-white">{SANMATI_CLINIC_INFO.name}</strong>{' '}
            (Keshwapur, Hubballi), documenting our live inspection of primary reference{' '}
            <strong className="font-semibold text-white">Bodyset (UK)</strong>, bespoke design
            system, Three Signature Animations, photo replacement checklist, and static deployment
            steps for GitHub Pages and Vercel.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-[1160px] space-y-16 px-4 py-14 sm:px-6 sm:py-18">
        {/* Phase 1: Reference Website Analysis */}
        <section>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5E0D6] pb-4">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
                Phase 1 · Live Reference Website Analysis
              </div>
              <h2 className="mt-1 font-serif text-[28px] font-medium text-[#1C1917]">
                Primary Reference: {DOSSIER_DOCUMENTATION.referenceAnalysis.siteName}
              </h2>
            </div>
            <a
              href={DOSSIER_DOCUMENTATION.referenceAnalysis.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#0D7490] hover:underline"
            >
              <span>{DOSSIER_DOCUMENTATION.referenceAnalysis.url}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {DOSSIER_DOCUMENTATION.referenceAnalysis.inspectedFindings.map((item) => (
              <div
                key={item.area}
                className="rounded-xl border border-[#E5E0D6] bg-white p-5"
              >
                <h3 className="font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#14532D]">
                  {item.area}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#57534E]">{item.details}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Phase 2: Original Sanmati Design System */}
        <section>
          <div className="border-b border-[#E5E0D6] pb-4">
            <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
              Phase 2 · Adapted Original Visual Identity
            </div>
            <h2 className="mt-1 font-serif text-[28px] font-medium text-[#1C1917]">
              Sanmati Design System Tokens &amp; Typography
            </h2>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {DESIGN_TOKENS.map((token) => (
              <div
                key={token.hex}
                className="flex items-center gap-4 rounded-xl border border-[#E5E0D6] bg-white p-4"
              >
                <div
                  className="h-12 w-12 shrink-0 rounded-lg border border-black/10"
                  style={{ backgroundColor: token.hex }}
                />
                <div className="min-w-0">
                  <div className="font-sans text-[14px] font-semibold text-[#1C1917]">
                    {token.name}
                  </div>
                  <div className="font-mono text-[12px] text-[#0D7490]">{token.hex}</div>
                  <div className="mt-0.5 text-[12px] text-[#57534E]">{token.usage}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-5 rounded-xl border border-[#E5E0D6] bg-white p-6 md:grid-cols-3">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                Display Editorial Serif
              </div>
              <div className="mt-1 font-serif text-[24px] italic text-[#14532D]">Fraunces</div>
              <p className="mt-1 text-[13px] text-[#57534E]">
                Expressive italic emphasis words in hero and section titles, honoring Bodyset’s
                editorial rhythm.
              </p>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                Primary Clinical Sans
              </div>
              <div className="mt-1 font-sans text-[24px] font-semibold text-[#1C1917]">
                Plus Jakarta Sans
              </div>
              <p className="mt-1 text-[13px] text-[#57534E]">
                High-legibility geometric grotesque for body copy (15.5–17px), navigation, and form
                controls.
              </p>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                Clinical Metrics Mono
              </div>
              <div className="mt-1 font-mono text-[22px] font-medium text-[#0D7490]">
                IBM Plex Mono
              </div>
              <p className="mt-1 text-[13px] text-[#57534E]">
                Tabular numbers for buoyancy offload metrics (32% / 50% / 70%), phone numbers, and
                eyebrow labels.
              </p>
            </div>
          </div>
        </section>

        {/* Phase 3: 5 Original Animation Concepts & Three Standout Signature Animations */}
        <section>
          <div className="border-b border-[#E5E0D6] pb-4">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D7490]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Phase 3 · Motion Strategy &amp; Signature Animations</span>
            </div>
            <h2 className="mt-1 font-serif text-[28px] font-medium text-[#1C1917]">
              5 Original Concepts → 3 Implemented Signature Animations
            </h2>
          </div>

          <div className="mt-6 space-y-4">
            {DOSSIER_DOCUMENTATION.fiveAnimationConcepts.map((concept) => {
              const selected = concept.name.includes('SELECTED');
              return (
                <div
                  key={concept.name}
                  className={`rounded-xl border p-5 ${
                    selected
                      ? 'border-[#14532D]/35 bg-white'
                      : 'border-[#E5E0D6] bg-[#F5F2EB]/70'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-sans text-[15.5px] font-semibold text-[#1C1917]">
                      {concept.name}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#0D7490]">
                      {concept.where}
                    </span>
                  </div>
                  <div className="mt-2.5 grid gap-3 text-[13.5px] leading-relaxed text-[#57534E] md:grid-cols-3">
                    <div>
                      <strong className="font-semibold text-[#1C1917]">Trigger: </strong>
                      {concept.trigger}
                    </div>
                    <div>
                      <strong className="font-semibold text-[#1C1917]">Behavior: </strong>
                      {concept.behavior}
                    </div>
                    <div>
                      <strong className="font-semibold text-[#1C1917]">Clinical Relevance: </strong>
                      {concept.relevance}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Phase 4: Sitemap & Architecture */}
        <section>
          <div className="border-b border-[#E5E0D6] pb-4">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Phase 4 · Multi-Page Architecture</span>
            </div>
            <h2 className="mt-1 font-serif text-[28px] font-medium text-[#1C1917]">
              Hash-Routed Sitemap (Zero 404s on GitHub Pages)
            </h2>
          </div>

          <div className="mt-6 overflow-x-auto rounded-xl border border-[#E5E0D6] bg-white">
            <table className="w-full text-left text-[14px]">
              <thead className="border-b border-[#E5E0D6] bg-[#FBF9F5] font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                <tr>
                  <th className="px-4 py-3">Route</th>
                  <th className="px-4 py-3">Page</th>
                  <th className="px-4 py-3">Primary Function</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE5]">
                {SITE_ARCHITECTURE.map((row) => (
                  <tr key={row.route}>
                    <td className="whitespace-nowrap px-4 py-3 font-mono text-[12.5px] text-[#0D7490]">
                      {row.route}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 font-semibold text-[#1C1917]">
                      {row.page}
                    </td>
                    <td className="px-4 py-3 text-[#57534E]">{row.purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Phase 7 & 8: Local Run, GitHub Pages & Vercel Deployment + QA */}
        <section className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-[#E5E0D6] bg-white p-6">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Phase 7 · Static Deployment Guide</span>
            </div>
            <h2 className="mt-1.5 font-serif text-[24px] font-medium text-[#1C1917]">
              Run Locally, GitHub Pages &amp; Vercel
            </h2>

            <div className="mt-4 space-y-4 text-[13.5px] leading-relaxed text-[#57534E]">
              <div>
                <div className="font-semibold text-[#1C1917]">1. Local Development</div>
                <pre className="mt-1.5 overflow-x-auto rounded-lg bg-[#122B24] p-3 font-mono text-[12px] text-[#E7F0EC]">
{`npm install
npm run dev
npm run build`}
                </pre>
              </div>
              <div>
                <div className="font-semibold text-[#1C1917]">
                  2. GitHub Pages (Relative Base Ready)
                </div>
                <p className="mt-1">
                  <code className="font-mono text-[12px] text-[#0D7490]">vite.config.ts</code> uses{' '}
                  <code className="font-mono text-[12px] text-[#0D7490]">base: &apos;./&apos;</code>{' '}
                  and hash routing (<code className="font-mono text-[12px]">#/...</code>). Publish
                  the <code className="font-mono text-[12px]">dist/</code> folder via GitHub
                  Actions or <code className="font-mono text-[12px]">gh-pages</code>—all bundled
                  images and deep links work automatically on sub-paths.
                </p>
              </div>
              <div>
                <div className="font-semibold text-[#1C1917]">3. Vercel (1-Click Static Import)</div>
                <p className="mt-1">
                  Import the repository into Vercel, select Framework Preset{' '}
                  <strong>Vite</strong>, Build Command{' '}
                  <code className="font-mono text-[12px]">npm run build</code>, Output Directory{' '}
                  <code className="font-mono text-[12px]">dist</code>. Zero server keys required.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-xl border border-[#E5E0D6] bg-white p-6">
              <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D7490]">
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Phase 8 · QA Verification Checklist</span>
              </div>
              <ul className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-[#1C1917]">
                {DOSSIER_DOCUMENTATION.qaChecklist.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#D4E1DC] bg-[#E7F0EC]/70 p-6">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
                Real Clinic Photography Replacement Plan
              </div>
              <ul className="mt-3 space-y-2 text-[13px] leading-relaxed text-[#1C1917]">
                {DOSSIER_DOCUMENTATION.photoCollectionChecklist.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
