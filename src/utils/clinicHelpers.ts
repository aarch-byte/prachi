export type ClinicPageId =
  | 'home'
  | 'services'
  | 'aqua-therapy'
  | 'about'
  | 'resources'
  | 'contact'
  | 'dossier';

export interface ParsedClinicRoute {
  page: ClinicPageId;
  serviceSlug?: string;
}

export interface AppointmentFormInput {
  fullName: string;
  phone: string;
  service: string;
  preferredSlot: string;
  notes: string;
}

export interface AppointmentValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof AppointmentFormInput, string>>;
  normalizedPhone: string;
}

export interface BuoyancyStageMetrics {
  chapterIndex: number;
  waterDepthPercent: number;
  jointLoadPercent: number;
  offloadPercent: number;
  depthLabel: string;
}

const VALID_PAGES: ClinicPageId[] = [
  'home',
  'services',
  'aqua-therapy',
  'about',
  'resources',
  'contact',
  'dossier',
];

export function parseClinicHash(hash: string): ParsedClinicRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { page: 'home' };
  }
  const [segment, subSegment] = cleaned.split('/').filter(Boolean);
  if (segment === 'services') {
    return { page: 'services', serviceSlug: subSegment || undefined };
  }
  if (VALID_PAGES.includes(segment as ClinicPageId)) {
    return { page: segment as ClinicPageId };
  }
  return { page: 'home' };
}

export function buildClinicHash(page: ClinicPageId, serviceSlug?: string): string {
  if (page === 'home') return '#/';
  if (page === 'services' && serviceSlug) return `#/services/${serviceSlug}`;
  return `#/${page}`;
}

export function validateAppointmentForm(
  input: AppointmentFormInput,
): AppointmentValidationResult {
  const errors: Partial<Record<keyof AppointmentFormInput, string>> = {};
  const trimmedName = input.fullName.trim();
  const digitsOnly = input.phone.replace(/\D/g, '');
  const localTenDigits =
    digitsOnly.length === 12 && digitsOnly.startsWith('91')
      ? digitsOnly.slice(2)
      : digitsOnly.length === 11 && digitsOnly.startsWith('0')
        ? digitsOnly.slice(1)
        : digitsOnly;

  if (trimmedName.length < 2) {
    errors.fullName = 'Please enter the patient’s full name (at least 2 characters).';
  }

  if (!/^[6-9]\d{9}$/.test(localTenDigits)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number.';
  }

  if (!input.service.trim()) {
    errors.service = 'Please select a therapy or primary pain concern.';
  }

  if (!input.preferredSlot.trim()) {
    errors.preferredSlot = 'Please choose a preferred consultation window.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
    normalizedPhone: localTenDigits ? `+91 ${localTenDigits.slice(0, 5)} ${localTenDigits.slice(5)}` : '',
  };
}

export function buildSanmatiWhatsAppUrl(input: {
  fullName?: string;
  service?: string;
  preferredSlot?: string;
  notes?: string;
}): string {
  const parts = [
    'Hello Dr. Harsha Yalgi / Sanmati Physiotherapy Clinic (Keshwapur, Hubballi),',
    input.fullName ? `Patient Name: ${input.fullName.trim()}` : null,
    input.service ? `Consultation Interest: ${input.service.trim()}` : 'I would like to enquire about an appointment.',
    input.preferredSlot ? `Preferred Time: ${input.preferredSlot.trim()}` : null,
    input.notes?.trim() ? `Concern Details: ${input.notes.trim()}` : null,
  ].filter(Boolean);

  return `https://wa.me/919844764551?text=${encodeURIComponent(parts.join('\n'))}`;
}

/**
 * Generates a WhatsApp share link so family members can forward Sanmati Clinic's
 * Keshwapur address, hours, phone, Google Maps pin, and Aqua Pool prep checklist.
 */
export function buildFamilyVisitShareUrl(lang: 'en' | 'kn' = 'en'): string {
  const message =
    lang === 'kn'
      ? [
          'ಸನ್ಮತಿ ಫಿಸಿಯೋಥೆರಪಿ ಕ್ಲಿನಿಕ್ — ಕೇಶವಾಪುರ, ಹುಬ್ಬಳ್ಳಿ',
          'ವೈದ್ಯರು: ಡಾ. ಹರ್ಷ ಭರತರಾಜ್ ಯಲಗಿ (BPT, MHM)',
          'ವಿಳಾಸ: ಪ್ಲಾಟ್ ನಂ. 9, ಶಾಂತಿ ನಗರ, ಕೇಶವಾಪುರ, ಹುಬ್ಬಳ್ಳಿ 580023',
          'ಫೋನ್: +91 98447 64551',
          'ಸಮಯ: ಸೋಮ–ಶನಿ ಬೆಳಿಗ್ಗೆ 9:30–1:30 | ಸಂಜೆ 4:30–8:00',
          '',
          'ಮೊದಲ ಭೇಟಿ / ಅಕ್ವಾ ಥೆರಪಿ ಪೂಲ್‌ಗೆ ತರಬೇಕಾದವು:',
          '• ಹಳೆಯ X-ray / MRI ವರದಿಗಳು ಅಥವಾ ಡಿಸ್ಚಾರ್ಜ್ ನೋಟ್',
          '• ಅಕ್ವಾ ಥೆರಪಿಗಾಗಿ ನೈಲಾನ್/ಸಿಂಥೆಟಿಕ್ ಉಡುಪು, ಟವೆಲ್ ಮತ್ತು ನಾನ್-ಸ್ಲಿಪ್ ಚಪ್ಪಲಿ (ಈಜು ಬರಬೇಕಿಲ್ಲ)',
          '',
          'Google Maps: https://www.google.com/maps/search/?api=1&query=Sanmati+Physiotherapy+Clinic+Shanti+Nagar+Keshwapur+Hubballi+580023',
        ].join('\n')
      : [
          'Sanmati Physiotherapy Clinic — Keshwapur, Hubballi',
          'Lead Clinician: Dr. Harsha Bharatraj Yalgi (BPT, MHM)',
          'Address: Plot No. 9, Shanti Nagar, Keshwapur, Hubballi 580023',
          'Phone: +91 98447 64551',
          'Hours: Mon–Sat 9:30 AM – 1:30 PM & 4:30 PM – 8:00 PM',
          '',
          'First-Visit & Indoor Aqua Therapy Checklist:',
          '• Bring recent X-ray / MRI scans or orthopaedic notes',
          '• For Aqua Pool: nylon/synthetic swimwear or light shorts & T-shirt, dry towel, non-slip sandals (no swimming required)',
          '',
          'Google Maps: https://www.google.com/maps/search/?api=1&query=Sanmati+Physiotherapy+Clinic+Shanti+Nagar+Keshwapur+Hubballi+580023',
        ].join('\n');

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

/**
 * Computes physically grounded hydrotherapy buoyancy values from normalized scroll progress (0..1).
 * References standard aquatic physical therapy unloading:
 * Land: 100% weight-bearing -> Waist immersion: ~50% -> Chest immersion: ~30% -> Progressive transition.
 */
export function computeBuoyancyStage(progress: number): BuoyancyStageMetrics {
  const clamped = Math.max(0, Math.min(1, progress));
  if (clamped < 0.25) {
    return {
      chapterIndex: 0,
      waterDepthPercent: 34,
      jointLoadPercent: 68,
      offloadPercent: 32,
      depthLabel: 'Initial Immersion · Knee-to-Hip Relief',
    };
  }
  if (clamped < 0.52) {
    return {
      chapterIndex: 1,
      waterDepthPercent: 56,
      jointLoadPercent: 50,
      offloadPercent: 50,
      depthLabel: 'Waist-Deep Buoyancy · 50% Joint Offload',
    };
  }
  if (clamped < 0.78) {
    return {
      chapterIndex: 2,
      waterDepthPercent: 76,
      jointLoadPercent: 30,
      offloadPercent: 70,
      depthLabel: 'Chest-Deep Mobility · Up to 70% Weightless Relief',
    };
  }
  return {
    chapterIndex: 3,
    waterDepthPercent: 46,
    jointLoadPercent: 60,
    offloadPercent: 40,
    depthLabel: 'Progressive Land Transition · Sustainable Strength',
  };
}
