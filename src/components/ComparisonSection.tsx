import { useEffect, useRef, useState } from 'react';
import {
  SHOWCASE_STAGES,
  getJavaSystemCount,
  getNextLivePortraitMode,
  getTotalJavaClasses,
} from '../data/portfolio';

function JavaNeonGlyph() {
  return (
    <svg
      className="compare-glyph compare-glyph-java"
      viewBox="0 0 88 96"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="javaSteamGrad" x1="44" y1="6" x2="44" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffc857" />
          <stop offset="55%" stopColor="#ff9429" />
          <stop offset="100%" stopColor="#f97316" />
        </linearGradient>
        <linearGradient id="javaCupGrad" x1="12" y1="48" x2="76" y2="88" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7ee4ff" />
          <stop offset="100%" stopColor="#269be8" />
        </linearGradient>
      </defs>
      <path
        d="M46 42C36 33 52 24 44 10"
        stroke="url(#javaSteamGrad)"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <path
        d="M55 44C47 36 60 28 53 16"
        stroke="url(#javaSteamGrad)"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <path
        d="M36 45C31 39 39 33 34 25"
        stroke="#ffba5a"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M17 61C8 65 13 73 39 74C61 75 74 71 68 65"
        stroke="url(#javaCupGrad)"
        strokeWidth="3.1"
        strokeLinecap="round"
      />
      <path
        d="M20 71C13 75 21 82 43 82C61 82 70 78 65 73"
        stroke="url(#javaCupGrad)"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M21 81C18 87 31 90 47 89C61 88 73 83 70 77"
        stroke="url(#javaCupGrad)"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.88"
      />
      <path
        d="M25 51C25 56 61 56 61 51"
        stroke="url(#javaCupGrad)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M24 51C22 61 27 68 43 68C58 68 63 61 61 51"
        stroke="url(#javaCupGrad)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M62 52C71 50 75 56 71 62C68 66 63 66 61 64"
        stroke="url(#javaCupGrad)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AiChipNeonGlyph() {
  return (
    <svg
      className="compare-glyph compare-glyph-chip"
      viewBox="0 0 92 92"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="chipLineGrad" x1="12" y1="12" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8ce8ff" />
          <stop offset="100%" stopColor="#269be8" />
        </linearGradient>
      </defs>
      {[28, 37, 46, 55, 64].map((pos) => (
        <g key={`tb-${pos}`} stroke="url(#chipLineGrad)" strokeWidth="2.4" strokeLinecap="round">
          <line x1={pos} y1="11" x2={pos} y2="21" />
          <line x1={pos} y1="71" x2={pos} y2="81" />
        </g>
      ))}
      {[28, 37, 46, 55, 64].map((pos) => (
        <g key={`lr-${pos}`} stroke="url(#chipLineGrad)" strokeWidth="2.4" strokeLinecap="round">
          <line x1="11" y1={pos} x2="21" y2={pos} />
          <line x1="71" y1={pos} x2="81" y2={pos} />
        </g>
      ))}
      <rect
        x="21"
        y="21"
        width="50"
        height="50"
        rx="10"
        stroke="url(#chipLineGrad)"
        strokeWidth="2.8"
        fill="rgba(9, 25, 45, 0.55)"
      />
      <rect
        x="26"
        y="26"
        width="40"
        height="40"
        rx="7"
        stroke="url(#chipLineGrad)"
        strokeWidth="1.2"
        opacity="0.55"
      />
      <path
        d="M46 31V61"
        stroke="#7ee4ff"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M45 32C40 31 36 34 36 38C33 39 32 43 34 46C32 49 33 54 37 55C37 59 41 61 45 60"
        stroke="#7ee4ff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M47 32C52 31 56 34 56 38C59 39 60 43 58 46C60 49 59 54 55 55C55 59 51 61 47 60"
        stroke="#7ee4ff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 42H41M35 49H40M51 42H56M52 49H57M39 36C41 37 42 39 42 41M53 36C51 37 50 39 50 41M39 55C41 54 42 52 42 50M53 55C51 54 50 52 50 50"
        stroke="#7ee4ff"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.9"
      />
    </svg>
  );
}

function VsCodeNeonGlyph() {
  return (
    <svg
      className="compare-glyph compare-glyph-vscode"
      viewBox="0 0 88 88"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="vscodeNeonGrad" x1="10" y1="12" x2="76" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8ce8ff" />
          <stop offset="55%" stopColor="#35c9ff" />
          <stop offset="100%" stopColor="#1d8be6" />
        </linearGradient>
      </defs>
      <path
        d="M62 13L75 19.5V68.5L62 75L29 50.5L16 60L10 54.5L22 44L10 33.5L16 28L29 37.5L62 13Z"
        stroke="url(#vscodeNeonGrad)"
        strokeWidth="2.8"
        strokeLinejoin="round"
        fill="rgba(9, 28, 52, 0.55)"
      />
      <path
        d="M62 29L41 44L62 59V29Z"
        stroke="#8ce8ff"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="rgba(5, 16, 30, 0.85)"
      />
      <line
        x1="62"
        y1="14"
        x2="62"
        y2="74"
        stroke="#7ee4ff"
        strokeWidth="1.6"
        opacity="0.55"
      />
    </svg>
  );
}

function GearOutline({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path
        d="M27.6 8.5h8.8l1.6 6.4a18.2 18.2 0 0 1 4.7 2l5.7-3.4 6.2 6.2-3.4 5.7a18.2 18.2 0 0 1 2 4.7l6.4 1.6v8.8l-6.4 1.6a18.2 18.2 0 0 1-2 4.7l3.4 5.7-6.2 6.2-5.7-3.4a18.2 18.2 0 0 1-4.7 2l-1.6 6.4h-8.8l-1.6-6.4a18.2 18.2 0 0 1-4.7-2l-5.7 3.4-6.2-6.2 3.4-5.7a18.2 18.2 0 0 1-2-4.7l-6.4-1.6v-8.8l6.4-1.6a18.2 18.2 0 0 1 2-4.7l-3.4-5.7 6.2-6.2 5.7 3.4a18.2 18.2 0 0 1 4.7-2l1.6-6.4Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="10.5" stroke="currentColor" strokeWidth="1.9" />
    </svg>
  );
}

export function ComparisonSection() {
  const [liveMode, setLiveMode] = useState<'human' | 'robot'>('human');
  const stageRef = useRef<HTMLDivElement | null>(null);
  const bezelRef = useRef<HTMLDivElement | null>(null);
  const totalClasses = getTotalJavaClasses(SHOWCASE_STAGES);
  const javaSystemCount = getJavaSystemCount(SHOWCASE_STAGES);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let intervalId: number | null = null;
    const startTimer = window.setTimeout(() => {
      setLiveMode((prev) => getNextLivePortraitMode(prev));
      intervalId = window.setInterval(() => {
        setLiveMode((prev) => getNextLivePortraitMode(prev));
      }, 2400);
    }, 1000);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== null) window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const stage = stageRef.current;
    const bezel = bezelRef.current;
    if (prefersReduced || !stage || !bezel) return;

    const getRestAngle = () =>
      window.innerWidth <= 960
        ? { rx: 0, ry: 0 }
        : { rx: 1.5, ry: 9 };

    let { rx: curRotX, ry: curRotY } = getRestAngle();
    let targetRotX = curRotX;
    let targetRotY = curRotY;
    let velX = 0;
    let velY = 0;
    let rafId: number | null = null;

    const tick = () => {
      const ax = (targetRotX - curRotX) * 0.08;
      const ay = (targetRotY - curRotY) * 0.08;
      velX = (velX + ax) * 0.82;
      velY = (velY + ay) * 0.82;
      curRotX += velX;
      curRotY += velY;

      bezel.style.transform = `perspective(1150px) rotateY(${curRotY.toFixed(2)}deg) rotateX(${curRotX.toFixed(2)}deg)`;

      const settled =
        Math.abs(targetRotX - curRotX) < 0.01 &&
        Math.abs(targetRotY - curRotY) < 0.01 &&
        Math.abs(velX) < 0.01 &&
        Math.abs(velY) < 0.01;

      if (settled) {
        bezel.style.transform = `perspective(1150px) rotateY(${targetRotY.toFixed(2)}deg) rotateX(${targetRotX.toFixed(2)}deg)`;
        rafId = null;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = stage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      const rest = getRestAngle();
      targetRotY = rest.ry + nx * 12;
      targetRotX = rest.rx - ny * 9;
      ensureLoop();
    };

    const onPointerLeave = () => {
      const rest = getRestAngle();
      targetRotX = rest.rx;
      targetRotY = rest.ry;
      ensureLoop();
    };

    stage.addEventListener('pointermove', onPointerMove);
    stage.addEventListener('pointerleave', onPointerLeave);

    return () => {
      stage.removeEventListener('pointermove', onPointerMove);
      stage.removeEventListener('pointerleave', onPointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section id="modes" className="compare-section">
      <div className="compare-backdrop" aria-hidden="true">
        <div className="compare-grid-bg" />
        <div className="compare-glow-orb compare-glow-left" />
        <div className="compare-glow-orb compare-glow-right" />
      </div>

      <div className="container compare-grid">
        <div className="compare-stage" ref={stageRef}>
          <GearOutline className="compare-gear compare-gear-top" />
          <GearOutline className="compare-gear compare-gear-bottom" />

          <span className="compare-node compare-node-left" aria-hidden="true" />
          <span className="compare-node compare-node-right" aria-hidden="true" />
          <span className="compare-trace compare-trace-top" aria-hidden="true" />
          <span className="compare-trace compare-trace-bottom" aria-hidden="true" />

          <pre className="compare-binary" aria-hidden="true">
            {'    0\n0101110\n0111101\n 000100\n0101001\n 1'}
          </pre>

          <div className="compare-bezel" ref={bezelRef} id="compare-bezel">
            <div
              className="comparison-wrap"
              id="comparison-wrap"
              data-live-mode={liveMode}
            >
              <div className="comparison-layer">
                <img
                  src="/assets/portfolio/kent-human.jpg"
                  alt="Kent John Paroni formal portrait representing core Java engineering foundation"
                  className="comparison-img"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div
                className={`comparison-layer comparison-robot-layer${
                  liveMode === 'robot' ? ' is-visible' : ''
                }`}
              >
                <img
                  src="/assets/portfolio/kent-robot.jpg"
                  alt="Kent John Paroni in robot mode representing AI-assisted development workflow"
                  className="comparison-img"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>

          <VsCodeNeonGlyph />
          <JavaNeonGlyph />
          <AiChipNeonGlyph />
        </div>

        <div className="compare-copy">
          <p className="section-kicker compare-kicker">Who I am</p>
          <h2 className="section-title compare-title">
            Java logic
            <br />
            meets AI tools.
          </h2>

          <div className="compare-bio-card">
            <p className="compare-bio-text">
              Kumusta! I'm Kent John Paroni — a BSIS student at CMDI Bay, Laguna
              and TESDA NC II passer. Java is my weapon of choice for software,
              paired with AI tools as force multipliers, not shortcuts.
            </p>
          </div>

          <div className="compare-metrics">
            {javaSystemCount > 0 ? (
              <>
                <div className="metric-item">
                  <span className="metric-value">{javaSystemCount}</span>
                  <span className="metric-label">Full Java systems</span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">{totalClasses}</span>
                  <span className="metric-label">Java classes written</span>
                </div>
              </>
            ) : (
              <>
                <div className="metric-item">
                  <span className="metric-value">{SHOWCASE_STAGES.length}</span>
                  <span className="metric-label">
                    {SHOWCASE_STAGES.length === 1
                      ? 'Featured live project'
                      : 'Featured live projects'}
                  </span>
                </div>
                <div className="metric-item">
                  <span className="metric-value">NC II</span>
                  <span className="metric-label">TESDA certified</span>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
