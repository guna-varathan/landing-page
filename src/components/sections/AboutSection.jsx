import { useState } from 'react';
import { Section } from '@components/layout/Section';
import { ABOUT_CONTENT } from '@data/batch1Data';

/**
 * Section 4: 2-Column About Split (HKBK .homeabout).
 */
export function AboutSection() {
  const [expanded, setExpanded] = useState(false);

  return (
    <Section id="about" theme="light" ariaLabel="About Masters’ Union University">
      <div className="about-split">
        <figure className="about-split__media">
          <img
            src={ABOUT_CONTENT.imageUrl}
            alt={ABOUT_CONTENT.imageAlt}
            className="about-split__img"
            loading="lazy"
          />
          <figcaption className="about-split__caption">
            DLF CyberPark, Gurugram • Experiential Venture &amp; Consulting Learning
          </figcaption>
        </figure>

        <div className="about-split__body">
          <h2 className="about-split__heading">
            {ABOUT_CONTENT.title}{' '}
            <span className="about-split__heading-emphasis">{ABOUT_CONTENT.emphasis}</span>
          </h2>
          <span className="about-split__bar" aria-hidden="true" />

          {ABOUT_CONTENT.paragraphs.map((text, index) => (
            <p key={index} className="about-split__text">
              {text}
            </p>
          ))}

          <button
            type="button"
            className="about-split__toggle"
            aria-expanded={expanded}
            aria-controls="faculty-model-breakdown"
            onClick={() => setExpanded((prev) => !prev)}
          >
            {expanded ? 'Hide 40 / 30 / 30 Breakdown' : ABOUT_CONTENT.readMoreLabel}
            <span aria-hidden="true">{expanded ? '▴' : '▸'}</span>
          </button>

          {expanded && (
            <div id="faculty-model-breakdown" className="about-model-grid">
              {ABOUT_CONTENT.expandedPoints.map((point) => (
                <div key={point.label}>
                  <p className="about-model-grid__title">{point.label}</p>
                  <p className="about-model-grid__desc">{point.detail}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
