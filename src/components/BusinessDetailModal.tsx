import { Bookmark, BookmarkCheck, ExternalLink, MapPin, Phone, Mail, X } from 'lucide-react';
import { useEffect } from 'react';
import type { BusinessRecord } from '../types/research';
import { WEBSITE_STATUS_META } from '../utils/researchScoring';

interface BusinessDetailModalProps {
  business: BusinessRecord | null;
  isShortlisted: boolean;
  note: string;
  onClose: () => void;
  onToggleShortlist: (businessId: string) => void;
  onChangeNote: (businessId: string, note: string) => void;
}

export function BusinessDetailModal({
  business,
  isShortlisted,
  note,
  onClose,
  onToggleShortlist,
  onChangeNote,
}: BusinessDetailModalProps) {
  useEffect(() => {
    if (!business) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [business, onClose]);

  if (!business) return null;

  const statusMeta = WEBSITE_STATUS_META[business.websiteStatus];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-stone-950/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="business-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-[#FBF9F5] h-full overflow-y-auto border-l border-stone-200 shadow-2xl flex flex-col">
        {/* Sticky drawer header */}
        <div className="sticky top-0 z-10 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-stone-200 px-6 py-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs font-mono text-stone-500">
              {business.group} · {business.city}
            </div>
            <h2
              id="business-modal-title"
              className="font-serif text-xl sm:text-2xl font-medium text-stone-900 mt-0.5"
            >
              {business.name}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleShortlist(business.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                isShortlisted
                  ? 'bg-[#14532D] text-[#FBF9F5] border-[#14532D]'
                  : 'bg-white text-stone-800 border-stone-300 hover:bg-stone-100'
              }`}
            >
              {isShortlisted ? (
                <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
              )}
              <span>{isShortlisted ? 'Shortlisted' : 'Save to Shortlist'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close verification record"
              className="inline-flex items-center justify-center w-9 h-9 rounded-md text-stone-600 hover:bg-stone-200/70 transition-colors"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-8 flex-1">
          {/* Verification Status Strip */}
          <div className="border border-stone-200 bg-white rounded-md p-4 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-stone-500">
                Website Verification Classification
              </span>
              <span className="text-xs font-mono font-medium text-[#14532D]">
                Opportunity: {business.websiteOpportunity}
              </span>
            </div>
            <p className="text-sm font-semibold text-stone-900">{statusMeta.fullLabel}</p>
            <p className="text-sm text-stone-600 leading-relaxed">{business.websiteAuditNotes}</p>
            {business.officialWebsiteUrl && (
              <a
                href={business.officialWebsiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:underline pt-1"
              >
                <span>Visit Verified Domain: {business.officialWebsiteUrl}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>

          {/* Authenticated Fact Grid (Definition List) */}
          <section className="space-y-3">
            <h3 className="font-serif text-lg font-medium text-stone-900 border-b border-stone-200 pb-2">
              Verified Business Record
            </h3>
            <dl className="divide-y divide-stone-200 text-sm">
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-stone-500 font-medium">Category</dt>
                <dd className="sm:col-span-2 text-stone-900">{business.category}</dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-stone-500 font-medium">Complete Address</dt>
                <dd className="sm:col-span-2 text-stone-900">
                  <div>{business.address}</div>
                  <a
                    href={business.googleBusinessSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:underline mt-1"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Google Business Profile / Maps Lookup</span>
                  </a>
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-stone-500 font-medium">Approximate Area</dt>
                <dd className="sm:col-span-2 text-stone-900">
                  {business.locality}, {business.city}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-stone-500 font-medium">Year Established</dt>
                <dd className="sm:col-span-2 text-stone-900 font-mono text-xs sm:text-sm">
                  {business.yearEstablished}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-stone-500 font-medium">Owner / Founder</dt>
                <dd className="sm:col-span-2 text-stone-900">{business.ownerOrFounder}</dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-stone-500 font-medium">Public Phone</dt>
                <dd className="sm:col-span-2 text-stone-900 font-mono text-xs sm:text-sm flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-stone-400 shrink-0" aria-hidden="true" />
                  <span>{business.phone}</span>
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-stone-500 font-medium">Public Email</dt>
                <dd className="sm:col-span-2 text-stone-900 font-mono text-xs sm:text-sm flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-stone-400 shrink-0" aria-hidden="true" />
                  <span>{business.email}</span>
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-stone-500 font-medium">Social Media</dt>
                <dd className="sm:col-span-2 text-stone-900">
                  {business.socialMediaLinks.length > 0 ? (
                    <ul className="space-y-1">
                      {business.socialMediaLinks.map((sm) => (
                        <li key={sm.label}>
                          <a
                            href={sm.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[#14532D] hover:underline"
                          >
                            <span>
                              {sm.platform}: {sm.label}
                            </span>
                            <ExternalLink className="w-3 h-3" aria-hidden="true" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <span className="text-stone-500">
                      No dedicated official social pages verified in public records
                    </span>
                  )}
                </dd>
              </div>
              <div className="py-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                <dt className="text-stone-500 font-medium">Operational Proof</dt>
                <dd className="sm:col-span-2 text-stone-700 leading-relaxed">
                  {business.operatingEvidence}
                </dd>
              </div>
            </dl>
          </section>

          {/* Verified Services */}
          <section className="space-y-3">
            <h3 className="font-serif text-lg font-medium text-stone-900 border-b border-stone-200 pb-2">
              Verified Products &amp; Services
            </h3>
            <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-5">
              {business.servicesOffered.map((service) => (
                <li key={service}>{service}</li>
              ))}
            </ul>
          </section>

          {/* MBBS Healthcare Evaluation (when applicable) */}
          {business.healthcareEvaluation && (
            <section className="space-y-4 border border-stone-200 bg-white rounded-md p-5">
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-[#14532D]">
                  MBBS Clinical Evaluation
                </p>
                <h3 className="font-serif text-lg font-medium text-stone-900 mt-0.5">
                  Medical Communication &amp; Public-Health Opportunity
                </h3>
              </div>

              <div className="space-y-3 text-sm text-stone-700 leading-relaxed">
                <p>
                  <strong className="text-stone-900">Medical Relevance:</strong>{' '}
                  {business.healthcareEvaluation.medicalRelevance}
                </p>
                <p>
                  <strong className="text-stone-900">Patient Education Potential:</strong>{' '}
                  {business.healthcareEvaluation.patientEducationPotential}
                </p>
                <p>
                  <strong className="text-stone-900">Accessibility &amp; Affordability:</strong>{' '}
                  {business.healthcareEvaluation.accessibilityAndAffordability}
                </p>
                <p>
                  <strong className="text-stone-900">Public Health Importance:</strong>{' '}
                  {business.healthcareEvaluation.publicHealthImportance}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-200">
                <p className="text-xs font-mono uppercase tracking-wider text-stone-500 mb-2">
                  Proposed Website Features (Distinct from Verified Current Offerings)
                </p>
                <ul className="space-y-1.5 text-sm text-stone-700 list-disc pl-5">
                  {business.healthcareEvaluation.proposedClinicalFeatures.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
              </div>
            </section>
          )}

          {/* Direct Source Links */}
          <section className="space-y-2.5">
            <h3 className="font-serif text-lg font-medium text-stone-900 border-b border-stone-200 pb-2">
              Supporting Verification Sources
            </h3>
            <ul className="space-y-2 text-sm">
              {business.sources.map((src) => (
                <li key={src.label}>
                  <a
                    href={src.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#14532D] hover:underline"
                  >
                    <span>{src.label}</span>
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* Persistent Researcher Field Notes */}
          <section className="space-y-2 pt-2 border-t border-stone-200">
            <label
              htmlFor="researcher-field-note"
              className="block text-xs font-mono uppercase tracking-wider text-stone-500"
            >
              Personal Field-Visit Notes (Saved Locally)
            </label>
            <textarea
              id="researcher-field-note"
              rows={3}
              value={note}
              onChange={(e) => onChangeNote(business.id, e.target.value)}
              placeholder="Record clinic timings confirmed by phone, owner conversation dates, or photo permissions..."
              className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#14532D]"
            />
          </section>
        </div>
      </div>
    </div>
  );
}
