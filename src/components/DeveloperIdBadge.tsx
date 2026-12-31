import type { RefObject } from 'react';
import type { HeroModeId } from '../data/portfolio';

interface DeveloperIdBadgeProps {
  heroMode: HeroModeId;
  tiltWrapRef: RefObject<HTMLDivElement | null>;
  shadowRef: RefObject<HTMLDivElement | null>;
}

const BARCODE_BARS = [
  { x: 0, w: 2 },
  { x: 4, w: 1 },
  { x: 7, w: 3 },
  { x: 12, w: 1 },
  { x: 15, w: 2 },
  { x: 19, w: 1 },
  { x: 22, w: 2 },
  { x: 26, w: 3 },
  { x: 31, w: 1 },
  { x: 34, w: 1 },
  { x: 37, w: 3 },
  { x: 42, w: 2 },
  { x: 46, w: 1 },
  { x: 49, w: 2 },
  { x: 53, w: 1 },
  { x: 56, w: 3 },
  { x: 61, w: 1 },
  { x: 64, w: 2 },
  { x: 68, w: 1 },
  { x: 71, w: 2 },
  { x: 75, w: 3 },
  { x: 80, w: 1 },
  { x: 83, w: 2 },
];

const QR_CELLS: [number, number][] = [
  [0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [6, 0], [8, 0], [9, 0], [10, 0], [11, 0], [12, 0],
  [0, 1], [4, 1], [6, 1], [8, 1], [12, 1],
  [0, 2], [2, 2], [4, 2], [6, 2], [7, 2], [8, 2], [10, 2], [12, 2],
  [0, 3], [2, 3], [4, 3], [8, 3], [10, 3], [12, 3],
  [0, 4], [1, 4], [2, 4], [3, 4], [4, 4], [6, 4], [8, 4], [9, 4], [10, 4], [11, 4], [12, 4],
  [6, 5], [7, 5], [9, 5], [11, 5],
  [0, 6], [1, 6], [3, 6], [4, 6], [6, 6], [8, 6], [10, 6], [12, 6],
  [1, 7], [3, 7], [5, 7], [7, 7], [9, 7], [11, 7],
  [0, 8], [1, 8], [2, 8], [3, 8], [4, 8], [6, 8], [7, 8], [9, 8], [10, 8], [12, 8],
  [0, 9], [4, 9], [7, 9], [10, 9], [11, 9],
  [0, 10], [2, 10], [4, 10], [6, 10], [8, 10], [10, 10], [12, 10],
  [0, 11], [4, 11], [6, 11], [9, 11], [11, 11],
  [0, 12], [1, 12], [2, 12], [3, 12], [4, 12], [6, 12], [7, 12], [9, 12], [11, 12], [12, 12],
];

export function DeveloperIdBadge({
  heroMode,
  tiltWrapRef,
  shadowRef,
}: DeveloperIdBadgeProps) {
  return (
    <div className="badge-rig">
      {/* Subtle circuit trace SVG backdrop behind the hanging badge */}
      <svg
        className="badge-circuit-bg"
        viewBox="0 0 560 520"
        fill="none"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 240H118L142 264H200" />
          <path d="M62 292H132L152 312H200" />
          <path d="M24 344H96L124 316H172" />
          <path d="M88 386H150L174 362H206" />
          <path d="M360 220H432L456 196H516" />
          <path d="M360 274H446L470 250H540" />
          <path d="M360 328H422L448 354H518" />
          <path d="M352 380H412L436 404H494" />
          <path d="M280 420V472L304 496H342" />
          <path d="M240 420V462L218 484H178" />
        </g>
        <g fill="currentColor">
          <circle cx="40" cy="240" r="3" />
          <circle cx="62" cy="292" r="2.5" />
          <circle cx="24" cy="344" r="3" />
          <circle cx="88" cy="386" r="2.5" />
          <circle cx="516" cy="196" r="3" />
          <circle cx="540" cy="250" r="2.5" />
          <circle cx="518" cy="354" r="3" />
          <circle cx="494" cy="404" r="2.5" />
          <circle cx="342" cy="496" r="2.5" />
          <circle cx="178" cy="484" r="2.5" />
        </g>
      </svg>

      {/* Swinging lanyard + frosted ID badge container */}
      <div className="badge-pendulum">
        <div
          className="portrait-tilt-wrap id-badge-tilt"
          ref={tiltWrapRef}
          id="portrait-tilt-wrap"
        >
          {/* Woven dark navy lanyard straps descending from top edge */}
          <div className="lanyard-assembly" aria-hidden="true">
            <div className="lanyard-strap lanyard-strap-left">
              <span className="lanyard-brand">
                <span className="lanyard-dot" />
                kent.dev
              </span>
            </div>
            <div className="lanyard-strap lanyard-strap-right">
              <span className="lanyard-role-text">
                JAVA DEVELOPER · CMDI BAY
              </span>
            </div>
            <div className="lanyard-loop-collar" />

            {/* Brushed metallic lobster clasp SVG */}
            <svg
              className="lanyard-clasp"
              width="52"
              height="68"
              viewBox="0 0 52 68"
              fill="none"
            >
              <defs>
                <linearGradient id="claspMetal" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#e8eff6" />
                  <stop offset="45%" stopColor="#8fa0b2" />
                  <stop offset="78%" stopColor="#cdd8e3" />
                  <stop offset="100%" stopColor="#566779" />
                </linearGradient>
              </defs>
              {/* Top flat metal bracket */}
              <rect
                x="11"
                y="2"
                width="30"
                height="12"
                rx="3"
                fill="url(#claspMetal)"
                stroke="#3f4e5e"
                strokeWidth="1.2"
              />
              {/* Swivel collar */}
              <rect
                x="21"
                y="14"
                width="10"
                height="10"
                rx="3"
                fill="url(#claspMetal)"
                stroke="#3f4e5e"
                strokeWidth="1.1"
              />
              {/* Main lobster hook body */}
              <path
                d="M22 24 C14 28, 12 41, 16 50 C19 57, 25 60, 29 58 C34 55, 36 47, 34 40 L30 42 C31 46, 30 51, 27 53 C24 54, 21 52, 19.5 47.5 C17.5 41, 19 31, 26 27 Z"
                fill="url(#claspMetal)"
                stroke="#3f4e5e"
                strokeWidth="1.1"
              />
              {/* Gate lever */}
              <path
                d="M28 24 L37 31 L34 39 L28 34 Z"
                fill="url(#claspMetal)"
                stroke="#3f4e5e"
                strokeWidth="1"
              />
              {/* Bottom steel ring connecting into badge sleeve slot */}
              <circle
                cx="26"
                cy="58"
                r="6.5"
                stroke="url(#claspMetal)"
                strokeWidth="3.2"
              />
            </svg>
          </div>

          {/* Frosted translucent acrylic ID holder */}
          <div className="id-sleeve">
            <div className="id-sleeve-holes" aria-hidden="true">
              <span className="id-hole-dot" />
              <span className="id-hole-slot" />
              <span className="id-hole-dot" />
            </div>

            {/* Inner crisp printed developer ID card */}
            <div className="id-card">
              {/* Diagonal blue/navy card backdrop accent */}
              <div className="id-card-accent-bg" aria-hidden="true" />

              {/* Live auto-cycling human <-> robot portrait */}
              <div className="portrait-frame id-photo-frame" data-active-mode={heroMode}>
                <img
                  src="/assets/portfolio/kent-human.jpg"
                  alt="Kent John Paroni portrait in formal attire"
                  className={`portrait-hero-img portrait-layer-human${
                    heroMode === 'human' ? ' is-visible' : ''
                  }`}
                  id={heroMode === 'human' ? 'hero-portrait-img' : undefined}
                  data-mode="human"
                  referrerPolicy="no-referrer"
                />
                <img
                  src="/assets/portfolio/kent-robot.jpg"
                  alt="Kent John Paroni portrait in stylized robot mode"
                  className={`portrait-hero-img portrait-layer-robot${
                    heroMode === 'robot' || heroMode === 'blueprint'
                      ? ' is-visible'
                      : ''
                  }${heroMode === 'blueprint' ? ' is-blueprint' : ''}`}
                  id={heroMode !== 'human' ? 'hero-portrait-img' : undefined}
                  data-mode={heroMode}
                  referrerPolicy="no-referrer"
                />
                <div
                  className={`portrait-scanline${
                    heroMode === 'robot' ? ' is-scanning' : ''
                  }`}
                  aria-hidden="true"
                />
              </div>

              {/* Card Identity Typography */}
              <div className="id-card-body">
                <p className="id-name">KENT JOHN PARONI</p>
                <p className="id-title">Java Developer · BSIS Student</p>

                <div className="id-meta-row">
                  <div className="id-meta-copy">
                    <p>CMDI Bay, Laguna</p>
                    <p>TESDA NC II Passer</p>
                    <p className="id-brand-mark">
                      <span className="id-brand-dot" aria-hidden="true" />
                      <span>kent.dev</span>
                    </p>
                  </div>

                  {/* Crisp geometric QR code */}
                  <svg
                    className="id-qr"
                    width="54"
                    height="54"
                    viewBox="0 0 13 13"
                    aria-hidden="true"
                  >
                    <rect width="13" height="13" fill="#ffffff" />
                    {QR_CELLS.map(([x, y]) => (
                      <rect
                        key={`${x}-${y}`}
                        x={x}
                        y={y}
                        width="0.92"
                        height="0.92"
                        fill="#09111f"
                      />
                    ))}
                  </svg>
                </div>

                {/* Barcode + Student Developer Badge */}
                <div className="id-footer-row">
                  <svg
                    className="id-barcode"
                    viewBox="0 0 85 18"
                    fill="none"
                    aria-hidden="true"
                  >
                    {BARCODE_BARS.map((bar, idx) => (
                      <rect
                        key={idx}
                        x={bar.x}
                        y={0}
                        width={bar.w}
                        height={18}
                        fill="#0f1c2e"
                      />
                    ))}
                  </svg>
                  <span className="id-role-pill">STUDENT DEVELOPER</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="portrait-shadow badge-shadow"
        ref={shadowRef}
        aria-hidden="true"
      />
    </div>
  );
}
