import { useRef, useState } from 'react';
import {
  SHOWCASE_STAGES,
  clampSplitPct,
  getJavaSystemCount,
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
      {/* Rising steam swirls */}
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
      {/* Subtle rising heat wisps */}
      <path
        d="M36 45C31 39 39 33 34 25"
        stroke="#ffba5a"
        strokeWidth="1.9"
        strokeLinecap="round"
        opacity="0.7"
      />
      {/* Saucer rings */}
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
      {/* Cup rim & body */}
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
      {/* Cup handle */}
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
      {/* Top & bottom pins */}
      {[28, 37, 46, 55, 64].map((pos) => (
        <g key={`tb-${pos}`} stroke="url(#chipLineGrad)" strokeWidth="2.4" strokeLinecap="round">
          <line x1={pos} y1="11" x2={pos} y2="21" />
          <line x1={pos} y1="71" x2={pos} y2="81" />
        </g>
      ))}
      {/* Left & right pins */}
      {[28, 37, 46, 55, 64].map((pos) => (
        <g key={`lr-${pos}`} stroke="url(#chipLineGrad)" strokeWidth="2.4" strokeLinecap="round">
          <line x1="11" y1={pos} x2="21" y2={pos} />
          <line x1="71" y1={pos} x2="81" y2={pos} />
        </g>
      ))}
      {/* Outer beveled chip frame */}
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
      {/* Brain hemispheres inside */}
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
  const [splitPct, setSplitPct] = useState<number>(0);
  const [splitAnimate, setSplitAnimate] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const totalClasses = getTotalJavaClasses(SHOWCASE_STAGES);
  const javaSystemCount = getJavaSystemCount(SHOWCASE_STAGES);

  const isOriginalActive = splitPct >= 50;

  const updateSplit = (pct: number, animate: boolean) => {
    setSplitAnimate(animate);
    setSplitPct(clampSplitPct(pct));
  };

  const toggleMode = () => {
    updateSplit(isOriginalActive ? 0 : 100, true);
  };

  const handlePointerDown = (e: {
    currentTarget: HTMLDivElement;
    pointerId: number;
    clientX: number;
  }) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = e.currentTarget.getBoundingClientRect();
    updateSplit(((e.clientX - rect.left) / rect.width) * 100, false);
  };

  const handlePointerMove = (e: {
    currentTarget: HTMLDivElement;
    clientX: number;
  }) => {
    if (!isDraggingRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    updateSplit(((e.clientX - rect.left) / rect.width) * 100, false);
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <section id="modes" className="compare-section">
      <div className="compare-backdrop" aria-hidden="true">
        <div className="compare-grid-bg" />
        <div className="compare-glow-orb compare-glow-left" />
        <div className="compare-glow-orb compare-glow-right" />
      </div>

      <div className="container compare-grid">
        <div className="compare-stage">
          {/* Decorative tech accents behind and around the metallic frame */}
          <GearOutline className="compare-gear compare-gear-top" />
          <GearOutline className="compare-gear compare-gear-bottom" />

          <span className="compare-node compare-node-left" aria-hidden="true" />
          <span className="compare-node compare-node-right" aria-hidden="true" />
          <span className="compare-trace compare-trace-top" aria-hidden="true" />
          <span className="compare-trace compare-trace-bottom" aria-hidden="true" />

          <pre className="compare-binary" aria-hidden="true">
            {'    0\n0101110\n0111101\n 000100\n0101001\n 1'}
          </pre>

          <div
            className={`compare-bezel${isDragging ? ' is-dragging' : ''}`}
          >
            <div
              className="comparison-wrap"
              id="comparison-wrap"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
            >
              <div className="comparison-layer">
                <img
                  src="/assets/portfolio/kent-robot.jpg"
                  alt="Kent John Paroni in robot mode representing AI-assisted development workflow"
                  className="comparison-img"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div
                className="comparison-layer comparison-left"
                id="comparison-left"
                style={{
                  clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
                  transition: splitAnimate
                    ? 'clip-path 420ms var(--ease-out)'
                    : 'none',
                }}
              >
                <img
                  src="/assets/portfolio/kent-human.jpg"
                  alt="Kent John Paroni formal portrait representing core Java engineering foundation"
                  className="comparison-img"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div
                className={`comparison-handle${
                  splitPct <= 2 || splitPct >= 98 ? ' is-edge' : ''
                }`}
                id="comparison-handle"
                role="slider"
                tabIndex={0}
                aria-label="Compare Original and Robot Mode portraits"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(splitPct)}
                style={{
                  left: `clamp(16px, ${splitPct}%, calc(100% - 16px))`,
                  transition: splitAnimate ? 'left 420ms var(--ease-out)' : 'none',
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowLeft') updateSplit(splitPct - 10, true);
                  if (e.key === 'ArrowRight') updateSplit(splitPct + 10, true);
                }}
              >
                <div className="handle-line" />
                <div className="handle-knob" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 256 256" fill="none">
                    <polyline
                      points="176 144 208 176 176 208"
                      stroke="currentColor"
                      strokeWidth="22"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="48"
                      y1="176"
                      x2="208"
                      y2="176"
                      stroke="currentColor"
                      strokeWidth="22"
                      strokeLinecap="round"
                    />
                    <polyline
                      points="80 112 48 80 80 48"
                      stroke="currentColor"
                      strokeWidth="22"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <line
                      x1="208"
                      y1="80"
                      x2="48"
                      y2="80"
                      stroke="currentColor"
                      strokeWidth="22"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Signature floating swap button on left bezel rim */}
          <button
            type="button"
            className="compare-swap-btn"
            onClick={toggleMode}
            aria-label={
              isOriginalActive
                ? 'Switch portrait to Robot Mode'
                : 'Switch portrait to Original'
            }
            title={
              isOriginalActive ? 'Switch to Robot Mode' : 'Switch to Original'
            }
          >
            <span className="compare-swap-core" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 256 256" fill="none">
                <polyline
                  points="176 144 208 176 176 208"
                  stroke="currentColor"
                  strokeWidth="20"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1="48"
                  y1="176"
                  x2="208"
                  y2="176"
                  stroke="currentColor"
                  strokeWidth="20"
                  strokeLinecap="round"
                />
                <polyline
                  points="80 112 48 80 80 48"
                  stroke="currentColor"
                  strokeWidth="20"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <line
                  x1="208"
                  y1="80"
                  x2="48"
                  y2="80"
                  stroke="currentColor"
                  strokeWidth="20"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </button>

          {/* Glowing Java & AI Chip emblems */}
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

          <div
            className="segmented-control compare-segmented"
            role="tablist"
            aria-label="Portrait mode comparison"
          >
            <button
              type="button"
              role="tab"
              className={`seg-btn${splitPct >= 50 ? ' is-active' : ''}`}
              aria-selected={splitPct >= 50}
              onClick={() => updateSplit(100, true)}
            >
              Original
            </button>
            <button
              type="button"
              role="tab"
              className={`seg-btn${splitPct < 50 ? ' is-active' : ''}`}
              aria-selected={splitPct < 50}
              onClick={() => updateSplit(0, true)}
            >
              Robot Mode
            </button>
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
