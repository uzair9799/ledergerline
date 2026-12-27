import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clamp,
  computeDocumentScrollProgress,
  computeElementProgress,
  computeHeroOffset,
  computeParallaxOffset,
  formatParallaxTransform,
} from './parallax';

test('clamp restricts numbers to bounds and guards NaN', () => {
  assert.equal(clamp(1.4, 0, 1), 1);
  assert.equal(clamp(-0.5, 0, 1), 0);
  assert.equal(clamp(0.35, 0, 1), 0.35);
  assert.equal(clamp(Number.NaN, 0, 1), 0);
});

test('computeDocumentScrollProgress normalizes scroll accurately', () => {
  assert.equal(computeDocumentScrollProgress(0, 2000, 1000), 0);
  assert.equal(computeDocumentScrollProgress(500, 2000, 1000), 0.5);
  assert.equal(computeDocumentScrollProgress(1200, 2000, 1000), 1);
  assert.equal(computeDocumentScrollProgress(100, 800, 1000), 0);
});

test('computeElementProgress transitions smoothly from 0 to 1', () => {
  assert.equal(computeElementProgress(900, 300, 900), 0);
  assert.equal(computeElementProgress(300, 300, 900), 0.5);
  assert.equal(computeElementProgress(-300, 300, 900), 1);
});

test('computeParallaxOffset produces symmetric centered offsets', () => {
  assert.equal(computeParallaxOffset(0, 48), -48);
  assert.equal(computeParallaxOffset(0.5, 48), 0);
  assert.equal(computeParallaxOffset(1, 48), 48);
});

test('computeHeroOffset scales scroll speed and respects cap', () => {
  assert.equal(computeHeroOffset(-40, 0.25, 200), 0);
  assert.equal(computeHeroOffset(400, 0.25, 200), 100);
  assert.equal(computeHeroOffset(2000, 0.25, 200), 200);
});

test('formatParallaxTransform emits GPU-friendly translate3d string', () => {
  assert.equal(formatParallaxTransform(0, 24.567), 'translate3d(0px, 24.57px, 0)');
  assert.equal(formatParallaxTransform(4, -12, 1.08), 'translate3d(4px, -12px, 0) scale(1.08)');
});
