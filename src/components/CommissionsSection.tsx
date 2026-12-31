import {
  COMMISSION_PILLARS,
  COMMISSION_SERVICES,
  TECH_STACK_CATEGORIES,
} from '../data/portfolio';
import {
  ServiceIcon,
  StackCategoryIcon,
  TechLogo,
} from './CommissionsIcons';

export function CommissionsSection() {
  return (
    <section id="services" className="commissions-section">
      <div className="container">
        <div className="commissions-header">
          <div>
            <p className="hero-kicker hero-status-badge commissions-kicker">
              <span className="status-dot" aria-hidden="true" />
              Now accepting programming commissions
            </p>
            <h2 className="section-title">Custom systems built for real use.</h2>
            <p className="section-sub commissions-sub">
              Custom systems, ready-made projects, capstone, and business
              solutions — 100% solo developer with direct communication.
            </p>
          </div>
          <p className="commissions-scope">
            Full-Stack Web Dev · Database Architecture · Automation &amp; Bots · AI
            Video Editing
          </p>
        </div>

        <div className="commissions-grid">
          <div className="services-panel" aria-label="Services and systems available">
            <div className="panel-heading-row">
              <h3 className="panel-heading">Services &amp; Systems Available</h3>
              <span className="panel-count">{COMMISSION_SERVICES.length} offerings</span>
            </div>

            <div className="services-list">
              {COMMISSION_SERVICES.map((service) => (
                <article
                  key={service.code}
                  className={`service-item service-item--${service.id}`}
                >
                  <span className="service-icon-badge" aria-hidden="true">
                    <ServiceIcon id={service.id} />
                  </span>
                  <div className="service-copy">
                    <div className="service-head-row">
                      <span className="service-code">{service.code}</span>
                      <h4 className="service-title">{service.title}</h4>
                    </div>
                    <p className="service-detail">{service.detail}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside className="stack-panel" aria-label="Tech stack and tools">
            <div className="panel-heading-row">
              <h3 className="panel-heading">Tech Stack &amp; Tools</h3>
              <span className="panel-count">4 layers</span>
            </div>

            <div className="stack-groups">
              {TECH_STACK_CATEGORIES.map((category) => (
                <div key={category.id} className="stack-group">
                  <h4 className="stack-group-title">
                    <span className="stack-group-icon" aria-hidden="true">
                      <StackCategoryIcon id={category.id} />
                    </span>
                    <span>{category.title}</span>
                  </h4>
                  <ul className="stack-chip-list">
                    {category.items.map((item) => (
                      <li key={item} className="stack-chip">
                        <span className="stack-chip-logo" aria-hidden="true">
                          <TechLogo name={item} />
                        </span>
                        <span className="stack-chip-label">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <div className="commissions-cta-bar">
          <div className="commissions-pillars">
            <span className="pillars-solo">100% Solo Developer</span>
            <span className="pillars-list">
              {COMMISSION_PILLARS.join(' · ')}
            </span>
          </div>
          <a href="#contact" className="btn btn-primary commissions-cta-btn">
            <span>Free consultation &amp; live demo</span>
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
      </div>
    </section>
  );
}
