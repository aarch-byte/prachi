import { ArrowRight, Phone, Star, Waves } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useClinicLanguage } from '../../context/ClinicLanguageContext';
import { CLINIC_IMAGES, SANMATI_CLINIC_INFO } from '../../data/sanmatiClinicData';
import type { ClinicPageId } from '../../utils/clinicHelpers';

interface SignatureHeroProps {
  onNavigate: (page: ClinicPageId, slug?: string) => void;
}

const EASE_CLINICAL: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Exact matched cubic Bezier command structure (M + 3 C segments) for silky SVG path morphing
const WAVE_BACK_A =
  'M0 110 C240 62, 480 158, 720 106 C960 54, 1200 148, 1440 96 L1440 220 L0 220 Z';
const WAVE_BACK_B =
  'M0 98 C240 146, 480 58, 720 112 C960 156, 1200 68, 1440 108 L1440 220 L0 220 Z';

const WAVE_RIBBON_A =
  'M0 132 C260 88, 520 172, 760 124 C1000 76, 1220 158, 1440 118';
const WAVE_RIBBON_B =
  'M0 118 C260 162, 520 82, 760 134 C1000 176, 1220 92, 1440 132';

const WAVE_CREST_A =
  'M0 154 C280 120, 540 184, 820 148 C1080 116, 1260 170, 1440 142 L1440 220 L0 220 Z';
const WAVE_CREST_B =
  'M0 144 C280 176, 540 116, 820 154 C1080 184, 1260 126, 1440 152 L1440 220 L0 220 Z';

const WAVE_FORE_A =
  'M0 184 C320 162, 620 202, 940 178 C1180 160, 1340 192, 1440 178 L1440 220 L0 220 Z';
const WAVE_FORE_B =
  'M0 178 C320 198, 620 164, 940 186 C1180 202, 1340 168, 1440 184 L1440 220 L0 220 Z';

export function SignatureHero({ onNavigate }: SignatureHeroProps) {
  const { lang, t } = useClinicLanguage();
  const motionReduced = useReducedMotion();
  const prefersReduced =
    motionReduced ??
    (typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  return (
    <section
      aria-labelledby="sanmati-hero-heading"
      data-cursor-tone="dark"
      className="relative overflow-hidden bg-[#0F2722] text-white"
    >
      {/* Subtle Full-Bleed Editorial Clinical Photography with Serene Radial Scrim */}
      <motion.div
        initial={prefersReduced ? false : { scale: 1.04, opacity: 0.45 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={prefersReduced ? { duration: 0 } : { duration: 1.0, ease: EASE_CLINICAL }}
        className="absolute inset-0"
        aria-hidden="true"
      >
        <img
          src={CLINIC_IMAGES.hero}
          alt=""
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 85% 75% at 50% 42%, rgba(16, 46, 54, 0.72) 0%, rgba(15, 39, 34, 0.92) 72%, rgba(13, 33, 29, 0.98) 100%)',
          }}
        />
      </motion.div>

      {/* Signature Therapeutic Aqua Wave SVG Path Field (Upper Ambient Contour) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 top-[18%] h-[190px] w-full opacity-55 sm:h-[220px]"
        fill="none"
      >
        <defs>
          <linearGradient id="sanmatiAquaRibbonStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0" />
            <stop offset="28%" stopColor="#7DD3FC" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#A7D7C5" stopOpacity="0.65" />
            <stop offset="72%" stopColor="#7DD3FC" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Precision-drawn therapeutic aqua filament gently breathing in sine motion */}
        <path
          d={WAVE_RIBBON_A}
          stroke="url(#sanmatiAquaRibbonStroke)"
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity={prefersReduced ? '0.7' : '0.85'}
        >
          {!prefersReduced && (
            <animate
              attributeName="d"
              dur="12s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.5;1"
              keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
              values={`${WAVE_RIBBON_A};${WAVE_RIBBON_B};${WAVE_RIBBON_A}`}
            />
          )}
        </path>

        {/* Secondary counter-phase buoyancy hairline */}
        <path
          d={WAVE_RIBBON_B}
          stroke="url(#sanmatiAquaRibbonStroke)"
          strokeWidth="0.9"
          strokeDasharray="5 9"
          opacity={prefersReduced ? '0.4' : '0.5'}
        >
          {!prefersReduced && (
            <animate
              attributeName="d"
              dur="15s"
              repeatCount="indefinite"
              calcMode="spline"
              keyTimes="0;0.5;1"
              keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
              values={`${WAVE_RIBBON_B};${WAVE_RIBBON_A};${WAVE_RIBBON_B}`}
            />
          )}
        </path>
      </svg>

      {/* Main Centered Editorial Hero Content */}
      <div className="relative z-10 mx-auto flex min-h-[610px] max-w-[1280px] flex-col items-center justify-center px-4 pb-32 pt-32 text-center sm:min-h-[680px] sm:px-6 sm:pb-36 sm:pt-36 lg:min-h-[730px]">
        {/* Clinical Eyebrow */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReduced ? { duration: 0 } : { duration: 0.5, delay: 0.08, ease: EASE_CLINICAL }}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A7D7C5]"
        >
          <Waves className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
          <span>
            {t(
              `Keshwapur, Hubballi · Est. ${SANMATI_CLINIC_INFO.established} · Dr. Harsha Yalgi (BPT, MHM)`,
              `ಕೇಶವಾಪುರ, ಹುಬ್ಬಳ್ಳಿ · ಸ್ಥಾಪನೆ ${SANMATI_CLINIC_INFO.established} · ಡಾ. ಹರ್ಷ ಯಲಗಿ (BPT, MHM)`,
            )}
          </span>
        </motion.p>

        {/* Clean, Centered Editorial Headline */}
        <motion.h1
          id="sanmati-hero-heading"
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReduced ? { duration: 0 } : { duration: 0.65, delay: 0.16, ease: EASE_CLINICAL }}
          className={`mt-5 max-w-[820px] font-serif font-normal text-white ${
            lang === 'kn'
              ? 'text-[36px] leading-[1.24] sm:text-[50px] lg:text-[60px]'
              : 'text-[44px] leading-[1.05] tracking-[-0.028em] sm:text-[64px] lg:text-[76px]'
          }`}
        >
          {lang === 'kn' ? (
            <>
              <span className="text-[#BAE6FD]">ನೋವುಮುಕ್ತ ಚಲನೆ.</span>
              <br />
              <span className="font-semibold">ಆರೋಗ್ಯಕರ ಬದುಕು.</span>
            </>
          ) : (
            <>
              <em className="font-serif italic text-[#BAE6FD]">Restore</em>{' '}
              <span className="font-sans font-semibold tracking-[-0.03em]">movement.</span>
              <br />
              <em className="font-serif italic text-[#BAE6FD]">Reclaim</em>{' '}
              <span className="font-sans font-semibold tracking-[-0.03em]">life.</span>
            </>
          )}
        </motion.h1>

        {/* Calm Centered Subtitle */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReduced ? { duration: 0 } : { duration: 0.6, delay: 0.26, ease: EASE_CLINICAL }}
          className="mt-6 max-w-[600px] text-[16px] leading-[1.7] text-[#E7F0EC]/90 sm:text-[18px]"
        >
          {lang === 'kn' ? (
            <>
              ಶಸ್ತ್ರಚಿಕಿತ್ಸೆಯಿಲ್ಲದ ಫಿಸಿಯೋಥೆರಪಿ, ಬೆನ್ನುಮೂಳೆ ಚಿಕಿತ್ಸೆ ಮತ್ತು ಹುಬ್ಬಳ್ಳಿಯ ವಿಶೇಷ{' '}
              <strong className="font-semibold text-white">ಇಂಡೋರ್ ಅಕ್ವಾ ಥೆರಪಿ ಪೂಲ್</strong>—10+
              ವರ್ಷಗಳ ಅನುಭವಿ ಮತ್ತು ವೈಯಕ್ತಿಕ ಆರೈಕೆಯೊಂದಿಗೆ.
            </>
          ) : (
            <>
              Evidence-led physiotherapy, non-surgical spine care, and Hubballi’s dedicated{' '}
              <strong className="font-medium text-white">Indoor Aqua Therapy Pool</strong>—uniting
              gentle buoyant relief with 10+ years of personal clinical care.
            </>
          )}
        </motion.p>

        {/* Centered Professional CTA Button & Secondary Aqua Link */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReduced ? { duration: 0 } : { duration: 0.55, delay: 0.36, ease: EASE_CLINICAL }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-[#1B7A54] px-8 text-[15px] font-semibold text-white shadow-[0_10px_28px_rgba(10,32,26,0.35)] transition-colors duration-200 hover:bg-[#156444]"
          >
            <span>{t('Book an Assessment', 'ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡಿ')}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </button>

          <button
            type="button"
            data-cursor-mode="aqua"
            onClick={() => onNavigate('aqua-therapy')}
            className="inline-flex h-12 items-center gap-2 rounded-full border border-white/30 bg-white/8 px-6 text-[14.5px] font-medium text-white backdrop-blur-xs transition-colors duration-200 hover:border-[#7DD3FC]/70 hover:bg-white/16"
          >
            <Waves className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
            <span>{t('Explore Aqua Therapy', 'ಅಕ್ವಾ ಥೆರಪಿ ಪೂಲ್ ನೋಡಿ')}</span>
          </button>
        </motion.div>

        {/* Subtle Centered Local Trust Strip */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={prefersReduced ? { duration: 0 } : { duration: 0.55, delay: 0.46, ease: EASE_CLINICAL }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-[#CBEAE0]"
        >
          <div className="inline-flex items-center gap-1.5">
            <div className="flex items-center text-[#FBBF24]" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((star) => (
                <Star key={star} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span className="font-mono font-medium tabular-nums text-white">
              {SANMATI_CLINIC_INFO.rating}/5
            </span>
            <span>
              {t(
                `(${SANMATI_CLINIC_INFO.reviewCount} Patient Reviews)`,
                `(${SANMATI_CLINIC_INFO.reviewCount} ರೋಗಿಗಳ ವಿಮರ್ಶೆಗಳು)`,
              )}
            </span>
          </div>

          <span className="hidden text-white/30 sm:inline">·</span>

          <span className="font-mono text-[12px]">
            {t('Shanti Nagar, Keshwapur, Hubballi', 'ಶಾಂತಿ ನಗರ, ಕೇಶವಾಪುರ, ಹುಬ್ಬಳ್ಳಿ')}
          </span>

          <span className="hidden text-white/30 sm:inline">·</span>

          <a
            href={SANMATI_CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 font-mono text-[12.5px] font-medium text-white transition-colors hover:text-[#7DD3FC]"
          >
            <Phone className="h-3.5 w-3.5 text-[#7DD3FC]" aria-hidden="true" />
            <span>{SANMATI_CLINIC_INFO.phoneDisplay}</span>
          </a>
        </motion.div>
      </div>

      {/* Signature Multi-Layer Animated Aqua Therapy SVG Wave Horizon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[110px] w-full overflow-hidden sm:h-[135px]"
      >
        <svg
          viewBox="0 0 1440 220"
          preserveAspectRatio="none"
          className="block h-full w-full"
          fill="none"
        >
          <defs>
            <linearGradient id="sanmatiWaveDeep" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0D7490" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#0D7490" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="sanmatiWaveMid" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#7DD3FC" stopOpacity="0.16" />
              <stop offset="50%" stopColor="#CBEAE0" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#7DD3FC" stopOpacity="0.16" />
            </linearGradient>
          </defs>

          {/* Wave Layer 1: Deep translucent hydrotherapy swell */}
          <path d={WAVE_BACK_A} fill="url(#sanmatiWaveDeep)">
            {!prefersReduced && (
              <animate
                attributeName="d"
                dur="11s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;1"
                keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
                values={`${WAVE_BACK_A};${WAVE_BACK_B};${WAVE_BACK_A}`}
              />
            )}
          </path>

          {/* Wave Layer 2: Luminous aqua crest drifting in calm counter-phase */}
          <path
            d={WAVE_CREST_A}
            fill="url(#sanmatiWaveMid)"
            stroke="#7DD3FC"
            strokeOpacity="0.38"
            strokeWidth="1.25"
          >
            {!prefersReduced && (
              <animate
                attributeName="d"
                dur="8.5s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;1"
                keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
                values={`${WAVE_CREST_A};${WAVE_CREST_B};${WAVE_CREST_A}`}
              />
            )}
          </path>

          {/* Wave Layer 3: Foreground daylight Warm Paper (#FBF9F5) transition wave */}
          <path d={WAVE_FORE_A} fill="#FBF9F5">
            {!prefersReduced && (
              <animate
                attributeName="d"
                dur="13.5s"
                repeatCount="indefinite"
                calcMode="spline"
                keyTimes="0;0.5;1"
                keySplines="0.45 0 0.55 1;0.45 0 0.55 1"
                values={`${WAVE_FORE_A};${WAVE_FORE_B};${WAVE_FORE_A}`}
              />
            )}
          </path>
        </svg>
      </div>
    </section>
  );
}
