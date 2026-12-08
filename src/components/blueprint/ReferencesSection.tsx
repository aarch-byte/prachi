import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, LayoutGrid, Search, Table } from 'lucide-react';
import type { RegionFilter, SpecialtyFocus } from '../../types/designBlueprint';
import { filterReferenceSites, type RankedReferenceSite } from '../../utils/designScoring';

interface ReferencesSectionProps {
  rankedSites: RankedReferenceSite[];
  onInspectSite: (site: RankedReferenceSite) => void;
}

const REGIONS: RegionFilter[] = ['All', 'UK', 'Australia & NZ', 'North America', 'India'];
const SPECIALTIES: SpecialtyFocus[] = [
  'All',
  'Physio & MSK',
  'Hydrotherapy / Aquatic',
  'Spine & Chiropractic',
  'Sports Medicine',
];

export function ReferencesSection({ rankedSites, onInspectSite }: ReferencesSectionProps) {
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState<RegionFilter>('All');
  const [specialty, setSpecialty] = useState<SpecialtyFocus>('All');
  const [topFiveOnly, setTopFiveOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'gallery' | 'matrix'>('gallery');

  const filtered = useMemo(
    () =>
      filterReferenceSites(rankedSites, {
        query,
        region,
        specialty,
        topFiveOnly,
      }),
    [rankedSites, query, region, specialty, topFiveOnly],
  );

  return (
    <section aria-labelledby="references-heading" className="space-y-8">
      {/* Editorial Section Intro */}
      <div className="grid gap-6 border-b border-[#E6E1D8] pb-8 lg:grid-cols-[1.5fr_1fr] lg:items-end">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
            Deliverables 01 & 02 · Live Browser Audit
          </p>
          <h1
            id="references-heading"
            className="mt-2 font-serif text-[34px] font-medium leading-[1.1] tracking-[-0.02em] text-[#1C1917] sm:text-[44px]"
          >
            18 live physiotherapy, hydrotherapy & spine clinic websites audited
          </h1>
          <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-[#57534E]">
            Every benchmark below is a real, operating clinical website inspected live in headless
            Chromium—never templates, Behance mockups, or Dribbble concepts. Click any site to open
            its captured screenshots, extracted HEX tokens, font stack, and inner-page architecture.
          </p>
        </div>

        {/* Summary Ledger (4 crisp tabular figures) */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-[#E6E1D8] pt-4 sm:grid-cols-4 lg:grid-cols-2 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
              Live Audited
            </div>
            <div className="mt-1 font-mono text-[26px] font-medium tabular-nums text-[#1C1917]">
              18
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
              Countries
            </div>
            <div className="mt-1 font-mono text-[26px] font-medium tabular-nums text-[#1C1917]">
              6
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
              Hydrotherapy Benchmarks
            </div>
            <div className="mt-1 font-mono text-[26px] font-medium tabular-nums text-[#0D7490]">
              4
            </div>
          </div>
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
              Indian Clinics
            </div>
            <div className="mt-1 font-mono text-[26px] font-medium tabular-nums text-[#14532D]">
              4
            </div>
          </div>
        </div>
      </div>

      {/* Filter & View Controls */}
      <div className="flex flex-col gap-4 rounded-lg border border-[#E6E1D8] bg-white p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by clinic name, font, HEX code, country, or specialty..."
              className="h-10 w-full rounded-md border border-[#E6E1D8] bg-[#FBF9F5] pl-9 pr-3 text-[14px] text-[#1C1917] placeholder:text-[#78716C] focus:border-[#14532D] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-md border border-[#E6E1D8] bg-[#FBF9F5] px-3 text-[13px] font-medium text-[#1C1917]">
              <input
                type="checkbox"
                checked={topFiveOnly}
                onChange={(e) => setTopFiveOnly(e.target.checked)}
                className="h-4 w-4 accent-[#14532D]"
              />
              <span className="whitespace-nowrap">Top 5 Only</span>
            </label>

            <div className="inline-flex h-10 items-center rounded-md border border-[#E6E1D8] bg-[#FBF9F5] p-1">
              <button
                type="button"
                onClick={() => setViewMode('gallery')}
                className={`inline-flex h-8 items-center gap-1.5 rounded px-2.5 text-[12.5px] font-medium transition-colors ${
                  viewMode === 'gallery'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Visual Cards</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('matrix')}
                className={`inline-flex h-8 items-center gap-1.5 rounded px-2.5 text-[12.5px] font-medium transition-colors ${
                  viewMode === 'matrix'
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                <Table className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Audit Table</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-[#E6E1D8] pt-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
              Region:
            </span>
            {REGIONS.map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRegion(r)}
                className={`rounded px-2.5 py-1 text-[12.5px] font-medium transition-colors ${
                  region === r
                    ? 'bg-[#14532D] text-white'
                    : 'bg-[#FBF9F5] text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
              Focus:
            </span>
            {SPECIALTIES.map((sp) => (
              <button
                key={sp}
                type="button"
                onClick={() => setSpecialty(sp)}
                className={`rounded px-2.5 py-1 text-[12.5px] font-medium transition-colors ${
                  specialty === sp
                    ? 'bg-[#0D7490] text-white'
                    : 'bg-[#FBF9F5] text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {sp}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between font-mono text-[12px] text-[#57534E]">
        <span>
          Showing <strong className="tabular-nums text-[#1C1917]">{filtered.length}</strong> of{' '}
          <span className="tabular-nums">{rankedSites.length}</span> live-inspected clinical sites
        </span>
        {(query || region !== 'All' || specialty !== 'All' || topFiveOnly) && (
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setRegion('All');
              setSpecialty('All');
              setTopFiveOnly(false);
            }}
            className="text-[#14532D] underline-offset-4 hover:underline"
          >
            Reset filters
          </button>
        )}
      </div>

      {/* Gallery Grid Mode */}
      {viewMode === 'gallery' ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((site) => (
            <article
              key={site.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#E6E1D8] bg-white transition-colors hover:border-[#14532D]/60"
            >
              {/* Real Captured Screenshot */}
              <button
                type="button"
                onClick={() => onInspectSite(site)}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E6E1D8] bg-[#F4F1EA] text-left focus:outline-none"
              >
                <img
                  src={site.screenshotPath}
                  alt={`Live homepage capture of ${site.name}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                />
                <div className="absolute left-3 top-3 bg-[#1C1917]/88 px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-white">
                  #{site.rank} · {site.weightedScore.toFixed(1)}
                </div>
              </button>

              {/* Editorial Card Body */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                  <span className="truncate">
                    {site.country} · {site.specialty}
                  </span>
                  {site.isPrimaryInspiration ? (
                    <span className="shrink-0 font-semibold text-[#14532D]">Primary Pick</span>
                  ) : site.isTopFive ? (
                    <span className="shrink-0 font-semibold text-[#0D7490]">Top 5</span>
                  ) : null}
                </div>

                <h2 className="mt-1.5 font-serif text-[21px] font-medium leading-snug text-[#1C1917]">
                  <button
                    type="button"
                    onClick={() => onInspectSite(site)}
                    className="text-left hover:text-[#14532D] focus:outline-none"
                  >
                    {site.name}
                  </button>
                </h2>

                <p className="mt-2 line-clamp-2 text-[13.5px] leading-relaxed text-[#57534E]">
                  {site.visualIdentity}
                </p>

                {/* Live HEX Swatch Strip & Computed Font */}
                <div className="mt-4 space-y-2 border-t border-[#E6E1D8] pt-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5" aria-label="Extracted HEX palette">
                      {site.palette.slice(0, 5).map((sw) => (
                        <span
                          key={sw.hex + sw.role}
                          title={`${sw.role}: ${sw.hex}`}
                          className="h-4 w-4 rounded-[3px] border border-[#1C1917]/15"
                          style={{ backgroundColor: sw.hex }}
                        />
                      ))}
                    </div>
                    <span className="truncate font-mono text-[11px] text-[#57534E]">
                      {site.typography.headingFont}
                    </span>
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-[#E6E1D8] pt-3">
                  <button
                    type="button"
                    onClick={() => onInspectSite(site)}
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#14532D] hover:underline"
                  >
                    <span>Inspect Full Audit</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <a
                    href={site.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-mono text-[11px] text-[#57534E] hover:text-[#1C1917]"
                  >
                    <span>Live URL</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Audit Comparison Table Mode */
        <div className="overflow-x-auto rounded-lg border border-[#E6E1D8] bg-white">
          <table className="w-full min-w-[820px] border-collapse text-left text-[13.5px]">
            <thead>
              <tr className="border-b border-[#E6E1D8] bg-[#F6F3EC] font-mono text-[11px] uppercase tracking-[0.12em] text-[#57534E]">
                <th className="px-4 py-3">Rank</th>
                <th className="px-4 py-3">Clinic & Live URL</th>
                <th className="px-4 py-3">Country / Focus</th>
                <th className="px-4 py-3">Computed Fonts</th>
                <th className="px-4 py-3">Extracted HEX</th>
                <th className="px-4 py-3 text-right">Score</th>
                <th className="px-4 py-3 text-right">Audit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E6E1D8]">
              {filtered.map((site) => (
                <tr key={site.id} className="hover:bg-[#FBF9F5]">
                  <td className="px-4 py-3.5 font-mono font-medium tabular-nums text-[#1C1917]">
                    #{site.rank}
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="font-medium text-[#1C1917]">{site.name}</div>
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-[11px] text-[#14532D] hover:underline"
                    >
                      {site.url.replace(/^https?:\/\//, '')}
                    </a>
                  </td>
                  <td className="px-4 py-3.5 text-[#57534E]">
                    <div>{site.country}</div>
                    <div className="font-mono text-[11px]">{site.specialty}</div>
                  </td>
                  <td className="px-4 py-3.5 text-[#1C1917]">
                    <div>{site.typography.headingFont}</div>
                    <div className="text-[12px] text-[#57534E]">{site.typography.bodyFont}</div>
                  </td>
                  <td className="px-4 py-3.5">
                    <div className="flex items-center gap-1">
                      {site.palette.slice(0, 4).map((sw) => (
                        <span
                          key={sw.hex + sw.role}
                          title={`${sw.role} (${sw.hex})`}
                          className="h-4 w-4 rounded-[2px] border border-[#1C1917]/15"
                          style={{ backgroundColor: sw.hex }}
                        />
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-right font-mono font-semibold tabular-nums text-[#14532D]">
                    {site.weightedScore.toFixed(1)}
                  </td>
                  <td className="px-4 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onInspectSite(site)}
                      className="font-medium text-[#14532D] hover:underline"
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
