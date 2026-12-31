import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { initHeroCanvas } from './webgl/heroCanvas';
import { initSpecsCanvas } from './webgl/specsCanvas';
import { ShowcaseSection } from './components/ShowcaseSection';
import { ComparisonSection } from './components/ComparisonSection';
import { ContactSection } from './components/ContactSection';
import {
  AI_TOOLS,
  EDUCATION_ITEMS,
  HARDWARE_STACK,
  HERO_MODES,
  type HeroModeId,
  SHOWCASE_STAGES,
  SOFTWARE_STACK,
  getStageIndexFromProgress,
  getTotalJavaClasses,
} from './data/portfolio';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [heroMode, setHeroMode] = useState<HeroModeId>('human');
  const [activeStage, setActiveStage] = useState<number>(0);
  const [captionBlur, setCaptionBlur] = useState<boolean>(false);

  const heroCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const specsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const heroStageRef = useRef<HTMLDivElement | null>(null);
  const tiltWrapRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const showcaseRef = useRef<HTMLElement | null>(null);
  const frameRefs = useRef<(HTMLElement | null)[]>([]);
  const bentoGridRef = useRef<HTMLDivElement | null>(null);
  const stageIdxRef = useRef<number>(0);
  const stageTimerRef = useRef<number | null>(null);

  const currentMode =
    HERO_MODES.find((m) => m.id === heroMode) ?? HERO_MODES[0];
  const totalClasses = getTotalJavaClasses(SHOWCASE_STAGES);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const id = window.setInterval(() => {
      setHeroMode((prev) => (prev === 'human' ? 'robot' : 'human'));
    }, 2800);

    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const cleanupHeroGl = initHeroCanvas(heroCanvasRef.current);
    const cleanupSpecsGl = initSpecsCanvas(specsCanvasRef.current);

    let lenis: InstanceType<typeof Lenis> | null = null;
    let lenisTicker: ((time: number) => void) | null = null;
    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.05,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenis.on('scroll', ScrollTrigger.update);
      lenisTicker = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(lenisTicker);
      gsap.ticker.lagSmoothing(0);
    }

    let targetRotX = 0;
    let targetRotY = 0;
    let curRotX = 0;
    let curRotY = 0;
    let velX = 0;
    let velY = 0;
    let tiltTicker: (() => void) | null = null;

    const heroStage = heroStageRef.current;
    const onHeroMove = (e: PointerEvent) => {
      if (!heroStage) return;
      const rect = heroStage.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      targetRotY = nx * 12;
      targetRotX = -ny * 9;
    };
    const onHeroLeave = () => {
      targetRotX = 0;
      targetRotY = 0;
    };

    if (heroStage && tiltWrapRef.current && !prefersReduced) {
      heroStage.addEventListener('pointermove', onHeroMove);
      heroStage.addEventListener('pointerleave', onHeroLeave);
      tiltTicker = () => {
        const ax = (targetRotX - curRotX) * 0.08;
        const ay = (targetRotY - curRotY) * 0.08;
        velX = (velX + ax) * 0.82;
        velY = (velY + ay) * 0.82;
        curRotX += velX;
        curRotY += velY;
        if (tiltWrapRef.current) {
          tiltWrapRef.current.style.transform = `rotateX(${curRotX.toFixed(2)}deg) rotateY(${curRotY.toFixed(2)}deg)`;
        }
        if (shadowRef.current) {
          shadowRef.current.style.transform = `translateX(${(-curRotY * 1.4).toFixed(1)}px) scale(${1 - Math.abs(curRotX) * 0.01})`;
        }
      };
      gsap.ticker.add(tiltTicker);
    }

    const gsapCtx = gsap.context(() => {
      if (prefersReduced) return;

      const frames = frameRefs.current.filter(
        (el): el is HTMLElement => el !== null
      );
      if (showcaseRef.current && frames.length === SHOWCASE_STAGES.length) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: showcaseRef.current,
            start: 'top top',
            end: '+=280%',
            pin: true,
            scrub: 0.65,
            onUpdate: (self: { progress: number }) => {
              const nextIdx = getStageIndexFromProgress(self.progress);
              if (nextIdx !== stageIdxRef.current) {
                stageIdxRef.current = nextIdx;
                setCaptionBlur(true);
                if (stageTimerRef.current !== null) {
                  window.clearTimeout(stageTimerRef.current);
                }
                stageTimerRef.current = window.setTimeout(() => {
                  stageTimerRef.current = null;
                  setActiveStage(nextIdx);
                  setCaptionBlur(false);
                }, 100);
              }
            },
          },
        });

        const wipeStarts = [0.25, 1.3, 2.35];
        frames.forEach((frame, i) => {
          if (i === 0) return;
          tl.fromTo(
            frame,
            { clipPath: 'inset(0 0 0 100%)' },
            { clipPath: 'inset(0 0 0 0%)', ease: 'none', duration: 0.8 },
            wipeStarts[i - 1]
          );
        });
        tl.set({}, {}, 3.5);
      }

      if (bentoGridRef.current) {
        gsap.from('.reveal-tile', {
          y: 28,
          scale: 0.96,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: bentoGridRef.current,
            start: 'top 82%',
            once: true,
          },
        });
      }
    });

    return () => {
      if (stageTimerRef.current !== null) {
        window.clearTimeout(stageTimerRef.current);
        stageTimerRef.current = null;
      }
      cleanupHeroGl();
      cleanupSpecsGl();
      gsapCtx.revert();
      if (tiltTicker) gsap.ticker.remove(tiltTicker);
      if (lenisTicker) gsap.ticker.remove(lenisTicker);
      lenis?.destroy();
      heroStage?.removeEventListener('pointermove', onHeroMove);
      heroStage?.removeEventListener('pointerleave', onHeroLeave);
    };
  }, []);

  const selectStage = (idx: number) => {
    stageIdxRef.current = idx;
    setCaptionBlur(true);
    if (stageTimerRef.current !== null) {
      window.clearTimeout(stageTimerRef.current);
    }
    stageTimerRef.current = window.setTimeout(() => {
      stageTimerRef.current = null;
      setActiveStage(idx);
      setCaptionBlur(false);
    }, 110);
    frameRefs.current.forEach((frame, i) => {
      if (!frame) return;
      frame.style.clipPath =
        i <= idx ? 'inset(0 0 0 0%)' : 'inset(0 0 0 100%)';
    });
  };

  return (
    <>
      <div className="grain-overlay" aria-hidden="true" />

      <header className="site-header" id="site-header">
        <div className="container header-inner">
          <a href="#hero" className="brand-lockup" aria-label="kent.dev Home">
            <span className="brand-accent">kent</span>.dev
          </a>

          <nav className="header-nav" aria-label="Primary navigation">
            <a href="#showcase" className="nav-link">
              Projects
            </a>
            <a href="#modes" className="nav-link">
              About
            </a>
            <a href="#craft" className="nav-link">
              Stack
            </a>
            <a href="#contact" className="nav-link">
              Contact
            </a>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn theme-toggle"
              id="theme-toggle"
              aria-label={
                theme === 'dark'
                  ? 'Switch to light theme'
                  : 'Switch to dark theme'
              }
              title="Switch light or dark theme"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              <svg
                id="theme-icon-sun"
                width="19"
                height="19"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <circle
                  cx="128"
                  cy="128"
                  r="56"
                  stroke="currentColor"
                  strokeWidth="18"
                />
                <line x1="128" y1="24" x2="128" y2="44" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="128" y1="212" x2="128" y2="232" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="24" y1="128" x2="44" y2="128" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="212" y1="128" x2="232" y2="128" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="54" y1="54" x2="68" y2="68" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="188" y1="188" x2="202" y2="202" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="54" y1="202" x2="68" y2="188" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
                <line x1="188" y1="68" x2="202" y2="54" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
              </svg>
              <svg
                id="theme-icon-moon"
                width="19"
                height="19"
                viewBox="0 0 256 256"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M210.69 158.18A96.78 96.78 0 0 1 192 160 96.11 96.11 0 0 1 96 64a96.78 96.78 0 0 1 1.82-18.69A96.04 96.04 0 1 0 210.69 158.18Z"
                  stroke="currentColor"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* SECTION 1: Asymmetric 3D Split Hero */}
        <section id="hero" className="hero">
          <canvas
            ref={heroCanvasRef}
            id="hero-gl-canvas"
            data-testid="hero-gl-canvas"
            className="hero-canvas"
            aria-hidden="true"
          />

          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">Open to opportunities</p>
              <h1 className="hero-title">
                Hi, I'm <span className="hero-name-accent">Kent</span> John Paroni.
              </h1>
              <p className="hero-role">Java Developer · BSIS Student</p>
              <p className="hero-sub">
                BSIS student at CMDI Bay, Laguna. TESDA NC II passer. Java is
                my language. Ambition has no year level.
              </p>

              <div className="hero-actions">
                <a href="#showcase" className="btn btn-primary">
                  View my work
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Let's connect
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 256 256"
                    fill="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="64"
                      y1="64"
                      x2="192"
                      y2="192"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                    />
                    <polyline
                      points="88 192 192 192 192 88"
                      stroke="currentColor"
                      strokeWidth="20"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </div>

            <div className="hero-stage" ref={heroStageRef} id="hero-stage">
              <div
                className="portrait-tilt-wrap"
                ref={tiltWrapRef}
                id="portrait-tilt-wrap"
              >
                <div className="portrait-frame" data-active-mode={heroMode}>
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
                  <div className="portrait-scrim" aria-hidden="true" />
                  <p className="portrait-caption">{currentMode.caption}</p>
                </div>
              </div>
              <div
                className="portrait-shadow"
                ref={shadowRef}
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* SECTION 2: Pinned 4-Chapter Java Project Showcase */}
        <ShowcaseSection
          showcaseRef={showcaseRef}
          frameRefs={frameRefs}
          activeStage={activeStage}
          captionBlur={captionBlur}
          onSelectStage={selectStage}
        />

        {/* SECTION 3: Interactive Original vs Robot Mode Comparison Slider */}
        <ComparisonSection />

        {/* SECTION 4: Asymmetric 3-Tile Editorial Bento + Stack, Education & AI Tools */}
        <section id="craft" className="bento-section">
          <div className="container">
            <div className="section-header-stack">
              <p className="section-kicker">My foundation</p>
              <h2 className="section-title">Software and systems.</h2>
            </div>

            <div className="bento-grid" ref={bentoGridRef}>
              <article className="bento-tile bento-tall reveal-tile">
                <img
                  src="/assets/portfolio/hardware-workstation.jpg"
                  alt="Developer keyboard, network cables, and PC servicing tools on dark slate surface"
                  className="bento-img"
                  referrerPolicy="no-referrer"
                />
                <div className="bento-footer">
                  <h3 className="bento-title">Computer Systems Servicing</h3>
                  <p className="bento-sub">
                    PC assembly, OS installation, LAN setup, servers, and
                    preventive maintenance
                  </p>
                </div>
              </article>

              <article className="bento-tile bento-top reveal-tile">
                <img
                  src="/assets/portfolio/cmdi-campus.jpg"
                  alt="CARD-MRI Development Institute campus in Bay, Laguna"
                  className="bento-img"
                  referrerPolicy="no-referrer"
                />
                <div className="bento-footer">
                  <h3 className="bento-title">CMDI Bay, Laguna</h3>
                  <p className="bento-sub">
                    BS in Information Systems · 2025–Present
                  </p>
                </div>
              </article>

              <article className="bento-tile bento-bottom reveal-tile">
                <canvas
                  ref={specsCanvasRef}
                  id="specs-gl-canvas"
                  data-testid="specs-gl-canvas"
                  className="specs-canvas"
                  aria-hidden="true"
                />
                <div className="bento-footer bento-footer-specs">
                  <div>
                    <h3 className="bento-title">{totalClasses} Classes</h3>
                    <p className="bento-sub">MVC · DAO · JDBC architecture</p>
                  </div>
                  <span className="spec-meta">TESDA NC II</span>
                </div>
              </article>
            </div>

            <div className="details-grid">
              <div>
                <h3 className="details-block-title">Software Stack</h3>
                <p className="inline-stack">{SOFTWARE_STACK.join(' · ')}</p>
              </div>
              <div>
                <h3 className="details-block-title">Hardware &amp; Network</h3>
                <p className="inline-stack">{HARDWARE_STACK.join(' · ')}</p>
              </div>
            </div>

            <div className="edu-list" aria-label="Education and credentials">
              {EDUCATION_ITEMS.map((edu) => (
                <article key={edu.institution} className="edu-item">
                  <span className="edu-period">{edu.period}</span>
                  <h3 className="edu-name">{edu.institution}</h3>
                  <p className="edu-program">{edu.program}</p>
                  <p className="edu-meta">
                    {edu.location} — {edu.detail}
                  </p>
                </article>
              ))}
            </div>

            <div className="ai-tools-block">
              <p className="section-kicker">My workflow</p>
              <h3 className="bento-title">AI Tools I Use</h3>
              <div className="ai-tools-grid">
                {AI_TOOLS.map((tool) => (
                  <article key={tool.name} className="ai-tool-item">
                    <div className="ai-tool-head">
                      <span className="ai-tool-logo-wrap">
                        <img
                          src={tool.logo}
                          alt={`${tool.name} logo`}
                          className="ai-tool-logo"
                          referrerPolicy="no-referrer"
                        />
                      </span>
                      <h4 className="ai-tool-name">{tool.name}</h4>
                    </div>
                    <p className="ai-tool-role">{tool.role}</p>
                    <p className="ai-tool-focus">{tool.focus}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: Split Contact Section (No Bag / Checkout Drawer) */}
        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <span className="footer-brand">
            <span className="brand-accent">kent</span>.dev
          </span>
          <span>Built with Java, caffeine, and AI prompts.</span>
          <span>© 2026 Kent John Paroni</span>
        </div>
      </footer>
    </>
  );
}
