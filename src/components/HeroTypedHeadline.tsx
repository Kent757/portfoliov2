import { useEffect, useState } from 'react';
import {
  HERO_HEADLINE_FULL,
  type TypewriterPhase,
  getNextTypewriterStep,
  splitHeroHeadlineTyped,
} from '../data/portfolio';

export function HeroTypedHeadline() {
  const [state, setState] = useState<{
    charCount: number;
    phase: TypewriterPhase;
  }>(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {
      charCount: prefersReduced ? HERO_HEADLINE_FULL.length : 1,
      phase: prefersReduced ? 'pauseFull' : 'typing',
    };
  });

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setState({
        charCount: HERO_HEADLINE_FULL.length,
        phase: 'pauseFull',
      });
      return;
    }

    const next = getNextTypewriterStep(state.charCount, state.phase);
    const timer = window.setTimeout(() => {
      setState({ charCount: next.charCount, phase: next.phase });
    }, next.delayMs);

    return () => {
      window.clearTimeout(timer);
    };
  }, [state.charCount, state.phase]);

  const parts = splitHeroHeadlineTyped(state.charCount);

  return (
    <h1 className="hero-title" data-testid="hero-live-title">
      <span className="sr-only">Hi, I&apos;m Kent John Paroni.</span>
      <span className="hero-title-sizer" aria-hidden="true">
        Hi, I&apos;m <span className="hero-name-accent">Kent</span>
        <br />
        John Paroni.
      </span>
      <span className="hero-title-live" aria-hidden="true">
        {parts.prefix}
        {parts.accent ? (
          <span className="hero-name-accent">{parts.accent}</span>
        ) : null}
        {!parts.hasLineBreak ? <span className="hero-type-cursor" /> : null}
        {parts.hasLineBreak ? <br /> : null}
        {parts.line2}
        {parts.hasLineBreak ? <span className="hero-type-cursor" /> : null}
      </span>
    </h1>
  );
}
