import { Check, Copy, Download, ExternalLink, MapPin, Phone } from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  FINAL_RECOMMENDATION_NARRATIVE,
  HUBBALLI_EDITORIAL_IMAGES,
} from '../data/hubballiBusinesses';
import type { BusinessRecord } from '../types/research';
import { buildOutreachScript, type OutreachChannel } from '../utils/researchScoring';

interface RecommendationSectionProps {
  businesses: BusinessRecord[];
  onInspectBusiness: (business: BusinessRecord) => void;
  onExportReport: () => void;
}

export function RecommendationSection({
  businesses,
  onInspectBusiness,
  onExportReport,
}: RecommendationSectionProps) {
  const topFiveBusinesses = useMemo(
    () => businesses.filter((b) => b.isTopFive),
    [businesses]
  );

  const primary = businesses.find((b) => b.id === FINAL_RECOMMENDATION_NARRATIVE.primaryId)!;
  const runnerUp = businesses.find((b) => b.id === FINAL_RECOMMENDATION_NARRATIVE.runnerUpId)!;

  const [studentName, setStudentName] = useState('');
  const [collegeName, setCollegeName] = useState('Karnataka Institute of Medical Sciences (KIMS), Hubballi');
  const [targetBusinessId, setTargetBusinessId] = useState(primary.id);
  const [channel, setChannel] = useState<OutreachChannel>('in-person');
  const [copied, setCopied] = useState(false);

  const targetBusiness =
    topFiveBusinesses.find((b) => b.id === targetBusinessId) ?? primary;

  const scriptText = useMemo(
    () =>
      buildOutreachScript({
        studentName,
        collegeName,
        business: targetBusiness,
        channel,
      }),
    [studentName, collegeName, targetBusiness, channel]
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(scriptText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <div className="py-10 space-y-14 pb-20">
      {/* Primary Recommendation Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch border-b border-stone-200 pb-12">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <p className="text-xs font-mono uppercase tracking-widest text-[#14532D]">
              Final Verdict · #1 Recommended Project · Weighted Score 92.25 / 100
            </p>
            <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight leading-[1.12] text-stone-900">
              {FINAL_RECOMMENDATION_NARRATIVE.headline}
            </h1>
            <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-prose">
              {FINAL_RECOMMENDATION_NARRATIVE.subheadline}
            </p>
          </div>

          <div className="bg-white border border-stone-200 rounded-lg p-5 space-y-2.5 text-sm">
            <div className="text-xs font-mono uppercase tracking-wider text-stone-500">
              Verified Practice Snapshot
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-stone-800">
              <div>
                <span className="text-stone-500 block text-xs">Lead Clinician</span>
                <span className="font-medium">{primary.ownerOrFounder}</span>
              </div>
              <div>
                <span className="text-stone-500 block text-xs">Verified Phone</span>
                <span className="font-mono inline-flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                  {primary.phone}
                </span>
              </div>
              <div className="sm:col-span-2">
                <span className="text-stone-500 block text-xs">Complete Address</span>
                <span className="inline-flex items-start gap-1">
                  <MapPin className="w-3.5 h-3.5 text-stone-400 mt-1 shrink-0" aria-hidden="true" />
                  <span>{primary.address}</span>
                </span>
              </div>
            </div>
            <div className="pt-2 border-t border-stone-200 flex flex-wrap items-center gap-4 text-xs">
              <button
                type="button"
                onClick={() => onInspectBusiness(primary)}
                className="font-medium text-[#14532D] hover:underline"
              >
                Inspect Full Verification Audit →
              </button>
              <a
                href={primary.socialMediaLinks[0]?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-stone-600 hover:text-stone-900 hover:underline"
              >
                <span>Clinic YouTube Channel</span>
                <ExternalLink className="w-3 h-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <figure className="lg:col-span-5 flex flex-col">
          <div className="flex-1 min-h-[260px] rounded-lg overflow-hidden border border-stone-200 bg-stone-100">
            <img
              src={HUBBALLI_EDITORIAL_IMAGES.hydrotherapyConcept}
              alt="Illustrative architectural visual of a modern indoor clinical hydrotherapy rehabilitation pool"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="text-xs font-serif italic text-stone-500 mt-2">
            Fig. 2 — Illustrative hydrotherapy visual representing Sanmati Physiotherapy Clinic’s
            core local clinical differentiator in Keshwapur.
          </figcaption>
        </figure>
      </section>

      {/* Five Structured Justification Pillars */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-8 max-w-prose">
          <div className="space-y-2.5">
            <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
              01. Selection Rationale
            </p>
            <h2 className="font-serif text-2xl font-medium text-stone-900">
              Why Sanmati Physiotherapy Clinic Was Selected
            </h2>
            <p className="text-sm sm:text-[15px] text-stone-700 leading-relaxed">
              {FINAL_RECOMMENDATION_NARRATIVE.whySelected}
            </p>
          </div>

          <div className="space-y-3">
            <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
              02. Comparative Advantage
            </p>
            <h2 className="font-serif text-2xl font-medium text-stone-900">
              Why It Outperforms the Other Top 5 Candidates
            </h2>
            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {FINAL_RECOMMENDATION_NARRATIVE.whyBetterThanOthers.map((item) => (
                <div key={item.comparedTo} className="py-4 space-y-1">
                  <h3 className="font-sans text-sm font-semibold text-stone-900">
                    vs. {item.comparedTo}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{item.reason}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
              03. Digital Problem Solved
            </p>
            <h2 className="font-serif text-2xl font-medium text-stone-900">
              What Real Gap Your Website Will Solve
            </h2>
            <p className="text-sm sm:text-[15px] text-stone-700 leading-relaxed">
              {FINAL_RECOMMENDATION_NARRATIVE.problemSolved}
            </p>
          </div>
        </div>

        {/* Right Column: Standout Features + #2 Alternative Note */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-stone-200 rounded-lg p-6 space-y-4">
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-[#14532D]">
                04. Prototype Differentiation
              </p>
              <h3 className="font-serif text-xl font-medium text-stone-900 mt-1">
                What Will Make Your MBBS Prototype Stand Out
              </h3>
            </div>
            <ul className="space-y-3 text-sm text-stone-700 leading-relaxed list-disc pl-5">
              {FINAL_RECOMMENDATION_NARRATIVE.standoutPrototypeFeatures.map((feat) => (
                <li key={feat}>{feat}</li>
              ))}
            </ul>
          </div>

          <div className="bg-[#F7F4EE] border border-stone-200 rounded-lg p-6 space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-stone-600">
              Strongest Pro-Bono Alternative · Rank #2 (91.75)
            </p>
            <h3 className="font-serif text-lg font-medium text-stone-900">{runnerUp.name}</h3>
            <p className="text-sm text-stone-600 leading-relaxed">
              If your college faculty prioritizes charitable public health over a private clinical
              practice—and you have extra lead time to coordinate with Majethia Foundation and KCTRI
              trustees—building North Karnataka’s first hospice website is an extraordinarily
              meaningful alternative.
            </p>
            <button
              type="button"
              onClick={() => onInspectBusiness(runnerUp)}
              className="text-xs font-medium text-[#14532D] hover:underline"
            >
              Review Ramila Prashanti Mandir Audit →
            </button>
          </div>
        </aside>
      </section>

      {/* Owner Approach Roadmap + Interactive Outreach Script Builder */}
      <section className="border-t border-stone-200 pt-10 space-y-8">
        <div className="space-y-1.5">
          <p className="text-xs font-mono uppercase tracking-widest text-stone-500">
            05. Field Execution &amp; Permission Protocol
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-stone-900">
            How to Approach the Owner Ethically for Permission &amp; Verified Content
          </h2>
        </div>

        {/* 4 Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {FINAL_RECOMMENDATION_NARRATIVE.approachSteps.map((step, idx) => {
            const [titlePart, ...rest] = step.split(':');
            return (
              <div
                key={titlePart}
                className="bg-white border border-stone-200 rounded-lg p-5 space-y-2"
              >
                <div className="text-xs font-mono text-[#14532D] font-medium">
                  0{idx + 1} · Field Step
                </div>
                <h3 className="font-serif text-base font-medium text-stone-900">
                  {titlePart.replace(/^Step \d+ — /, '')}
                </h3>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {rest.join(':').trim()}
                </p>
              </div>
            );
          })}
        </div>

        {/* Interactive Outreach Kit */}
        <div className="bg-white border border-stone-200 rounded-lg p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-4">
            <div>
              <h3 className="font-serif text-xl font-medium text-stone-900">
                Interactive Owner Outreach Script Builder
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
                Customize a zero-pressure student introduction tailored to any of the Top 5 Hubballi
                candidates.
              </p>
            </div>
            <button
              type="button"
              onClick={onExportReport}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-800 border border-stone-300 rounded-md hover:bg-stone-100 transition-colors whitespace-nowrap shrink-0 self-start sm:self-auto"
            >
              <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>Download Full Markdown Report</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label
                htmlFor="student-name-input"
                className="block text-xs font-mono uppercase tracking-wider text-stone-500 mb-1.5"
              >
                Your Name
              </label>
              <input
                id="student-name-input"
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="e.g. Rohan Deshpande"
                className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 rounded-md text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#14532D]"
              />
            </div>

            <div>
              <label
                htmlFor="college-name-input"
                className="block text-xs font-mono uppercase tracking-wider text-stone-500 mb-1.5"
              >
                Medical College
              </label>
              <input
                id="college-name-input"
                type="text"
                value={collegeName}
                onChange={(e) => setCollegeName(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 rounded-md text-stone-900 focus:outline-none focus:border-[#14532D]"
              />
            </div>

            <div>
              <label
                htmlFor="target-business-select"
                className="block text-xs font-mono uppercase tracking-wider text-stone-500 mb-1.5"
              >
                Target Candidate
              </label>
              <select
                id="target-business-select"
                value={targetBusinessId}
                onChange={(e) => setTargetBusinessId(e.target.value)}
                className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-stone-300 rounded-md text-stone-900 focus:outline-none focus:border-[#14532D]"
              >
                {topFiveBusinesses.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Channel Segmented Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label="Outreach channel format"
              className="inline-flex items-center p-1 bg-stone-100 rounded-md"
            >
              {(
                [
                  { id: 'in-person', label: 'In-Person Visit Guide' },
                  { id: 'whatsapp', label: 'WhatsApp Intro' },
                  { id: 'email', label: 'Formal Email' },
                ] as { id: OutreachChannel; label: string }[]
              ).map((tab) => {
                const active = channel === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setChannel(tab.id)}
                    className={`px-3.5 py-1.5 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-stone-900 shadow-xs'
                        : 'text-stone-600 hover:text-stone-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#FBF9F5] bg-[#14532D] rounded-md hover:bg-[#114224] transition-colors whitespace-nowrap shrink-0"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copied Script</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Copy Script</span>
                </>
              )}
            </button>
          </div>

          <pre
            data-testid="outreach-script-preview"
            className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-stone-800 bg-[#FBF9F5] border border-stone-200 rounded-md p-5"
          >
            {scriptText}
          </pre>
        </div>
      </section>
    </div>
  );
}
