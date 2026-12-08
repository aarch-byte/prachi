import { useEffect, useState } from 'react';
import { Calendar, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { useClinicLanguage } from '../../context/ClinicLanguageContext';
import { SANMATI_CLINIC_INFO } from '../../data/sanmatiClinicData';
import { buildSanmatiWhatsAppUrl, type ClinicPageId } from '../../utils/clinicHelpers';

interface ClinicHeaderProps {
  currentPage: ClinicPageId;
  onNavigate: (page: ClinicPageId, slug?: string) => void;
}

const PRIMARY_NAV: { id: ClinicPageId; labelEn: string; labelKn: string }[] = [
  { id: 'home', labelEn: 'Home', labelKn: 'ಮುಖಪುಟ' },
  { id: 'services', labelEn: 'Services', labelKn: 'ಸೇವೆಗಳು' },
  { id: 'aqua-therapy', labelEn: 'Aqua Therapy', labelKn: 'ಅಕ್ವಾ ಥೆರಪಿ' },
  { id: 'about', labelEn: 'About', labelKn: 'ನಮ್ಮ ಬಗ್ಗೆ' },
  { id: 'resources', labelEn: 'Videos & FAQs', labelKn: 'ವೀಡಿಯೊ & ಪ್ರಶ್ನೆಗಳು' },
];

export function ClinicHeader({ currentPage, onNavigate }: ClinicHeaderProps) {
  const { lang, setLang, t } = useClinicLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isOverlayHero = currentPage === 'home' && !scrolled && !mobileOpen;

  const handleLink = (page: ClinicPageId) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-200 ${
          isOverlayHero
            ? 'border-b border-white/12 bg-[#122B24]/30 backdrop-blur-xs'
            : 'border-b border-white/10 bg-[#122B24]/96 shadow-[0_6px_24px_rgba(12,24,20,0.18)] backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-2.5 px-4 sm:h-[74px] sm:px-6 md:gap-4">
          {/* Left Zone: Original Sanmati Brand Wordmark & Geometric Emblem */}
          <button
            type="button"
            onClick={() => handleLink('home')}
            className="flex min-w-0 shrink-0 items-center gap-2.5 text-left"
          >
            <svg
              width="28"
              height="28"
              viewBox="0 0 32 32"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <rect width="32" height="32" rx="8" fill="#1B7A54" />
              <path
                d="M16 6.5 C13.5 11.5, 18.5 15.5, 16 21.5"
                stroke="#FFFFFF"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <path
                d="M8.5 22.5 Q16 18.8 23.5 22.5"
                stroke="#7DD3FC"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="16" cy="9" r="1.6" fill="#CBEAE0" />
            </svg>
            <div className="min-w-0">
              <div className="truncate font-serif text-[18px] font-medium leading-none tracking-[-0.015em] text-white sm:text-[20px]">
                {t('Sanmati', 'ಸನ್ಮತಿ')}
              </div>
              <div className="mt-0.5 truncate font-mono text-[9.5px] uppercase tracking-[0.14em] text-[#CBEAE0]">
                {t('Physiotherapy · Hubballi', 'ಫಿಸಿಯೋಥೆರಪಿ · ಹುಬ್ಬಳ್ಳಿ')}
              </div>
            </div>
          </button>

          {/* Center Zone: 5 Single-Line Navigation Links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-5 lg:flex">
            {PRIMARY_NAV.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.id)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative shrink-0 whitespace-nowrap py-1 text-[14px] font-medium transition-colors duration-200 ${
                    active ? 'text-white' : 'text-[#CBEAE0]/85 hover:text-white'
                  }`}
                >
                  {t(item.labelEn, item.labelKn)}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-1 h-[2px] rounded-full bg-[#7DD3FC]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Zone: EN/KN Switcher + Phone + Book Visit CTA + Mobile Menu Toggle */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            {/* Compact Language Toggle (EN / ಕನ್ನಡ) */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex h-9 shrink-0 items-center rounded-full border border-white/25 bg-white/10 p-0.5 text-[11.5px] font-semibold"
            >
              <button
                type="button"
                onClick={() => setLang('en')}
                aria-pressed={lang === 'en'}
                className={`h-8 rounded-full px-2.5 transition-colors ${
                  lang === 'en' ? 'bg-white text-[#122B24]' : 'text-[#CBEAE0] hover:text-white'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => setLang('kn')}
                aria-pressed={lang === 'kn'}
                className={`h-8 whitespace-nowrap rounded-full px-2.5 transition-colors ${
                  lang === 'kn' ? 'bg-white text-[#122B24]' : 'text-[#CBEAE0] hover:text-white'
                }`}
              >
                ಕನ್ನಡ
              </button>
            </div>

            <a
              href={SANMATI_CLINIC_INFO.phoneHref}
              className="hidden h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-white px-4 font-mono text-[12.5px] font-medium text-[#122B24] transition-colors duration-200 hover:bg-[#E7F0EC] xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
              <span>{SANMATI_CLINIC_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => handleLink('contact')}
              className="hidden h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#1B7A54] px-4 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[#156444] sm:inline-flex sm:px-5"
            >
              <span>{t('Book Visit', 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್')}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Slide Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="border-t border-white/12 bg-[#122B24] px-5 py-4 lg:hidden"
          >
            <div className="flex flex-col divide-y divide-white/10">
              {PRIMARY_NAV.map((item) => {
                const active = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleLink(item.id)}
                    className={`flex h-12 items-center justify-between text-left text-[15.5px] font-medium ${
                      active ? 'text-[#7DD3FC]' : 'text-white'
                    }`}
                  >
                    <span>{t(item.labelEn, item.labelKn)}</span>
                    {active && (
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.12em]">
                        {t('Current', 'ಪ್ರಸ್ತುತ')}
                      </span>
                    )}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleLink('contact')}
                className="flex h-12 items-center justify-between text-left text-[15.5px] font-medium text-[#CBEAE0]"
              >
                <span>{t('Contact & Keshwapur Map', 'ಸಂಪರ್ಕ & ಕೇಶವಾಪುರ ನಕ್ಷೆ')}</span>
              </button>
            </div>
            <div className="mt-4 flex flex-wrap gap-2.5 border-t border-white/12 pt-4">
              <a
                href={SANMATI_CLINIC_INFO.phoneHref}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-white font-mono text-[12.5px] font-medium text-[#122B24]"
              >
                <Phone className="h-4 w-4 text-[#14532D]" />
                <span>{t('Call Clinic', 'ಕರೆ ಮಾಡಿ')}</span>
              </a>
              <a
                href={buildSanmatiWhatsAppUrl({})}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-[#1B7A54] text-[13.5px] font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t('WhatsApp', 'ವಾಟ್ಸಾಪ್')}</span>
              </a>
            </div>
          </nav>
        )}
      </header>

      {/* Mobile Slim Bottom Conversion Dock (54px height, hidden on md+) */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E0D6] bg-white/96 backdrop-blur-md md:hidden">
        <div className="grid h-[54px] grid-cols-3 divide-x divide-[#E5E0D6]">
          <a
            href={SANMATI_CLINIC_INFO.phoneHref}
            className="flex items-center justify-center gap-1.5 text-[12.5px] font-semibold text-[#122B24]"
          >
            <Phone className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
            <span>{t('Call', 'ಕರೆ')}</span>
          </a>
          <a
            href={buildSanmatiWhatsAppUrl({})}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 text-[12.5px] font-semibold text-[#14532D]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('WhatsApp', 'ವಾಟ್ಸಾಪ್')}</span>
          </a>
          <button
            type="button"
            onClick={() => handleLink('contact')}
            className="flex items-center justify-center gap-1.5 bg-[#14532D] text-[12.5px] font-semibold text-white"
          >
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t('Book', 'ಬುಕ್')}</span>
          </button>
        </div>
      </div>
    </>
  );
}
