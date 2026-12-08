import test from 'node:test';
import assert from 'node:assert/strict';
import {
  classifyCursorMode,
  classifyCursorTone,
  hasDarkSurfaceClass,
  lerpPoint,
} from './cursorHelpers';

test('lerpPoint smoothly approaches target and snaps within subpixel threshold', () => {
  const step = lerpPoint({ x: 0, y: 0 }, { x: 100, y: 200 }, 0.2);
  assert.equal(step.x, 20);
  assert.equal(step.y, 40);

  const snapped = lerpPoint({ x: 99.98, y: 199.97 }, { x: 100, y: 200 }, 0.2);
  assert.deepEqual(snapped, { x: 100, y: 200 });
});

test('classifyCursorMode prioritizes text inputs, then aqua zones, then interactive controls', () => {
  assert.equal(
    classifyCursorMode({ tagName: 'INPUT', inputType: 'tel', hasInteractiveAncestor: true }),
    'text',
  );
  assert.equal(
    classifyCursorMode({ tagName: 'TEXTAREA', hasAquaAncestor: true }),
    'text',
  );
  assert.equal(
    classifyCursorMode({ tagName: 'BUTTON', hasAquaAncestor: true, hasInteractiveAncestor: true }),
    'aqua',
  );
  assert.equal(
    classifyCursorMode({ tagName: 'SPAN', hasInteractiveAncestor: true }),
    'interactive',
  );
  assert.equal(
    classifyCursorMode({ tagName: 'DIV' }),
    'default',
  );
});

test('classifyCursorTone and hasDarkSurfaceClass ignore selection/hover variants', () => {
  assert.equal(classifyCursorTone({ tagName: 'SECTION', explicitTone: 'dark' }), 'dark');
  assert.equal(classifyCursorTone({ tagName: 'HEADER', hasDarkAncestor: true }), 'dark');
  assert.equal(classifyCursorTone({ tagName: 'DIV', hasDarkAncestor: false }), 'light');
  assert.equal(hasDarkSurfaceClass(['bg-[#FBF9F5]', 'selection:bg-[#14532D]/15', 'hover:bg-[#14532D]']), false);
  assert.equal(hasDarkSurfaceClass(['relative', 'bg-[#0F2722]', 'text-white']), true);
});
