import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Send,
  Share2,
} from 'lucide-react';
import { useClinicLanguage } from '../../context/ClinicLanguageContext';
import { SANMATI_CLINIC_INFO, SANMATI_SERVICES } from '../../data/sanmatiClinicData';
import {
  buildFamilyVisitShareUrl,
  buildSanmatiWhatsAppUrl,
  validateAppointmentForm,
  type AppointmentFormInput,
} from '../../utils/clinicHelpers';

interface ContactPageProps {
  preselectedConcern?: string;
}

const CONCERN_OPTIONS = [
  ...SANMATI_SERVICES.map((s) => s.title),
  'Lower Back Pain / Slip Disc / Sciatica',
  'Knee Osteoarthritis / Post-Knee Surgery',
  'Neck Pain / Cervical Disc Bulge',
  'Frozen Shoulder / Rotator Cuff Pain',
  'Post-Surgical / Balance & Gait Rehab',
  'Initial Physiotherapy Assessment',
];

const SLOT_OPTIONS = [
  'Morning · 9:30 AM – 11:30 AM',
  'Midday · 11:30 AM – 1:30 PM',
  'Evening · 4:30 PM – 6:30 PM',
  'Late Evening · 6:30 PM – 8:00 PM',
  'Sunday · By Prior Appointment',
];

export function ContactPage({ preselectedConcern }: ContactPageProps) {
  const { lang, t } = useClinicLanguage();
  const [form, setForm] = useState<AppointmentFormInput>({
    fullName: '',
    phone: '',
    service: preselectedConcern || 'Initial Physiotherapy Assessment',
    preferredSlot: SLOT_OPTIONS[0],
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof AppointmentFormInput, string>>>({});
  const [submittedRecord, setSubmittedRecord] = useState<{
    fullName: string;
    normalizedPhone: string;
    service: string;
    preferredSlot: string;
    notes: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedConcern) {
      setForm((prev) => ({ ...prev, service: preselectedConcern }));
      setSubmittedRecord(null);
    }
  }, [preselectedConcern]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validateAppointmentForm(form);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }
    setErrors({});
    setSubmittedRecord({
      fullName: form.fullName.trim(),
      normalizedPhone: result.normalizedPhone,
      service: form.service.trim(),
      preferredSlot: form.preferredSlot.trim(),
      notes: form.notes.trim(),
    });
  };

  const uniqueConcernOptions = Array.from(
    new Set(preselectedConcern ? [preselectedConcern, ...CONCERN_OPTIONS] : CONCERN_OPTIONS),
  );

  return (
    <div className="bg-[#FBF9F5] pt-16 sm:pt-[74px]">
      {/* Page Hero */}
      <section className="border-b border-[#E5E0D6] bg-[#122B24] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#7DD3FC]">
            {t('Appointments & Keshwapur Location', 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮತ್ತು ಕೇಶವಾಪುರ ವಿಳಾಸ')}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-[38px] font-normal leading-[1.12] tracking-[-0.025em] sm:text-[52px]">
            {lang === 'kn' ? (
              <>
                ನಿಮ್ಮ <span className="text-[#CBEAE0]">ಫಿಸಿಯೋಥೆರಪಿ ತಪಾಸಣೆ</span> ಬುಕ್ ಮಾಡಿ.
              </>
            ) : (
              <>
                <em className="italic text-[#CBEAE0]">Book</em>{' '}
                <span className="font-sans font-semibold tracking-[-0.03em]">
                  your physiotherapy consultation.
                </span>
              </>
            )}
          </h1>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.68] text-[#E7F0EC]/88">
            {t(
              `Request an appointment slot below, call our Keshwapur clinic desk directly, or send a pre-filled WhatsApp enquiry to ${SANMATI_CLINIC_INFO.leadClinician}’s team.`,
              'ಕೆಳಗಿನ ಫಾರ್ಮ್ ಭರ್ತಿ ಮಾಡಿ, ನಮ್ಮ ಕೇಶವಾಪುರ ಕ್ಲಿನಿಕ್‌ಗೆ ನೇರವಾಗಿ ಕರೆ ಮಾಡಿ, ಅಥವಾ ವಾಟ್ಸಾಪ್ ಮೂಲಕ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಪಡೆಯಿರಿ.',
            )}
          </p>
        </div>
      </section>

      {/* Main Two-Column Contact & Booking Layout */}
      <section className="mx-auto max-w-[1280px] px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-start lg:gap-14">
          {/* Left Column: Direct Keshwapur Clinic Info & Google Map */}
          <div className="space-y-7">
            <div className="rounded-2xl border border-[#E5E0D6] bg-white p-6 sm:p-7">
              <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
                Keshwapur Clinic Desk
              </div>
              <h2 className="mt-2 font-serif text-[26px] font-medium text-[#1C1917]">
                {SANMATI_CLINIC_INFO.name}
              </h2>

              <div className="mt-5 space-y-4 text-[14.5px] text-[#57534E]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
                  <div>
                    <div className="font-medium text-[#1C1917]">
                      {SANMATI_CLINIC_INFO.addressLine1}
                    </div>
                    <div>{SANMATI_CLINIC_INFO.addressLine2}</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
                  <div>
                    <a
                      href={SANMATI_CLINIC_INFO.phoneHref}
                      className="font-mono text-[15px] font-semibold text-[#14532D] hover:underline"
                    >
                      {SANMATI_CLINIC_INFO.phoneDisplay}
                    </a>
                    <div className="text-[13px] text-[#57534E]">
                      Direct clinic phone &amp; WhatsApp desk
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#14532D]" aria-hidden="true" />
                  <div className="w-full space-y-1.5">
                    {SANMATI_CLINIC_INFO.hours.map((row) => (
                      <div
                        key={row.days}
                        className="flex flex-wrap items-center justify-between gap-2 text-[13.5px]"
                      >
                        <span className="text-[#1C1917]">{row.days}</span>
                        <span className="font-mono text-[12px] text-[#57534E]">{row.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5 border-t border-[#EFECE5] pt-5">
                <div className="flex flex-wrap gap-3">
                  <a
                    href={SANMATI_CLINIC_INFO.phoneHref}
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#122B24] px-5 font-mono text-[12.5px] font-medium text-white transition-colors hover:bg-[#14532D]"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t('Call Now', 'ಈಗ ಕರೆ ಮಾಡಿ')}</span>
                  </a>
                  <a
                    href={buildSanmatiWhatsAppUrl({ service: form.service })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1B7A54] px-5 text-[13.5px] font-semibold text-white transition-colors hover:bg-[#156444]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t('WhatsApp Desk', 'ವಾಟ್ಸಾಪ್ ಸಂದೇಶ')}</span>
                  </a>
                </div>

                {/* Family Share & Printable First-Visit Card */}
                <div className="no-print flex flex-wrap gap-2.5 pt-1">
                  <a
                    href={buildFamilyVisitShareUrl(lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#D4E1DC] bg-[#F4F8F6] px-4 text-[12.5px] font-semibold text-[#122B24] transition-colors hover:bg-[#E7F0EC]"
                  >
                    <Share2 className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                    <span>
                      {t('Share Location & Checklist (WhatsApp)', 'ವಿಳಾಸ & ಪಟ್ಟಿ ವಾಟ್ಸಾಪ್‌ನಲ್ಲಿ ಹಂಚಿ')}
                    </span>
                  </a>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex h-10 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#E5E0D6] px-4 text-[12.5px] font-medium text-[#57534E] transition-colors hover:border-[#122B24] hover:text-[#122B24]"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t('Print Visit Card', 'ಪ್ರಿಂಟ್ ಮಾಡಿ')}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Embedded Google Map for Shanti Nagar, Keshwapur, Hubballi */}
            <div className="overflow-hidden rounded-2xl border border-[#E5E0D6] bg-white">
              <iframe
                title="Sanmati Physiotherapy Clinic, Shanti Nagar, Keshwapur, Hubballi Map"
                src="https://maps.google.com/maps?q=Sanmati%20Physiotherapy%20Clinic%20Shanti%20Nagar%20Keshwapur%20Hubballi%20580023&t=&z=15&ie=UTF8&iwloc=&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[270px] w-full border-0"
              />
              <div className="flex items-center justify-between border-t border-[#E5E0D6] px-4 py-3 text-[13px]">
                <span className="font-mono text-[11.5px] text-[#57534E]">
                  Shanti Nagar · Keshwapur, Hubballi 580023
                </span>
                <a
                  href={SANMATI_CLINIC_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#14532D] hover:underline"
                >
                  <span>Open in Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Appointment Request Form */}
          <div className="rounded-2xl border border-[#E5E0D6] bg-white p-6 sm:p-8">
            {submittedRecord ? (
              <div role="status" aria-live="polite" className="space-y-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#14532D]"
                    aria-hidden="true"
                  />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#14532D]">
                      Appointment Request Prepared
                    </div>
                    <h2 className="mt-1 font-serif text-[28px] font-medium leading-tight text-[#1C1917]">
                      Thank you, {submittedRecord.fullName}.
                    </h2>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-[#57534E]">
                      Your consultation summary is ready. Because this website is hosted cleanly as
                      a fast static site with zero third-party trackers, tap the WhatsApp button
                      below to transmit your request directly to our Keshwapur clinic desk for
                      immediate confirmation.
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-[#EFECE5] rounded-xl border border-[#E5E0D6] bg-[#FBF9F5] px-5 py-2 text-[14px]">
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
                      Patient
                    </dt>
                    <dd className="font-semibold text-[#1C1917]">{submittedRecord.fullName}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
                      Mobile
                    </dt>
                    <dd className="font-mono text-[#1C1917]">{submittedRecord.normalizedPhone}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
                      Therapy / Concern
                    </dt>
                    <dd className="text-right font-medium text-[#14532D]">
                      {submittedRecord.service}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#57534E]">
                      Preferred Window
                    </dt>
                    <dd className="text-right text-[#1C1917]">{submittedRecord.preferredSlot}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={buildSanmatiWhatsAppUrl({
                      fullName: submittedRecord.fullName,
                      service: submittedRecord.service,
                      preferredSlot: submittedRecord.preferredSlot,
                      notes: submittedRecord.notes,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center gap-2 rounded-full bg-[#1B7A54] px-6 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#156444]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send This Request via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="inline-flex h-12 items-center rounded-full border border-[#D8D2C6] px-5 text-[13.5px] font-semibold text-[#1C1917] transition-colors hover:bg-[#FBF9F5]"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0D7490]">
                    {t('Online Consultation Request', 'ಆನ್‌ಲೈನ್ ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿನಂತಿ')}
                  </div>
                  <h2 className="mt-1.5 font-serif text-[28px] font-medium leading-tight text-[#1C1917]">
                    {t('Request your visit slot', 'ನಿಮ್ಮ ಭೇಟಿಯ ಸಮಯ ಕಾಯ್ದಿರಿಸಿ')}
                  </h2>
                  <p className="mt-1.5 text-[14px] text-[#57534E]">
                    {t(
                      'Fields marked with * are required so our clinic desk can confirm your slot.',
                      '* ಗುರುತಿರುವ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ—ನಮ್ಮ ಕ್ಲಿನಿಕ್ ತಂಡ ನಿಮ್ಮ ಸಮಯವನ್ನು ಖಚಿತಪಡಿಸುತ್ತದೆ.',
                    )}
                  </p>
                </div>

                {/* Patient Name */}
                <div>
                  <label
                    htmlFor="booking-fullname"
                    className="block text-[13.5px] font-semibold text-[#1C1917]"
                  >
                    {t('Patient Full Name *', 'ರೋಗಿಯ ಪೂರ್ಣ ಹೆಸರು *')}
                  </label>
                  <input
                    id="booking-fullname"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={form.fullName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, fullName: e.target.value }));
                      if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                    }}
                    placeholder="e.g., Rajeshwari Kulkarni"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullname' : undefined}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-[#FBF9F5] px-3.5 text-[14.5px] text-[#1C1917] outline-none transition-colors focus:bg-white ${
                      errors.fullName
                        ? 'border-[#B91C1C]'
                        : 'border-[#D8D2C6] focus:border-[#14532D]'
                    }`}
                  />
                  {errors.fullName && (
                    <p id="error-fullname" role="alert" className="mt-1.5 text-[12.5px] text-[#B91C1C]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Indian Mobile Number */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-[13.5px] font-semibold text-[#1C1917]"
                  >
                    Mobile Number (+91) *
                  </label>
                  <input
                    id="booking-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, phone: e.target.value }));
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                    }}
                    placeholder="10-digit mobile number (e.g., 98450 12345)"
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                    className={`mt-1.5 h-11 w-full rounded-lg border bg-[#FBF9F5] px-3.5 font-mono text-[14px] text-[#1C1917] outline-none transition-colors focus:bg-white ${
                      errors.phone ? 'border-[#B91C1C]' : 'border-[#D8D2C6] focus:border-[#14532D]'
                    }`}
                  />
                  {errors.phone && (
                    <p id="error-phone" role="alert" className="mt-1.5 text-[12.5px] text-[#B91C1C]">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Therapy / Primary Concern */}
                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-[13.5px] font-semibold text-[#1C1917]"
                  >
                    Primary Therapy or Pain Concern *
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    value={form.service}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, service: e.target.value }));
                      if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                    }}
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D2C6] bg-[#FBF9F5] px-3.5 text-[14.5px] text-[#1C1917] outline-none transition-colors focus:border-[#14532D] focus:bg-white"
                  >
                    {uniqueConcernOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Consultation Window */}
                <div>
                  <label
                    htmlFor="booking-slot"
                    className="block text-[13.5px] font-semibold text-[#1C1917]"
                  >
                    Preferred Time Window *
                  </label>
                  <select
                    id="booking-slot"
                    name="preferredSlot"
                    value={form.preferredSlot}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, preferredSlot: e.target.value }))
                    }
                    className="mt-1.5 h-11 w-full rounded-lg border border-[#D8D2C6] bg-[#FBF9F5] px-3.5 text-[14.5px] text-[#1C1917] outline-none transition-colors focus:border-[#14532D] focus:bg-white"
                  >
                    {SLOT_OPTIONS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Optional Symptom / Scan Notes */}
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-[13.5px] font-semibold text-[#1C1917]"
                  >
                    Brief Symptom or Surgery Notes (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    name="notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="e.g., Knee stiffness for 6 months, recent MRI report available, interested in Indoor Aqua Therapy."
                    className="mt-1.5 w-full rounded-lg border border-[#D8D2C6] bg-[#FBF9F5] px-3.5 py-2.5 text-[14.5px] text-[#1C1917] outline-none transition-colors focus:border-[#14532D] focus:bg-white"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#122B24] px-6 text-[14.5px] font-semibold text-white transition-colors hover:bg-[#14532D]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{t('Prepare Appointment Request', 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ವಿನಂತಿ ಸಿದ್ಧಪಡಿಸಿ')}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
