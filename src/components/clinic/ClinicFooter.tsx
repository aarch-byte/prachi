import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { SANMATI_CLINIC_INFO, SANMATI_SERVICES } from '../../data/sanmatiClinicData';
import type { ClinicPageId } from '../../utils/clinicHelpers';

interface ClinicFooterProps {
  onNavigate: (page: ClinicPageId, slug?: string) => void;
}

export function ClinicFooter({ onNavigate }: ClinicFooterProps) {
  return (
    <footer className="bg-[#122B24] pb-20 text-[#E7F0EC] md:pb-12">
      <div className="mx-auto max-w-[1280px] px-4 pt-16 sm:px-6">
        <div className="grid gap-10 border-b border-white/12 pb-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.1fr]">
          {/* Col 1: Brand & Keshwapur Address */}
          <div className="space-y-4">
            <div>
              <div className="font-serif text-[26px] font-medium tracking-[-0.015em] text-white">
                Sanmati Physiotherapy Clinic
              </div>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#7DD3FC]">
                Led by {SANMATI_CLINIC_INFO.leadClinician} ({SANMATI_CLINIC_INFO.credentials})
              </p>
            </div>
            <p className="max-w-sm text-[14px] leading-relaxed text-[#CBEAE0]/85">
              Evidence-led musculoskeletal physiotherapy, non-surgical spine care, and Hubballi’s
              dedicated Indoor Aqua Therapy Pool—serving Keshwapur and Hubballi–Dharwad since{' '}
              {SANMATI_CLINIC_INFO.established}.
            </p>
            <div className="space-y-2 pt-1 text-[13.5px]">
              <div className="flex items-start gap-2.5 text-[#E7F0EC]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]" aria-hidden="true" />
                <span>{SANMATI_CLINIC_INFO.fullAddress}</span>
              </div>
              <a
                href={SANMATI_CLINIC_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 font-mono text-[13.5px] font-medium text-white hover:text-[#7DD3FC]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#7DD3FC]" aria-hidden="true" />
                <span>{SANMATI_CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Col 2: Therapies */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A7D7C5]">
              Clinical Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {SANMATI_SERVICES.map((service) => (
                <li key={service.slug}>
                  <button
                    type="button"
                    onClick={() =>
                      service.slug === 'aqua-therapy'
                        ? onNavigate('aqua-therapy')
                        : onNavigate('services', service.slug)
                    }
                    className="text-left text-[#E7F0EC]/85 transition-colors hover:text-white hover:underline"
                  >
                    {service.shortTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Patient Navigation */}
          <div>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A7D7C5]">
              Explore Clinic
            </h3>
            <ul className="mt-4 space-y-2.5 text-[14px]">
              {[
                { label: 'Home', page: 'home' as ClinicPageId },
                { label: 'About Dr. Harsha Yalgi', page: 'about' as ClinicPageId },
                { label: 'Indoor Aqua Therapy Pool', page: 'aqua-therapy' as ClinicPageId },
                { label: 'Rehab Videos & FAQs', page: 'resources' as ClinicPageId },
                { label: 'Book Appointment & Map', page: 'contact' as ClinicPageId },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.page)}
                    className="text-left text-[#E7F0EC]/85 transition-colors hover:text-white hover:underline"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Timings & Official Socials */}
          <div className="space-y-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A7D7C5]">
              Clinic Hours & Channels
            </h3>
            <dl className="space-y-2 text-[13.5px]">
              {SANMATI_CLINIC_INFO.hours.map((slot) => (
                <div key={slot.days}>
                  <dt className="text-[#CBEAE0]/80">{slot.days}</dt>
                  <dd className="font-mono text-[12.5px] text-white">{slot.time}</dd>
                </div>
              ))}
            </dl>
            <div className="flex flex-wrap gap-4 border-t border-white/12 pt-3 font-mono text-[12px]">
              <a
                href={SANMATI_CLINIC_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#7DD3FC] hover:underline"
              >
                <span>YouTube</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={SANMATI_CLINIC_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#7DD3FC] hover:underline"
              >
                <span>Facebook</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal, Clinical Disclaimer & Quiet Project Dossier Access */}
        <div className="flex flex-col justify-between gap-4 pt-6 text-[12.5px] text-[#CBEAE0]/75 sm:flex-row sm:items-center">
          <p className="max-w-2xl">
            © {new Date().getFullYear()} {SANMATI_CLINIC_INFO.name}, Keshwapur, Hubballi. Clinical
            information on this site is educational and does not replace an in-person physiotherapy
            diagnosis.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('dossier')}
            className="shrink-0 text-left font-mono text-[11.5px] text-[#A7D7C5] underline-offset-4 hover:text-white hover:underline"
          >
            Design & Deployment Dossier →
          </button>
        </div>
      </div>
    </footer>
  );
}
