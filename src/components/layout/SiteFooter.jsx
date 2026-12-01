import { useState } from 'react';
import { Button } from '@components/ui';
import { BRAND, FOOTER_COLUMNS } from '@data/siteConfig';
import { Container } from './Container';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  mobile: '',
  programme: '',
  consent: false,
};

function validateEnquiry(values) {
  const errors = {};
  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!/^[0-9]{10}$/.test(values.mobile.replace(/[\s-]/g, ''))) {
    errors.mobile = 'Please enter a valid 10-digit mobile number.';
  }
  if (!values.programme) {
    errors.programme = 'Please select a programme track.';
  }
  if (!values.consent) {
    errors.consent = 'Please confirm consent to receive admissions updates.';
  }
  return errors;
}

/**
 * Semantic Site Footer featuring Band 1 (Accessible Admissions Quick Enquiry Form)
 * and the University Sitemap, Gurugram Campus Address, Back-to-Top, and Legal Bar.
 */
export function SiteFooter() {
  const [formValues, setFormValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (event) => {
    const value = event.target.type === 'checkbox' ? event.target.checked : event.target.value;
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateEnquiry(formValues);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      const firstErrorField = Object.keys(validationErrors)[0];
      document.getElementById(`enquiry-${firstErrorField}`)?.focus();
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <footer className="site-footer" id="footer">
      {/* Band 1: Admissions Quick Enquiry Form (HKBK .dark-layout pattern) */}
      <div id="enquiry" className="footer-enquiry">
        <Container width="wide" className="footer-enquiry__grid">
          <div className="footer-enquiry__intro">
            <p className="editorial-heading__eyebrow">Admissions 2026</p>
            <h2 id="footer-enquiry-heading" className="footer-enquiry__title">
              Quick Admissions Enquiry
            </h2>
            <span className="editorial-heading__bar" aria-hidden="true" />
            <p className="footer-enquiry__copy">
              Have questions on UG Round 1 (15th Dec ’26), PGD TBM, MBA Finance, or campus
              visits at DLF CyberPark, Gurugram? Share your details below.
            </p>
          </div>

          <div className="footer-enquiry__card">
            {submitted ? (
              <div className="enquiry-success" role="status" aria-live="polite">
                <h3 className="enquiry-success__title">Enquiry Recorded</h3>
                <p className="enquiry-success__body">
                  Thank you, <strong>{formValues.fullName}</strong>. Your interest in{' '}
                  <strong>{formValues.programme}</strong> has been validated locally for{' '}
                  {formValues.email}.
                </p>
                <Button
                  variant="primary-dark"
                  size="sm"
                  onClick={() => {
                    setFormValues(INITIAL_FORM);
                    setSubmitted(false);
                  }}
                >
                  Submit Another Enquiry
                </Button>
              </div>
            ) : (
              <form
                className="enquiry-form"
                aria-labelledby="footer-enquiry-heading"
                noValidate
                onSubmit={handleSubmit}
              >
                <div className="enquiry-form__row">
                  <div className="enquiry-field">
                    <label className="enquiry-field__label" htmlFor="enquiry-fullName">
                      Full Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                      className="enquiry-field__input"
                      placeholder="e.g., Ananya Sharma"
                      value={formValues.fullName}
                      onChange={handleChange('fullName')}
                    />
                    {errors.fullName && (
                      <p id="error-fullName" className="enquiry-field__error" role="alert">
                        {errors.fullName}
                      </p>
                    )}
                  </div>

                  <div className="enquiry-field">
                    <label className="enquiry-field__label" htmlFor="enquiry-email">
                      Email Address <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className="enquiry-field__input"
                      placeholder="you@example.com"
                      value={formValues.email}
                      onChange={handleChange('email')}
                    />
                    {errors.email && (
                      <p id="error-email" className="enquiry-field__error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="enquiry-form__row">
                  <div className="enquiry-field">
                    <label className="enquiry-field__label" htmlFor="enquiry-mobile">
                      Mobile Number (10 Digits) <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="enquiry-mobile"
                      name="mobile"
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.mobile)}
                      aria-describedby={errors.mobile ? 'error-mobile' : undefined}
                      className="enquiry-field__input"
                      placeholder="9876543210"
                      value={formValues.mobile}
                      onChange={handleChange('mobile')}
                    />
                    {errors.mobile && (
                      <p id="error-mobile" className="enquiry-field__error" role="alert">
                        {errors.mobile}
                      </p>
                    )}
                  </div>

                  <div className="enquiry-field">
                    <label className="enquiry-field__label" htmlFor="enquiry-programme">
                      Programme Track <span aria-hidden="true">*</span>
                    </label>
                    <select
                      id="enquiry-programme"
                      name="programme"
                      required
                      aria-required="true"
                      aria-invalid={Boolean(errors.programme)}
                      aria-describedby={errors.programme ? 'error-programme' : undefined}
                      className="enquiry-field__input"
                      value={formValues.programme}
                      onChange={handleChange('programme')}
                    >
                      <option value="">Select a programme</option>
                      <option value="BBA (Tech & Business Management)">
                        BBA (Tech &amp; Business Management)
                      </option>
                      <option value="B.Tech. (Data Science & AI)">
                        B.Tech. (Data Science &amp; AI)
                      </option>
                      <option value="B.Tech. (Computer Science & AI)">
                        B.Tech. (Computer Science &amp; AI)
                      </option>
                      <option value="PGD in Tech & Business Management">
                        PGD in Tech &amp; Business Management
                      </option>
                      <option value="MBA Finance (CFA Pathway)">
                        MBA Finance (CFA Pathway)
                      </option>
                      <option value="Executive & Family Business">
                        Executive &amp; Family Business
                      </option>
                    </select>
                    {errors.programme && (
                      <p id="error-programme" className="enquiry-field__error" role="alert">
                        {errors.programme}
                      </p>
                    )}
                  </div>
                </div>

                <div className="enquiry-field">
                  <label className="enquiry-checkbox">
                    <input
                      id="enquiry-consent"
                      type="checkbox"
                      checked={formValues.consent}
                      aria-invalid={Boolean(errors.consent)}
                      aria-describedby={errors.consent ? 'error-consent' : undefined}
                      onChange={handleChange('consent')}
                    />
                    <span>
                      I agree to receive programme &amp; admissions updates from {BRAND.name}.
                    </span>
                  </label>
                  {errors.consent && (
                    <p id="error-consent" className="enquiry-field__error" role="alert">
                      {errors.consent}
                    </p>
                  )}
                </div>

                <div>
                  <Button type="submit" variant="primary-dark" shape="cta-pill">
                    Submit Enquiry
                  </Button>
                </div>
              </form>
            )}
          </div>
        </Container>
      </div>

      {/* Main Footer Sitemap & Address */}
      <Container width="wide" className="footer-shell__main">
        <div>
          <p className="footer-shell__col-title">{BRAND.name}</p>
          <p className="card__body">
            Ground Floor, Tower C, DLF Cyber Park, Plot No. 405 B, Sector 20, Udyog Vihar
            Phase III, Gurugram, Haryana 122022.
          </p>
        </div>

        {FOOTER_COLUMNS.map((col, idx) => {
          const navHeadingId = `footer-nav-heading-${idx}`;
          return (
            <nav key={col.title} aria-labelledby={navHeadingId}>
              <h2 id={navHeadingId} className="footer-shell__col-title">
                {col.title}
              </h2>
              <ul>
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      className="footer-shell__link"
                      href={link.href}
                      {...(link.external
                        ? {
                            target: '_blank',
                            rel: 'noopener noreferrer',
                            'aria-label': `${link.label} (opens in a new tab)`,
                          }
                        : {})}
                    >
                      {link.label}
                      {link.external && (
                        <span className="sr-only"> (opens in a new tab)</span>
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          );
        })}
      </Container>

      <div className="footer-shell__bottom">
        <Container width="wide" className="footer-shell__bottom-inner">
          <p>{BRAND.copyright}</p>
          <p>Affiliated with NSDC • EFMD Global &amp; AACSB Member</p>
          <a className="footer-shell__back-top" href="#top">
            Back to Top ↑
          </a>
        </Container>
      </div>
    </footer>
  );
}
