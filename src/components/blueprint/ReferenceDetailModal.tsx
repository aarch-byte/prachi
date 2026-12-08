import { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, X } from 'lucide-react';
import type { RankedReferenceSite } from '../../utils/designScoring';

interface ReferenceDetailModalProps {
  site: RankedReferenceSite | null;
  onClose: () => void;
}

export function ReferenceDetailModal({ site, onClose }: ReferenceDetailModalProps) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  useEffect(() => {
    setActiveShotIndex(0);
    setCopiedHex(null);
  }, [site?.id]);

  useEffect(() => {
    if (!site) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [site, onClose]);

  if (!site) return null;

  const gallery = [
    {
      label: 'Homepage (1440×900 Live Capture)',
      url: site.url,
      imagePath: site.screenshotPath,
      takeaway: site.heroDesign,
    },
    ...(site.innerScreenshots ?? []),
  ];
  const currentShot = gallery[activeShotIndex] ?? gallery[0];

  const handleCopyHex = (hex: string) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1400);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/60 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="ref-modal-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-[#E6E1D8] bg-[#FBF9F5] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E6E1D8] bg-white px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-[0.13em] text-[#57534E]">
              <span className="text-[#14532D] font-semibold tabular-nums">
                Rank #{site.rank} · {site.weightedScore}/100
              </span>
              <span>·</span>
              <span>{site.country}</span>
              <span>·</span>
              <span>{site.specialty}</span>
              {site.isPrimaryInspiration && (
                <>
                  <span>·</span>
                  <span className="text-[#0D7490] font-semibold">Primary Inspiration</span>
                </>
              )}
            </div>
            <h2
              id="ref-modal-title"
              className="mt-1 font-serif text-[24px] font-medium leading-tight text-[#1C1917] sm:text-[28px]"
            >
              {site.name}
            </h2>
            <a
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 font-mono text-[12px] text-[#14532D] underline-offset-4 hover:underline"
            >
              <span>{site.url}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#E6E1D8] bg-[#FBF9F5] text-[#1C1917] hover:bg-[#EFECE5]"
            aria-label="Close reference audit"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Audit Body */}
        <div className="overflow-y-auto px-5 py-6 sm:px-7">
          {/* Real Live Screenshot Showcase */}
          <div className="overflow-hidden rounded-lg border border-[#E6E1D8] bg-white">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E1D8] bg-[#F6F3EC] px-4 py-2.5">
              <div className="flex flex-wrap items-center gap-2">
                {gallery.map((item, idx) => (
                  <button
                    key={item.imagePath}
                    type="button"
                    onClick={() => setActiveShotIndex(idx)}
                    className={`rounded px-2.5 py-1 text-[12px] font-medium transition-colors ${
                      activeShotIndex === idx
                        ? 'bg-[#14532D] text-white'
                        : 'text-[#57534E] hover:bg-white hover:text-[#1C1917]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <a
                href={currentShot.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-[#14532D] hover:underline"
              >
                Open Live Page <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="aspect-[16/10] w-full bg-[#1C1917]/5">
              <img
                src={currentShot.imagePath}
                alt={`${site.name} — ${currentShot.label}`}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div className="border-t border-[#E6E1D8] px-4 py-3 text-[13px] leading-relaxed text-[#57534E]">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#14532D]">
                Visual Observation:{' '}
              </span>
              {currentShot.takeaway}
            </div>
          </div>

          {/* Extracted Live Palette & Computed Typography */}
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534E]">
                Extracted Live Colour Palette (Click HEX to copy)
              </p>
              <div className="mt-4 divide-y divide-[#E6E1D8]">
                {site.palette.map((swatch) => (
                  <div key={swatch.hex + swatch.role} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="flex items-center gap-3">
                      <span
                        className="h-7 w-7 shrink-0 rounded border border-[#1C1917]/15"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <span className="text-[13px] text-[#1C1917]">{swatch.role}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyHex(swatch.hex)}
                      className="inline-flex items-center gap-1.5 font-mono text-[12px] text-[#57534E] hover:text-[#14532D]"
                    >
                      <span>{swatch.hex}</span>
                      {copiedHex === swatch.hex ? (
                        <Check className="h-3.5 w-3.5 text-[#14532D]" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-lg border border-[#E6E1D8] bg-white p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534E]">
                Computed Typography & Navigation
              </p>
              <dl className="mt-4 space-y-3 text-[14px]">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
                    Heading Font
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#1C1917]">
                    {site.typography.headingFont} ({site.typography.heroScale})
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
                    Body Font
                  </dt>
                  <dd className="mt-0.5 font-medium text-[#1C1917]">{site.typography.bodyFont}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
                    Typography Critique
                  </dt>
                  <dd className="mt-0.5 text-[13px] leading-relaxed text-[#57534E]">
                    {site.typography.notes}
                  </dd>
                </div>
                <div className="border-t border-[#E6E1D8] pt-3">
                  <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
                    Observed Top Navigation Items
                  </dt>
                  <dd className="mt-1.5 font-mono text-[12px] leading-relaxed text-[#1C1917]">
                    {site.navItems.join('  ·  ')}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Weighted Rubric Score Breakdown */}
          <div className="mt-6 rounded-lg border border-[#E6E1D8] bg-white p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534E]">
              Weighted Evaluation Breakdown
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {[
                { label: 'Relevance (25%)', val: site.scores.industryRelevance },
                { label: 'Visual (20%)', val: site.scores.visualDesign },
                { label: 'UX/UI (20%)', val: site.scores.uxUiQuality },
                { label: 'Architecture (15%)', val: site.scores.architecture },
                { label: 'Interactions (10%)', val: site.scores.functionality },
                { label: 'Suitability (10%)', val: site.scores.projectSuitability },
              ].map((m) => (
                <div key={m.label} className="border-t border-[#E6E1D8] pt-2.5">
                  <div className="font-mono text-[11px] text-[#57534E]">{m.label}</div>
                  <div className="mt-1 font-mono text-[22px] font-medium tabular-nums text-[#1C1917]">
                    {m.val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Complete 16-Point Design & UX Analysis */}
          <div className="mt-6 rounded-lg border border-[#E6E1D8] bg-white p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534E]">
              Detailed UI/UX & Visual Inspection
            </p>
            <div className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {[
                { label: 'Visual Identity', val: site.visualIdentity },
                { label: 'Homepage Layout Flow', val: site.homepageLayout },
                { label: 'Navigation & Menu Structure', val: site.navigationStructure },
                { label: 'Hero Section Design', val: site.heroDesign },
                { label: 'Content Arrangement', val: site.contentArrangement },
                { label: 'Image & Illustration Style', val: site.imageryStyle },
                { label: 'Button & CTA Design', val: site.buttonCtaDesign },
                { label: 'Footer Structure', val: site.footerStructure },
                { label: 'Mobile Responsiveness', val: site.mobileResponsiveness },
                { label: 'Animations & Interactions', val: site.animationsInteractions },
              ].map((row) => (
                <div key={row.label} className="border-t border-[#E6E1D8] pt-3">
                  <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#14532D]">
                    {row.label}
                  </div>
                  <p className="mt-1 text-[13.5px] leading-relaxed text-[#1C1917]">{row.val}</p>
                </div>
              ))}
            </div>
            <div className="mt-4 border-t border-[#E6E1D8] pt-4">
              <div className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#14532D]">
                Overall UX/UI Verdict
              </div>
              <p className="mt-1 text-[14px] leading-relaxed text-[#1C1917]">{site.overallUxUi}</p>
            </div>
          </div>

          {/* Full Website Architecture Study */}
          <div className="mt-6 rounded-lg border border-[#E6E1D8] bg-white p-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#57534E]">
              Complete Website Architecture Study (Beyond the Homepage)
            </p>
            <div className="mt-4 divide-y divide-[#E6E1D8]">
              {[
                { label: 'Homepage', val: site.architectureAudit.homepage },
                { label: 'About Us & Team Profiles', val: site.architectureAudit.aboutAndTeam },
                { label: 'Services & Individual Pages', val: site.architectureAudit.servicesAndDetail },
                { label: 'Contact & Booking Flow', val: site.architectureAudit.bookingAndContact },
                { label: 'FAQs & Supporting Pages', val: site.architectureAudit.supportingPages },
              ].map((item) => (
                <div key={item.label} className="grid gap-1 py-3 sm:grid-cols-[210px_1fr] sm:gap-4">
                  <div className="font-mono text-[12px] font-medium text-[#1C1917]">
                    {item.label}
                  </div>
                  <div className="text-[13.5px] leading-relaxed text-[#57534E]">{item.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
