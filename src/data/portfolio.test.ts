import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMMISSION_PILLARS,
  COMMISSION_SERVICES,
  SHOWCASE_STAGES,
  TECH_STACK_CATEGORIES,
  clampSplitPct,
  getJavaSystemCount,
  getStageIndexFromProgress,
  getTotalJavaClasses,
  validateContactForm,
} from './portfolio';

test('showcase contains CarePoint, Yamaha Aerox 155, and Material Flask with live URLs', () => {
  assert.equal(SHOWCASE_STAGES.length, 3);
  assert.equal(getJavaSystemCount(SHOWCASE_STAGES), 0);
  assert.equal(getTotalJavaClasses(SHOWCASE_STAGES), 0);
  assert.equal(
    SHOWCASE_STAGES.find((s) => s.id === 'carepoint')?.liveUrl,
    'https://carepoint-kenjorn-dev.vercel.app'
  );
  assert.equal(
    SHOWCASE_STAGES.find((s) => s.id === 'aerox-155')?.liveUrl,
    'https://remix-3d-product-landing-page-template-6786.ai.studio/'
  );
  assert.equal(
    SHOWCASE_STAGES.find((s) => s.id === 'material-flask')?.liveUrl,
    'https://3d-product-eta.vercel.app'
  );
});

test('commissions section exposes all 10 services, 4 stack layers, and 4 value pillars', () => {
  assert.equal(COMMISSION_SERVICES.length, 10);
  assert.equal(TECH_STACK_CATEGORIES.length, 4);
  assert.equal(COMMISSION_PILLARS.length, 4);
});

test('clampSplitPct clamps out-of-range and non-finite values', () => {
  assert.equal(clampSplitPct(-15), 0);
  assert.equal(clampSplitPct(142), 100);
  assert.equal(clampSplitPct(64), 64);
  assert.equal(clampSplitPct(Number.NaN), 50);
});

test('getStageIndexFromProgress handles 1, 3, and 5 showcase chapters', () => {
  assert.equal(getStageIndexFromProgress(0, 1), 0);
  assert.equal(getStageIndexFromProgress(1, 1), 0);
  assert.equal(getStageIndexFromProgress(0, 3), 0);
  assert.equal(getStageIndexFromProgress(0.5, 3), 1);
  assert.equal(getStageIndexFromProgress(0.95, 3), 2);
  assert.equal(getStageIndexFromProgress(0, 5), 0);
  assert.equal(getStageIndexFromProgress(0.28, 5), 1);
  assert.equal(getStageIndexFromProgress(0.52, 5), 2);
  assert.equal(getStageIndexFromProgress(0.75, 5), 3);
  assert.equal(getStageIndexFromProgress(0.95, 5), 4);
  assert.equal(getStageIndexFromProgress(1.5, 5), 4);
});

test('validateContactForm rejects empty and malformed input', () => {
  const errors = validateContactForm({
    name: '  ',
    email: 'invalid-email',
    subject: '',
    message: 'hi',
  });
  assert.ok(errors.name);
  assert.ok(errors.email);
  assert.ok(errors.subject);
  assert.ok(errors.message);
});

test('validateContactForm accepts complete valid submission', () => {
  const errors = validateContactForm({
    name: 'Juan Dela Cruz',
    email: 'juan@example.com',
    subject: 'Java Collaboration',
    message: 'Interested in collaborating on a desktop Java project.',
  });
  assert.deepEqual(errors, {});
});
