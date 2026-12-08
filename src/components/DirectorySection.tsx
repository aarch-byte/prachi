import { Bookmark, BookmarkCheck, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { BusinessRecord, IndustryGroup, WebsiteStatusCode } from '../types/research';
import { filterAndSortBusinesses, WEBSITE_STATUS_META } from '../utils/researchScoring';

interface DirectorySectionProps {
  businesses: BusinessRecord[];
  initialGroup: IndustryGroup | 'All';
  shortlistedIds: string[];
  onToggleShortlist: (businessId: string) => void;
  onInspectBusiness: (business: BusinessRecord) => void;
}

const GROUPS: (IndustryGroup | 'All')[] = [
  'All',
  'Healthcare and Medical',
  'Health-Tech and Medical Innovation',
  'Social Enterprises and NGOs',
  'Unique Creative and Manufacturing',
  'Other Innovative Local Businesses',
];

const STATUS_FILTERS: { code: WebsiteStatusCode | 'All'; label: string }[] = [
  { code: 'All', label: 'All Statuses' },
  { code: 'A', label: 'Cat A: No Website' },
  { code: 'B', label: 'Cat B: Social Only' },
  { code: 'C', label: 'Cat C: Outdated' },
  { code: 'D', label: 'Cat D: Existing Site' },
  { code: 'E', label: 'Cat E: Uncertain' },
];

export function DirectorySection({
  businesses,
  initialGroup,
  shortlistedIds,
  onToggleShortlist,
  onInspectBusiness,
}: DirectorySectionProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGroup, setSelectedGroup] = useState<IndustryGroup | 'All'>(initialGroup);
  const [selectedStatus, setSelectedStatus] = useState<WebsiteStatusCode | 'All'>('All');
  const [sortBy, setSortBy] = useState<'opportunity' | 'status' | 'name'>('opportunity');
  const [shortlistedOnly, setShortlistedOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'table' | 'grouped'>('table');

  const filtered = useMemo(
    () =>
      filterAndSortBusinesses(businesses, {
        searchQuery,
        group: selectedGroup,
        websiteStatus: selectedStatus,
        sortBy,
        shortlistedOnly,
        shortlistedIds,
      }),
    [businesses, searchQuery, selectedGroup, selectedStatus, sortBy, shortlistedOnly, shortlistedIds]
  );

  const groupedEntries = useMemo(() => {
    const order: IndustryGroup[] = [
      'Healthcare and Medical',
      'Health-Tech and Medical Innovation',
      'Social Enterprises and NGOs',
      'Unique Creative and Manufacturing',
      'Other Innovative Local Businesses',
    ];
    return order
      .map((group) => ({
        group,
        items: filtered.filter((b) => b.group === group),
      }))
      .filter((entry) => entry.items.length > 0);
  }, [filtered]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedGroup('All');
    setSelectedStatus('All');
    setShortlistedOnly(false);
  };

  return (
    <div className="py-10 space-y-8 pb-20">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-stone-200 pb-6">
        <div className="space-y-1.5">
          <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
            Master Audit Registry · {businesses.length} Verified Entities
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-stone-900">
            Hubballi Local Business Directory &amp; Website Audit
          </h1>
          <p className="text-sm text-stone-600 max-w-2xl">
            Every entry includes live website verification (Categories A–E), verified addresses,
            operational proof, and supporting sources. Select any row to inspect the full record.
          </p>
        </div>

        {/* View Mode Segmented Control */}
        <div className="inline-flex items-center p-1 bg-stone-200/70 rounded-md self-start lg:self-auto shrink-0">
          <button
            type="button"
            onClick={() => setViewMode('table')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'table'
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Comparison Table
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grouped')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'grouped'
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Grouped by Sector
          </button>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <label htmlFor="directory-search" className="sr-only">
              Search businesses by name, locality, doctor, or service
            </label>
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="directory-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, locality (e.g. Keshwapur), service, doctor..."
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#14532D]"
            />
          </div>

          {/* Group Select */}
          <div className="md:col-span-3">
            <label htmlFor="group-filter" className="sr-only">
              Filter by industry group
            </label>
            <select
              id="group-filter"
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value as IndustryGroup | 'All')}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-800 focus:outline-none focus:border-[#14532D]"
            >
              {GROUPS.map((g) => (
                <option key={g} value={g}>
                  {g === 'All' ? 'All 5 Industry Groups' : g}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Select */}
          <div className="md:col-span-2">
            <label htmlFor="sort-filter" className="sr-only">
              Sort businesses
            </label>
            <select
              id="sort-filter"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'opportunity' | 'status' | 'name')}
              className="w-full px-3.5 py-2.5 text-sm bg-white border border-stone-300 rounded-md text-stone-800 focus:outline-none focus:border-[#14532D]"
            >
              <option value="opportunity">Sort: Opportunity</option>
              <option value="status">Sort: Website Gap</option>
              <option value="name">Sort: Name (A–Z)</option>
            </select>
          </div>

          {/* Shortlist Filter Toggle */}
          <div className="md:col-span-2">
            <button
              type="button"
              onClick={() => setShortlistedOnly((prev) => !prev)}
              aria-pressed={shortlistedOnly}
              className={`w-full h-full min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                shortlistedOnly
                  ? 'bg-[#14532D] text-[#FBF9F5] border-[#14532D]'
                  : 'bg-white text-stone-700 border-stone-300 hover:bg-stone-100'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">Saved ({shortlistedIds.length})</span>
            </button>
          </div>
        </div>

        {/* Interactive Website Status Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="group"
            aria-label="Filter by website availability classification"
            className="flex flex-wrap items-center gap-1.5"
          >
            {STATUS_FILTERS.map((sf) => {
              const active = selectedStatus === sf.code;
              return (
                <button
                  key={sf.code}
                  type="button"
                  onClick={() => setSelectedStatus(sf.code)}
                  aria-pressed={active}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-stone-900 text-[#FBF9F5] border-stone-900'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-stone-400'
                  }`}
                >
                  {sf.label}
                </button>
              );
            })}
          </div>

          <div
            data-testid="directory-count"
            className="text-xs font-mono text-stone-500 tabular-nums"
          >
            Showing {filtered.length} of {businesses.length} verified records
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="border border-stone-200 bg-white rounded-lg p-12 text-center space-y-3">
          <h3 className="font-serif text-xl text-stone-900">No matching businesses found</h3>
          <p className="text-sm text-stone-600 max-w-md mx-auto">
            Try clearing your search term or switching back to all website verification categories.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#14532D] rounded-md hover:bg-[#114224] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'table' ? (
        /* Comparison Table View */
        <div className="bg-white border border-stone-200 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-[#F7F4EE] text-xs font-mono uppercase tracking-wider text-stone-500">
                  <th className="py-3.5 px-4 font-medium">Business Name</th>
                  <th className="py-3.5 px-4 font-medium">Category</th>
                  <th className="py-3.5 px-4 font-medium">Location</th>
                  <th className="py-3.5 px-4 font-medium">What Makes It Unique</th>
                  <th className="py-3.5 px-4 font-medium whitespace-nowrap">Website Status</th>
                  <th className="py-3.5 px-4 font-medium whitespace-nowrap">Opportunity</th>
                  <th className="py-3.5 px-4 font-medium text-right">Record</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-sm">
                {filtered.map((b) => {
                  const saved = shortlistedIds.includes(b.id);
                  return (
                    <tr
                      key={b.id}
                      className="hover:bg-[#FBF9F5] transition-colors align-top"
                    >
                      <td className="py-4 px-4 min-w-[200px]">
                        <button
                          type="button"
                          onClick={() => onInspectBusiness(b)}
                          className="text-left font-medium text-stone-900 hover:text-[#14532D] transition-colors"
                        >
                          {b.name}
                        </button>
                        <div className="text-xs text-stone-500 mt-0.5">
                          {b.group}
                          {b.isTopTen ? ` · Top 10 (#${b.topTenRank})` : ''}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-stone-700 min-w-[160px]">{b.category}</td>
                      <td className="py-4 px-4 text-stone-700 min-w-[140px]">
                        <div>{b.locality}</div>
                        <div className="text-xs text-stone-500">{b.city}</div>
                      </td>
                      <td className="py-4 px-4 text-stone-600 leading-relaxed min-w-[260px] max-w-md">
                        {b.uniqueness}
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap font-mono text-xs">
                        <span
                          className={
                            b.websiteStatus === 'A' || b.websiteStatus === 'B'
                              ? 'text-[#14532D] font-medium'
                              : b.websiteStatus === 'C'
                                ? 'text-[#92400E] font-medium'
                                : 'text-stone-500'
                          }
                        >
                          {WEBSITE_STATUS_META[b.websiteStatus].shortLabel}
                        </span>
                      </td>
                      <td className="py-4 px-4 whitespace-nowrap text-xs font-medium text-stone-800">
                        {b.websiteOpportunity}
                      </td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onToggleShortlist(b.id)}
                            aria-label={
                              saved
                                ? `Remove ${b.name} from shortlist`
                                : `Save ${b.name} to shortlist`
                            }
                            className="p-1.5 rounded text-stone-500 hover:text-[#14532D] hover:bg-stone-100 transition-colors"
                          >
                            {saved ? (
                              <BookmarkCheck className="w-4 h-4 text-[#14532D]" aria-hidden="true" />
                            ) : (
                              <Bookmark className="w-4 h-4" aria-hidden="true" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => onInspectBusiness(b)}
                            className="px-2.5 py-1.5 text-xs font-medium text-stone-800 border border-stone-300 rounded hover:border-[#14532D] hover:text-[#14532D] transition-colors whitespace-nowrap"
                          >
                            Inspect
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Grouped by 5 Required Sectors View */
        <div className="space-y-12">
          {groupedEntries.map(({ group, items }) => (
            <section key={group} className="space-y-4">
              <div className="flex items-baseline justify-between border-b border-stone-200 pb-2.5">
                <h2 className="font-serif text-2xl font-medium text-stone-900">{group}</h2>
                <span className="text-xs font-mono text-stone-500 tabular-nums">
                  {items.length} verified {items.length === 1 ? 'entity' : 'entities'}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {items.map((b) => {
                  const saved = shortlistedIds.includes(b.id);
                  return (
                    <article
                      key={b.id}
                      className="bg-white border border-stone-200 rounded-lg p-5 flex flex-col justify-between space-y-4"
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2 text-xs font-mono text-stone-500">
                          <span
                            className={
                              b.websiteStatus === 'A' || b.websiteStatus === 'B'
                                ? 'text-[#14532D] font-medium'
                                : b.websiteStatus === 'C'
                                  ? 'text-[#92400E] font-medium'
                                  : 'text-stone-500'
                            }
                          >
                            {WEBSITE_STATUS_META[b.websiteStatus].shortLabel}
                          </span>
                          <span>
                            {b.locality}, {b.city}
                          </span>
                        </div>

                        <h3 className="font-serif text-xl font-medium text-stone-900">{b.name}</h3>
                        <p className="text-xs text-stone-500">{b.category}</p>
                        <p className="text-sm text-stone-600 leading-relaxed">{b.uniqueness}</p>

                        <div className="text-xs text-stone-500 pt-1 space-y-0.5">
                          <div>
                            <span className="font-medium text-stone-700">Address:</span> {b.address}
                          </div>
                          <div>
                            <span className="font-medium text-stone-700">Contact:</span> {b.phone}
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-stone-200 flex items-center justify-between gap-3">
                        <span className="text-xs font-mono text-stone-600">
                          Opportunity: {b.websiteOpportunity}
                        </span>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => onToggleShortlist(b.id)}
                            aria-label={
                              saved
                                ? `Remove ${b.name} from shortlist`
                                : `Save ${b.name} to shortlist`
                            }
                            className="text-xs font-medium text-stone-600 hover:text-[#14532D] whitespace-nowrap"
                          >
                            {saved ? 'Saved' : 'Save'}
                          </button>
                          <button
                            type="button"
                            onClick={() => onInspectBusiness(b)}
                            className="text-xs font-medium text-[#14532D] hover:underline whitespace-nowrap"
                          >
                            Full Audit →
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
