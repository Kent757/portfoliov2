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
  const stage = SHOWCASE_STAGES[activeStage];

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
          </div>

          <div
            className="showcase-dots"
            role="tablist"
            aria-label="Featured Java projects"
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
        </div>
      </div>
    </section>
  );
}
