import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';
import type { ClinicService } from '../../data/sanmatiClinicData';
import type { ClinicPageId } from '../../utils/clinicHelpers';

interface ScrollRevealerProps {
  children: ReactNode;
  delayMs?: number;
  className?: string;
}

/**
 * Native Intersection Observer scroll-triggered upwards-fade revealer.
 * Respects both JS prefers-reduced-motion detection and CSS reduced-motion rules in index.css.
 */
export function ScrollRevealer({ children, delayMs = 0, className = '' }: ScrollRevealerProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (typeof IntersectionObserver === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (revealed) return;
    const node = ref.current;
    if (!node) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setRevealed(true);
      return;
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setRevealed(true);
      }
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -32px 0px',
      },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener('change', handleMotionChange);
    };
  }, [revealed]);

  return (
    <div
      ref={ref}
      data-revealed={revealed ? 'true' : 'false'}
      className={`service-card-revealer ${revealed ? 'service-card-revealer--visible' : ''} ${className}`}
      style={delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}

interface ServiceCardProps {
  service: ClinicService;
  index: number;
  onNavigate: (page: ClinicPageId, slug?: string) => void;
  isCurrent?: boolean;
}

export function ServiceCard({ service, index, onNavigate, isCurrent = false }: ServiceCardProps) {
  const isAqua = service.slug === 'aqua-therapy';

  const handleOpen = () => {
    if (isAqua) {
      onNavigate('aqua-therapy');
    } else {
      onNavigate('services', service.slug);
    }
  };

  return (
    <ScrollRevealer delayMs={(index % 3) * 75} className="h-full">
      <article
        data-cursor-mode={isAqua ? 'aqua' : undefined}
        className={`group flex h-full flex-col overflow-hidden rounded-xl border bg-white transition-all duration-200 hover:shadow-[0_12px_32px_rgba(18,43,36,0.06)] ${
          isCurrent
            ? 'border-[#14532D] ring-1 ring-[#14532D]/15'
            : 'border-[#E5E0D6] hover:border-[#14532D]/60'
        }`}
      >
        <button
          type="button"
          onClick={handleOpen}
          className="aspect-[16/10] w-full overflow-hidden border-b border-[#E5E0D6] bg-[#E7F0EC] text-left"
        >
          <img
            src={service.heroImage}
            alt={service.imageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        </button>

        <div className="flex flex-1 flex-col p-6">
          <div className="flex items-center justify-between gap-2">
            <span
              className={`font-mono text-[10.5px] uppercase tracking-[0.14em] ${
                isAqua ? 'font-semibold text-[#0D7490]' : 'text-[#57534E]'
              }`}
            >
              {service.category}
            </span>
            {isCurrent && (
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#14532D]">
                Viewing
              </span>
            )}
          </div>

          <h3 className="mt-1.5 font-serif text-[22px] font-medium leading-snug text-[#1C1917]">
            {service.shortTitle}
          </h3>
          <p className="mt-2.5 flex-1 text-[14.5px] leading-relaxed text-[#57534E]">
            {service.summary}
          </p>

          <div className="mt-5 border-t border-[#EFECE5] pt-4">
            <button
              type="button"
              onClick={handleOpen}
              className={`inline-flex items-center gap-1.5 text-[13.5px] font-semibold ${
                isAqua ? 'text-[#0D7490]' : 'text-[#14532D]'
              } hover:underline`}
            >
              <span>Discover protocol</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </article>
    </ScrollRevealer>
  );
}
