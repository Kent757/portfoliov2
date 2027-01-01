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

            {/* 3D brushed-chrome swivel trigger snap clasp SVG */}
            <svg
              className="lanyard-clasp"
              width="60"
              height="78"
              viewBox="0 0 64 82"
              fill="none"
            >
              <defs>
                <linearGradient id="claspChromeBody" x1="11" y1="0" x2="53" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#495a6d" />
                  <stop offset="22%" stopColor="#dce7f2" />
                  <stop offset="46%" stopColor="#ffffff" />
                  <stop offset="74%" stopColor="#8fa2b6" />
                  <stop offset="100%" stopColor="#354454" />
                </linearGradient>
                <linearGradient id="claspChromeVert" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f3f8fd" />
                  <stop offset="45%" stopColor="#a9bccf" />
                  <stop offset="100%" stopColor="#3b4b5c" />
                </linearGradient>
                <linearGradient id="claspBevel" x1="16" y1="28" x2="48" y2="70" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="38%" stopColor="#b8cae0" />
                  <stop offset="72%" stopColor="#6c8096" />
                  <stop offset="100%" stopColor="#2a3848" />
                </linearGradient>
                <linearGradient id="claspRingGrad" x1="22" y1="62" x2="42" y2="79" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="45%" stopColor="#a6b9cc" />
                  <stop offset="100%" stopColor="#394959" />
                </linearGradient>
              </defs>

              {/* Top metallic buckle clamp gripping converged strap ends */}
              <rect
                x="11"
                y="3"
                width="42"
                height="14"
                rx="4.2"
                fill="url(#claspChromeBody)"
                stroke="#253241"
                strokeWidth="1.2"
              />
              <rect
                x="13.5"
                y="5.2"
                width="37"
                height="3.2"
                rx="1.6"
                fill="rgba(255, 255, 255, 0.56)"
              />
              {/* Bottom tapered bezel of buckle clamp */}
              <path
                d="M15 17H49L43.5 23H20.5L15 17Z"
                fill="url(#claspChromeVert)"
                stroke="#253241"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />

              {/* Cylindrical 3D swivel collar barrel */}
              <rect
                x="24.5"
                y="22"
                width="15"
                height="9.5"
                rx="3"
                fill="url(#claspChromeBody)"
                stroke="#253241"
                strokeWidth="1.1"
              />
              <line
                x1="26"
                y1="26.8"
                x2="38"
                y2="26.8"
                stroke="#2b3a4a"
                strokeWidth="1"
                opacity="0.7"
              />

              {/* Swivel neck + upper hinge shoulder */}
              <path
                d="M24.5 31.5H39.5C41 31.5 41.5 33.5 40.5 36.2L38.5 39H25.5L23.5 36.2C22.5 33.5 23 31.5 24.5 31.5Z"
                fill="url(#claspChromeBody)"
                stroke="#253241"
                strokeWidth="1.1"
              />

              {/* Spring-loaded curved trigger gate flush-seated behind/into hook nose */}
              <path
                d="M36 35.8C40.5 37.8 44.8 41.6 45.4 48.2C45.5 49.4 44.6 50.6 43.2 50.6L40.4 50.2C40.4 45.6 38 41.8 34.4 39.6L36 35.8Z"
                fill="url(#claspChromeBody)"
                stroke="#253241"
                strokeWidth="1.1"
                strokeLinejoin="round"
              />
              {/* Subtle ergonomic thumb push ridge */}
              <path
                d="M42.8 40.4L46.4 41.8C47.1 42.1 47.4 42.9 47.1 43.6C46.8 44.3 46 44.6 45.3 44.3L43.2 43.6"
                fill="url(#claspChromeBody)"
                stroke="#253241"
                strokeWidth="1.05"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Solid continuous 3D lobster hook spine closing smoothly onto gate tip */}
              <path
                d="M28.2 35.8C19.2 39.6 16.5 50.8 20 59.2C22.8 65.8 28.8 68.5 34.5 67.6C40.8 66.6 45.5 60.8 45.5 52.8C45.5 50.2 44.9 48.2 43.5 46.8C42.2 45.6 40.2 46.2 39.8 47.8C39.6 49.2 40.4 51.2 40.2 53.5C39.9 58 36.8 61.8 32.8 62.2C28.8 62.6 25.4 60.2 24.1 56C22.4 50.6 24.6 43 31 39.4L28.2 35.8Z"
                fill="url(#claspBevel)"
                stroke="#253241"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />
              {/* Specular 3D chrome highlight along outer hook spine */}
              <path
                d="M26.2 39.4C20.4 43.6 18.6 51.6 21.6 58.2C23.8 62.9 27.8 65.2 32.2 65"
                stroke="rgba(255, 255, 255, 0.74)"
                strokeWidth="1.45"
                strokeLinecap="round"
              />

              {/* Hinge rivet pin */}
              <circle
                cx="36.2"
                cy="36.8"
                r="2.1"
                fill="#e8f1fa"
                stroke="#253241"
                strokeWidth="1"
              />

              {/* Interlocking 3D steel split ring seated into badge slot */}
              <circle
                cx="32"
                cy="70.5"
                r="7.4"
                stroke="#253241"
                strokeWidth="4.6"
              />
              <circle
                cx="32"
                cy="70.5"
                r="7.4"
                stroke="url(#claspRingGrad)"
                strokeWidth="2.8"
              />
              <path
                d="M25.6 68.4A7.4 7.4 0 0 1 38.4 68.4"
                stroke="rgba(255, 255, 255, 0.8)"
                strokeWidth="1.1"
                strokeLinecap="round"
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
                  className="portrait-hero-img portrait-layer-human is-visible"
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
