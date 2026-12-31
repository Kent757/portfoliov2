import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SHOWCASE_STAGES,
  clampSplitPct,
  getStageIndexFromProgress,
  getTotalJavaClasses,
  validateContactForm,
} from './portfolio';

test('total Java classes matches portfolio quick stats (235)', () => {
  assert.equal(SHOWCASE_STAGES.length, 4);
  assert.equal(getTotalJavaClasses(SHOWCASE_STAGES), 235);
});

test('clampSplitPct clamps out-of-range and non-finite values', () => {
  assert.equal(clampSplitPct(-15), 0);
  assert.equal(clampSplitPct(142), 100);
  assert.equal(clampSplitPct(64), 64);
  assert.equal(clampSplitPct(Number.NaN), 50);
});

test('getStageIndexFromProgress maps scroll progress to showcase chapters', () => {
  assert.equal(getStageIndexFromProgress(0), 0);
  assert.equal(getStageIndexFromProgress(0.3), 1);
  assert.equal(getStageIndexFromProgress(0.65), 2);
  assert.equal(getStageIndexFromProgress(0.95), 3);
  assert.equal(getStageIndexFromProgress(1.5), 3);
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
