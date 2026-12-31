import { type FormEvent, useState } from 'react';
import {
  type ContactFormErrors,
  type ContactFormValues,
  SOCIAL_LINKS,
  validateContactForm,
} from '../data/portfolio';

const INITIAL_VALUES: ContactFormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

interface SavedMessage extends ContactFormValues {
  sentAt: string;
}

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState<SavedMessage | null>(null);

  const handleChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const entry: SavedMessage = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      sentAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setErrors({});
    setSubmitted(entry);
    setValues(INITIAL_VALUES);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container contact-grid">
        <div className="contact-card">
          <div>
            <p className="section-kicker">Get in touch</p>
            <h2 className="section-title">Let's Connect</h2>
            <p className="section-sub">
              Open to collaborations, project ideas, internships, or meeting
              fellow developers.
            </p>
          </div>

          <div className="contact-photo-wrap">
            <img
              src="/assets/portfolio/tesda-assessment.jpg"
              alt="TESDA National Certificate II assessment venue in San Pablo City"
              className="contact-photo"
              referrerPolicy="no-referrer"
            />
            <div className="contact-photo-scrim">
              <span className="contact-photo-title">TESDA NC II Certified</span>
              <span className="contact-photo-sub">
                Computer Systems Servicing · San Pablo City & Bay, Laguna
              </span>
            </div>
          </div>

          <div className="social-list" aria-label="Social links">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="social-row"
              >
                <span className="social-platform">{social.platform}</span>
                <span className="social-handle">{social.handle}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="contact-panel">
          {submitted ? (
            <div className="contact-success" role="status" aria-live="polite">
              <h3 className="contact-success-title">
                Message received, {submitted.name}.
              </h3>
              <p className="contact-success-text">
                Subject: <strong>{submitted.subject}</strong>. This form saves
                your inquiry on this device preview; reach out directly via
                TikTok, Instagram, or Facebook for the fastest reply.
              </p>
              <p className="sent-note">
                Recorded at {submitted.sentAt} · {submitted.email}
              </p>
              <div>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setSubmitted(null)}
                >
                  Send another message
                </button>
              </div>
            </div>
          ) : (
            <form
              className="contact-form"
              onSubmit={handleSubmit}
              noValidate
              aria-label="Contact form"
            >
              <div className="form-row-2">
                <div className="field-group">
                  <label htmlFor="contact-name" className="field-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="field-input"
                    placeholder="Your name"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && (
                    <span className="field-error" role="alert">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="field-group">
                  <label htmlFor="contact-email" className="field-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    className="field-input"
                    placeholder="you@email.com"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <span className="field-error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="contact-subject" className="field-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  className="field-input"
                  placeholder="What's up?"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                />
                {errors.subject && (
                  <span className="field-error" role="alert">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="field-group">
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  className="field-textarea"
                  placeholder="Tell me what you have in mind..."
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && (
                  <span className="field-error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-full"
                id="send-message-btn"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
