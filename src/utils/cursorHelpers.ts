export type MedicalCursorMode = 'default' | 'interactive' | 'aqua' | 'text';
export type MedicalCursorTone = 'light' | 'dark';

export interface CursorPoint {
  x: number;
  y: number;
}

/**
 * Exponentially eases a trailing cursor coordinate toward the pointer target.
 */
export function lerpPoint(current: CursorPoint, target: CursorPoint, factor: number): CursorPoint {
  const clampedFactor = Math.max(0.01, Math.min(1, factor));
  const dx = target.x - current.x;
  const dy = target.y - current.y;

  if (Math.abs(dx) < 0.05 && Math.abs(dy) < 0.05) {
    return { x: target.x, y: target.y };
  }

  return {
    x: current.x + dx * clampedFactor,
    y: current.y + dy * clampedFactor,
  };
}

export interface ElementCursorDescriptor {
  tagName: string;
  inputType?: string | null;
  isContentEditable?: boolean;
  explicitMode?: string | null;
  explicitTone?: string | null;
  hasInteractiveAncestor?: boolean;
  hasAquaAncestor?: boolean;
  hasDarkAncestor?: boolean;
}

const TEXT_INPUT_TYPES = new Set([
  '',
  'text',
  'tel',
  'email',
  'search',
  'url',
  'password',
  'number',
]);

/**
 * Classifies the semantic medical cursor state from a normalized element descriptor.
 */
export function classifyCursorMode(desc: ElementCursorDescriptor): MedicalCursorMode {
  const tag = desc.tagName.toUpperCase();

  if (
    tag === 'TEXTAREA' ||
    tag === 'SELECT' ||
    desc.isContentEditable ||
    (tag === 'INPUT' && TEXT_INPUT_TYPES.has((desc.inputType ?? '').toLowerCase()))
  ) {
    return 'text';
  }

  if (desc.explicitMode === 'aqua' || desc.hasAquaAncestor) {
    return 'aqua';
  }

  if (desc.explicitMode === 'interactive' || desc.hasInteractiveAncestor) {
    return 'interactive';
  }

  return 'default';
}

/**
 * Determines whether the cursor is currently over a dark or light surface
 * so clinical crosshair contrast remains crisp across every clinic band.
 */
export function classifyCursorTone(desc: ElementCursorDescriptor): MedicalCursorTone {
  if (desc.explicitTone === 'dark' || desc.hasDarkAncestor) {
    return 'dark';
  }
  return 'light';
}

const DARK_BG_CLASS_TOKENS = new Set([
  'bg-[#0F2722]',
  'bg-[#122B24]',
  'bg-[#14532D]',
  'bg-[#1B7A54]',
  'bg-[#0D7490]',
  'bg-[#122B24]/30',
  'bg-[#122B24]/96',
]);

/**
 * Checks whether an element's class list includes an explicit dark background token
 * (ignoring prefixed variants such as selection:bg-* or hover:bg-*).
 */
export function hasDarkSurfaceClass(classTokens: Iterable<string>): boolean {
  for (const token of classTokens) {
    if (DARK_BG_CLASS_TOKENS.has(token)) {
      return true;
    }
  }
  return false;
}

function findDarkSurfaceAncestor(el: Element): boolean {
  let current: Element | null = el;
  while (current && current.tagName !== 'BODY' && current.tagName !== 'HTML') {
    const explicit = current.getAttribute('data-cursor-tone');
    if (explicit === 'dark') return true;
    if (explicit === 'light') return false;

    const tag = current.tagName;
    if (tag === 'HEADER' || tag === 'FOOTER') return true;
    if (hasDarkSurfaceClass(current.classList)) return true;

    current = current.parentElement;
  }
  return false;
}

/**
 * Extracts a normalized descriptor from a real DOM Element using closest() queries.
 */
export function inspectDomTarget(target: EventTarget | null): {
  mode: MedicalCursorMode;
  tone: MedicalCursorTone;
} {
  if (!(target instanceof Element)) {
    return { mode: 'default', tone: 'light' };
  }

  const inputEl = target instanceof HTMLInputElement ? target : null;
  const modeEl = target.closest('[data-cursor-mode]');
  const toneEl = target.closest('[data-cursor-tone]');
  const interactiveEl = target.closest(
    'a, button, [role="button"], label[for], summary, input[type="checkbox"], input[type="radio"]',
  );

  const descriptor: ElementCursorDescriptor = {
    tagName: target.tagName,
    inputType: inputEl?.type ?? null,
    isContentEditable: target instanceof HTMLElement ? target.isContentEditable : false,
    explicitMode: modeEl?.getAttribute('data-cursor-mode') ?? null,
    explicitTone: toneEl?.getAttribute('data-cursor-tone') ?? null,
    hasInteractiveAncestor: Boolean(interactiveEl),
    hasAquaAncestor: modeEl?.getAttribute('data-cursor-mode') === 'aqua',
    hasDarkAncestor: findDarkSurfaceAncestor(target),
  };

  return {
    mode: classifyCursorMode(descriptor),
    tone: classifyCursorTone(descriptor),
  };
}
