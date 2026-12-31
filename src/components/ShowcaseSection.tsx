import type { MutableRefObject } from 'react';
import { SHOWCASE_STAGES } from '../data/portfolio';

interface ShowcaseSectionProps {
  showcaseRef: MutableRefObject<HTMLElement | null>;
  frameRefs: MutableRefObject<(HTMLElement | null)[]>;
  activeStage: number;
  captionBlur: boolean;
  onSelectStage: (index: number) => void;
}

export function ShowcaseSection({
  showcaseRef,
  frameRefs,
  activeStage,
  captionBlur,
  onSelectStage,
}: ShowcaseSectionProps) {
  const stage = SHOWCASE_STAGES[activeStage] ?? SHOWCASE_STAGES[0];

  return (
    <section id="showcase" ref={showcaseRef} className="showcase-pin">
      <div className="showcase-viewport" id="showcase-viewport">
        <div className="showcase-frames" id="showcase-frames">
          {SHOWCASE_STAGES.map((item, i) => (
            <figure
              key={item.id}
              ref={(el: HTMLElement | null) => {
                frameRefs.current[i] = el;
              }}
              className={`showcase-frame${i === 0 ? ' is-active' : ''}`}
              data-index={i}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="showcase-img"
                referrerPolicy="no-referrer"
              />
            </figure>
          ))}
        </div>

        <div className="showcase-hud">
          <div
            className={`showcase-caption${captionBlur ? ' is-blurring' : ''}`}
            id="showcase-caption"
          >
            <p className="caption-meta">{stage.meta}</p>
            <h2 className="caption-title" id="caption-title">
              {stage.title}
            </h2>
            <p className="caption-sub" id="caption-sub">
              {stage.sub}
            </p>
            <p className="caption-stack">{stage.stack.join(' · ')}</p>
            {stage.liveUrl && (
              <div className="caption-actions">
                <a
                  href={stage.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary caption-link-btn"
                  aria-label={`Visit ${stage.title} live website`}
                >
                  <span>Visit live site</span>
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 256 256"
                    fill="none"
                    aria-hidden="true"
                  >
                    <line
                      x1="64"
                      y1="192"
                      x2="192"
                      y2="64"
                      stroke="currentColor"
                      strokeWidth="22"
                      strokeLinecap="round"
                    />
                    <polyline
                      points="88 64 192 64 192 168"
                      stroke="currentColor"
                      strokeWidth="22"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            )}
          </div>

          {SHOWCASE_STAGES.length > 1 && (
            <div
              className="showcase-dots"
              role="tablist"
              aria-label="Featured projects"
            >
              {SHOWCASE_STAGES.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeStage === i}
                  className={`stage-dot${activeStage === i ? ' is-active' : ''}`}
                  aria-label={`View ${item.title}`}
                  onClick={() => onSelectStage(i)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
