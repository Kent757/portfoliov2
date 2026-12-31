import { useRef, useState } from 'react';
import {
  SHOWCASE_STAGES,
  clampSplitPct,
  getTotalJavaClasses,
} from '../data/portfolio';

export function ComparisonSection() {
  const [splitPct, setSplitPct] = useState<number>(50);
  const [splitAnimate, setSplitAnimate] = useState<boolean>(false);
  const isDraggingRef = useRef<boolean>(false);
  const totalClasses = getTotalJavaClasses(SHOWCASE_STAGES);

  const updateSplit = (pct: number, animate: boolean) => {
    setSplitAnimate(animate);
    setSplitPct(clampSplitPct(pct));
  };

  const handlePointerDown = (e: {
    currentTarget: HTMLDivElement;
    pointerId: number;
    clientX: number;
  }) => {
    isDraggingRef.current = true;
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
  };

  return (
    <section id="modes" className="compare-section">
      <div className="container compare-grid">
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
                ? 'clip-path 380ms var(--ease-out)'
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
              left: `clamp(22px, ${splitPct}%, calc(100% - 22px))`,
              transition: splitAnimate ? 'left 380ms var(--ease-out)' : 'none',
            }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') updateSplit(splitPct - 8, true);
              if (e.key === 'ArrowRight') updateSplit(splitPct + 8, true);
            }}
          >
            <div className="handle-line" />
            <div className="handle-knob" aria-hidden="true">
              <svg width="19" height="19" viewBox="0 0 256 256" fill="none">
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
            </div>
          </div>
        </div>

        <div className="compare-copy">
          <p className="section-kicker">Who I am</p>
          <h2 className="section-title">Java logic meets AI tools.</h2>
          <p className="section-sub">
            Kumusta! I'm Kent John Paroni — a BSIS student at CMDI Bay, Laguna
            and TESDA NC II passer. Java is my weapon of choice for software,
            paired with AI tools as force multipliers, not shortcuts.
          </p>

          <div
            className="segmented-control"
            role="tablist"
            aria-label="Portrait mode comparison"
          >
            <button
              type="button"
              role="tab"
              className={`seg-btn${splitPct >= 98 ? ' is-active' : ''}`}
              aria-selected={splitPct >= 98}
              onClick={() => updateSplit(100, true)}
            >
              Original
            </button>
            <button
              type="button"
              role="tab"
              className={`seg-btn${splitPct <= 2 ? ' is-active' : ''}`}
              aria-selected={splitPct <= 2}
              onClick={() => updateSplit(0, true)}
            >
              Robot Mode
            </button>
          </div>

          <div className="compare-metrics">
            <div className="metric-item">
              <span className="metric-value">{SHOWCASE_STAGES.length}</span>
              <span className="metric-label">Full Java systems</span>
            </div>
            <div className="metric-item">
              <span className="metric-value">{totalClasses}</span>
              <span className="metric-label">Java classes written</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
