import { useEffect, useRef, useState } from 'react';
import { Section } from '@components/layout/Section';
import { Badge, Button } from '@components/ui';
import { PROGRAMME_DIRECTORY } from '@data/batch1Data';
import { trapFocusOnTab } from '@utils/a11y';

/**
 * Section 5: Dark Full-Bleed Programme Directory (HKBK .bg-black.home-coursesection).
 * Clicking any dotted-underline programme opens an accessible Quick-View Modal.
 */
export function ProgrammeDirectorySection() {
  const [selectedProgramme, setSelectedProgramme] = useState(null);
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const lastTriggerRef = useRef(null);

  useEffect(() => {
    if (!selectedProgramme) return undefined;

    const previousOverflow = document.body.style.overflow;
    const returnEl = lastTriggerRef.current;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setSelectedProgramme(null);
        return;
      }
      trapFocusOnTab(event, modalRef.current);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      returnEl?.focus();
    };
  }, [selectedProgramme]);

  return (
    <Section id="programmes" theme="dark" ariaLabel="Masters’ Union programme directory">
      <div className="directory-split">
        {/* Left Column: Gold Heading + 6 Circular-Arrow Quick Links */}
        <div>
          <h2 className="directory-intro__title">{PROGRAMME_DIRECTORY.heading}</h2>
          <p className="directory-intro__copy">{PROGRAMME_DIRECTORY.intro}</p>

          <p className="directory-intro__browse-label">{PROGRAMME_DIRECTORY.browseHeading}</p>
          <ul className="directory-browse-list">
            {PROGRAMME_DIRECTORY.browseLinks.map((item) => (
              <li key={item.label}>
                <a className="directory-browse-link" href={item.href}>
                  <span className="directory-browse-link__icon" aria-hidden="true">
                    →
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Column: 3 Stacked Category Badges & Pipe-Separated Dotted Links */}
        <div className="directory-categories">
          {PROGRAMME_DIRECTORY.categories.map((category) => (
            <div key={category.id} id={`directory-${category.id}`}>
              <h3 className="directory-category__badge">{category.badge}</h3>

              <div className="directory-subgroups">
                {category.subgroups.map((subgroup) => (
                  <div key={subgroup.title}>
                    <h4 className="directory-subgroup__title">{subgroup.title}</h4>
                    <ul className="directory-links">
                      {subgroup.items.map((prog, index) => (
                        <li key={prog.name} className="directory-links__item">
                          <button
                            type="button"
                            className="directory-links__btn"
                            aria-haspopup="dialog"
                            onClick={(event) => {
                              lastTriggerRef.current = event.currentTarget;
                              setSelectedProgramme({ ...prog, category: category.badge });
                            }}
                          >
                            {prog.name}
                          </button>
                          {index < subgroup.items.length - 1 && (
                            <span className="directory-links__sep" aria-hidden="true">
                              |
                            </span>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Programme Quick-View Modal */}
      {selectedProgramme && (
        <div
          className="search-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) setSelectedProgramme(null);
          }}
        >
          <div
            ref={modalRef}
            className="programme-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="programme-modal-title"
          >
            <div className="search-dialog__header">
              <Badge variant="spectrum">{selectedProgramme.category}</Badge>
              <button
                ref={closeButtonRef}
                type="button"
                className="mobile-drawer__close"
                aria-label="Close programme details"
                onClick={() => setSelectedProgramme(null)}
              >
                ✕
              </button>
            </div>

            <h3 id="programme-modal-title" className="card__title">
              {selectedProgramme.name}
            </h3>

            <div className="programme-modal__meta">
              <Badge variant="dark">{selectedProgramme.format}</Badge>
              <Badge variant="dark">{selectedProgramme.duration}</Badge>
              <Badge variant="pill">{selectedProgramme.status}</Badge>
            </div>

            <p className="programme-modal__summary">{selectedProgramme.summary}</p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              <Button
                href="#enquiry"
                variant="primary-gold"
                shape="cta-pill"
                onClick={() => setSelectedProgramme(null)}
              >
                Apply / Enquire
              </Button>
              <Button
                variant="outline-light"
                onClick={() => setSelectedProgramme(null)}
              >
                Close
              </Button>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
