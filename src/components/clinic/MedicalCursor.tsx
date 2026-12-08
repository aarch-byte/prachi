import { useEffect, useRef, useState } from 'react';
import {
  inspectDomTarget,
  lerpPoint,
  type CursorPoint,
  type MedicalCursorMode,
  type MedicalCursorTone,
} from '../../utils/cursorHelpers';

interface ClickPulse {
  id: number;
  x: number;
  y: number;
  tone: MedicalCursorTone;
  aqua: boolean;
}

/**
 * Bespoke clinical precision cursor for Sanmati Physiotherapy Clinic.
 * Combines a zero-lag medical crosshair (+) with a smoothly trailing goniometer alignment ring
 * and a therapeutic pulse ripple on click. Automatically disables on touch devices and
 * whenever prefers-reduced-motion: reduce is active.
 */
export function MedicalCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<MedicalCursorMode>('default');
  const [tone, setTone] = useState<MedicalCursorTone>('light');
  const [pressed, setPressed] = useState(false);
  const [pulses, setPulses] = useState<ClickPulse[]>([]);

  const coreRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const targetRef = useRef<CursorPoint>({ x: -100, y: -100 });
  const ringPosRef = useRef<CursorPoint>({ x: -100, y: -100 });
  const visibleRef = useRef(false);
  const modeRef = useRef<MedicalCursorMode>('default');
  const toneRef = useRef<MedicalCursorTone>('light');
  const pulseIdRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const finePointerQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const syncEnabled = () => {
      const shouldEnable = finePointerQuery.matches && !reducedMotionQuery.matches;
      setEnabled(shouldEnable);
    };

    syncEnabled();
    finePointerQuery.addEventListener('change', syncEnabled);
    reducedMotionQuery.addEventListener('change', syncEnabled);

    return () => {
      finePointerQuery.removeEventListener('change', syncEnabled);
      reducedMotionQuery.removeEventListener('change', syncEnabled);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!enabled) {
      root.classList.remove('has-medical-cursor');
      visibleRef.current = false;
      setVisible(false);
      return;
    }

    root.classList.add('has-medical-cursor');

    let rafId = 0;

    const animateRing = () => {
      ringPosRef.current = lerpPoint(ringPosRef.current, targetRef.current, 0.2);
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPosRef.current.x}px, ${ringPosRef.current.y}px, 0)`;
      }
      rafId = window.requestAnimationFrame(animateRing);
    };
    rafId = window.requestAnimationFrame(animateRing);

    const updateTargetState = (eventTarget: EventTarget | null) => {
      const next = inspectDomTarget(eventTarget);
      if (next.mode !== modeRef.current) {
        modeRef.current = next.mode;
        setMode(next.mode);
      }
      if (next.tone !== toneRef.current) {
        toneRef.current = next.tone;
        setTone(next.tone);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;

      const x = e.clientX;
      const y = e.clientY;
      targetRef.current = { x, y };

      if (!visibleRef.current) {
        ringPosRef.current = { x, y };
        visibleRef.current = true;
        setVisible(true);
      }

      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      }

      updateTargetState(e.target);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      setPressed(true);
      updateTargetState(e.target);

      if (modeRef.current !== 'text') {
        const id = ++pulseIdRef.current;
        const newPulse: ClickPulse = {
          id,
          x: e.clientX,
          y: e.clientY,
          tone: toneRef.current,
          aqua: modeRef.current === 'aqua',
        };
        setPulses((prev) => [...prev.slice(-3), newPulse]);
        window.setTimeout(() => {
          setPulses((prev) => prev.filter((p) => p.id !== id));
        }, 480);
      }
    };

    const handlePointerUp = () => {
      setPressed(false);
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      setPressed(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      root.classList.remove('has-medical-cursor');
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isHiddenForText = mode === 'text';
  const isAqua = mode === 'aqua';
  const isInteractive = mode === 'interactive';
  const isDark = tone === 'dark';

  const coreColor = isAqua
    ? isDark
      ? '#7DD3FC'
      : '#0D7490'
    : isDark
      ? '#A7F3D0'
      : '#14532D';

  const ringStroke = isAqua
    ? isDark
      ? 'rgba(125, 211, 252, 0.85)'
      : 'rgba(13, 116, 144, 0.72)'
    : isDark
      ? 'rgba(167, 243, 208, 0.72)'
      : 'rgba(20, 83, 45, 0.56)';

  const ringFill = isAqua
    ? isDark
      ? 'rgba(125, 211, 252, 0.14)'
      : 'rgba(13, 116, 144, 0.10)'
    : isInteractive
      ? isDark
        ? 'rgba(167, 243, 208, 0.14)'
        : 'rgba(20, 83, 45, 0.08)'
      : 'transparent';

  const ringScale = pressed
    ? 0.82
    : isAqua
      ? 1.32
      : isInteractive
        ? 1.24
        : 1;

  const coreRotation = pressed ? 45 : isInteractive ? 90 : isAqua ? 45 : 0;

  return (
    <div
      data-testid="medical-cursor"
      data-visible={visible && !isHiddenForText ? 'true' : 'false'}
      data-mode={mode}
      data-tone={tone}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Click Therapeutic Pulse Ripples */}
      {pulses.map((pulse) => (
        <span
          key={pulse.id}
          className="medical-cursor-pulse pointer-events-none fixed left-0 top-0 rounded-full"
          style={{
            left: `${pulse.x}px`,
            top: `${pulse.y}px`,
            borderColor: pulse.aqua
              ? pulse.tone === 'dark'
                ? '#7DD3FC'
                : '#0D7490'
              : pulse.tone === 'dark'
                ? '#A7F3D0'
                : '#14532D',
          }}
        />
      ))}

      {/* Trailing Orthopaedic Goniometer Alignment Ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 will-change-transform"
        style={{
          opacity: visible && !isHiddenForText ? 1 : 0,
          transition: 'opacity 160ms ease',
        }}
      >
        <div
          style={{
            transform: `translate(-50%, -50%) scale(${ringScale})`,
            transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <svg
            width="36"
            height="36"
            viewBox="0 0 36 36"
            fill="none"
            className="block overflow-visible"
          >
            {/* Outer therapeutic circle */}
            <circle
              cx="18"
              cy="18"
              r="14"
              fill={ringFill}
              stroke={ringStroke}
              strokeWidth={isInteractive || isAqua ? '1.35' : '1.1'}
              style={{ transition: 'stroke 160ms ease, fill 160ms ease' }}
            />
            {/* Secondary buoyant water halo in Aqua mode */}
            {isAqua && (
              <circle
                cx="18"
                cy="18"
                r="10.2"
                stroke={ringStroke}
                strokeOpacity="0.45"
                strokeWidth="0.9"
                strokeDasharray="2.5 3"
              />
            )}
            {/* Four precision goniometer calibration ticks at 0°, 90°, 180°, 270° */}
            <line x1="18" y1="1.5" x2="18" y2="4.5" stroke={ringStroke} strokeWidth="1.2" strokeLinecap="round" />
            <line x1="18" y1="31.5" x2="18" y2="34.5" stroke={ringStroke} strokeWidth="1.2" strokeLinecap="round" />
            <line x1="1.5" y1="18" x2="4.5" y2="18" stroke={ringStroke} strokeWidth="1.2" strokeLinecap="round" />
            <line x1="31.5" y1="18" x2="34.5" y2="18" stroke={ringStroke} strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </div>
      </div>

      {/* Zero-Lag Clinical Medical Crosshair (+) Hotspot */}
      <div
        ref={coreRef}
        className="pointer-events-none fixed left-0 top-0 will-change-transform"
        style={{
          opacity: visible && !isHiddenForText ? 1 : 0,
          transition: 'opacity 140ms ease',
        }}
      >
        <div
          style={{
            transform: `translate(-50%, -50%) rotate(${coreRotation}deg) scale(${pressed ? 0.85 : 1})`,
            transition: 'transform 170ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 16 16"
            fill="none"
            className="block"
            style={{
              filter: isDark
                ? 'drop-shadow(0 0 2px rgba(15, 39, 34, 0.85))'
                : 'drop-shadow(0 0 1.5px rgba(251, 249, 245, 0.9))',
            }}
          >
            {/* Clinical Swiss-style Medical Plus Sign */}
            <rect
              x="6.75"
              y="2.5"
              width="2.5"
              height="11"
              rx="1.1"
              fill={coreColor}
            />
            <rect
              x="2.5"
              y="6.75"
              width="11"
              height="2.5"
              rx="1.1"
              fill={coreColor}
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
