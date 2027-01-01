import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COMMISSION_PILLARS,
  COMMISSION_SERVICES,
  HERO_HEADLINE_FULL,
  SHOWCASE_STAGES,
  TECH_STACK_CATEGORIES,
  clampSplitPct,
  getJavaSystemCount,
  getNextLivePortraitMode,
  getNextTypewriterStep,
  getStageIndexFromProgress,
  getTotalJavaClasses,
  splitHeroHeadlineTyped,
  validateContactForm,
} from './portfolio';

test('showcase contains CarePoint, Yamaha Aerox 155, Material Flask, Aegis Arm MK-V, and Toyota Supra GTR with live URLs', () => {
  assert.equal(SHOWCASE_STAGES.length, 5);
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
  assert.equal(
    SHOWCASE_STAGES.find((s) => s.id === 'aegis-arm')?.liveUrl,
    'https://kenjorn-ai-prosthetic.ai.studio'
  );
  assert.equal(
    SHOWCASE_STAGES.find((s) => s.id === 'supra-gtr')?.liveUrl,
    'https://kenjorn-supra-gtr.ai.studio'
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

test('getNextLivePortraitMode toggles between human and robot', () => {
  assert.equal(getNextLivePortraitMode('human'), 'robot');
  assert.equal(getNextLivePortraitMode('robot'), 'human');
});

test('splitHeroHeadlineTyped and getNextTypewriterStep slice lines and loop live typing cleanly', () => {
  assert.deepEqual(splitHeroHeadlineTyped(0), {
    prefix: '',
    accent: '',
    hasLineBreak: false,
    line2: '',
  });
  assert.deepEqual(splitHeroHeadlineTyped(10), {
    prefix: "Hi, I'm ",
    accent: 'Ke',
    hasLineBreak: false,
    line2: '',
  });
  assert.deepEqual(splitHeroHeadlineTyped(HERO_HEADLINE_FULL.length), {
    prefix: "Hi, I'm ",
    accent: 'Kent',
    hasLineBreak: true,
    line2: 'John Paroni.',
  });

  const step1 = getNextTypewriterStep(1, 'typing');
  assert.equal(step1.charCount, 2);
  assert.equal(step1.phase, 'typing');

  const atFull = getNextTypewriterStep(HERO_HEADLINE_FULL.length - 1, 'typing');
  assert.equal(atFull.charCount, HERO_HEADLINE_FULL.length);
  assert.equal(atFull.phase, 'pauseFull');

  const toDelete = getNextTypewriterStep(HERO_HEADLINE_FULL.length, 'pauseFull');
  assert.equal(toDelete.phase, 'deleting');

  const atZero = getNextTypewriterStep(1, 'deleting');
  assert.equal(atZero.charCount, 0);
  assert.equal(atZero.phase, 'pauseEmpty');

  const restart = getNextTypewriterStep(0, 'pauseEmpty');
  assert.equal(restart.charCount, 1);
  assert.equal(restart.phase, 'typing');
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
