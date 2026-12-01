import { useEffect, useRef, useState } from 'react';
import { Button } from '@components/ui';
import { Container } from '@components/layout/Container';
import { HERO_FLOATING_BOX, HERO_QUICK_NAV, HERO_SLIDES } from '@data/siteConfig';
import { cn } from '@utils/cn';

/**
 * Hero Carousel, Floating Admissions & Partner Marquee Widget, and 5-Column Quick-Nav Bar.
 * Closely follows HKBK's .home1 / .home-banner-links-fixed / .homebannermenu structure
 * adapted to Masters' Union branding and verified content.
 */
export function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const tabRefs = useRef([]);

  const slideCount = HERO_SLIDES.length;
  const currentSlide = HERO_SLIDES[activeIndex];

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (isPaused || prefersReduced) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + slideCount) % slideCount);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % slideCount);
  };

  const handleTabKeyDown = (event, idx) => {
    let nextIdx = null;
    if (event.key === 'ArrowRight') {
      nextIdx = (idx + 1) % slideCount;
    } else if (event.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + slideCount) % slideCount;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = slideCount - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      className="hero-section"
      aria-roledescription="carousel"
      aria-label="Masters’ Union University highlights"
    >
      <div className="hero-carousel">
        {/* Background Slide Photography & Scrim */}
        <div className="hero-slide__bg">
          <picture>
            <source media="(max-width: 767px)" srcSet={currentSlide.mobileImage} />
            <img
              src={currentSlide.desktopImage}
              alt={currentSlide.imageAlt}
              className="hero-slide__img"
            />
          </picture>
          <div className="hero-slide__scrim" aria-hidden="true" />
        </div>

        {/* Left Translucent Editorial Hero Card */}
        <Container width="wide" className="hero-carousel__inner">
          <div
            id="hero-slide-panel"
            role="tabpanel"
            aria-labelledby={`hero-tab-${currentSlide.id}`}
            className="hero-content-card"
            aria-live="polite"
          >
            <h1 className="hero-content-card__title">
              {currentSlide.headingPrefix}{' '}
              <span className="hero-content-card__emphasis">
                {currentSlide.headingEmphasis}
              </span>
            </h1>

            <span className="hero-content-card__bar" aria-hidden="true" />

            <p className="hero-content-card__subtitle">{currentSlide.subtitle}</p>

            {currentSlide.highlights && (
              <p className="hero-content-card__highlights">{currentSlide.highlights}</p>
            )}

            {currentSlide.trackLinks && (
              <ul className="hero-track-links" aria-label="Featured admission programmes">
                {currentSlide.trackLinks.map((track, idx) => (
                  <li key={track.label} className="hero-track-links__item">
                    <a className="hero-track-links__link" href={track.href}>
                      {track.label}
                    </a>
                    {idx < currentSlide.trackLinks.length - 1 && (
                      <span className="hero-track-links__sep" aria-hidden="true">
                        |
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}

            <div className="hero-content-card__actions">
              <Button
                href={currentSlide.ctaHref}
                variant="primary-white"
                external={currentSlide.ctaExternal}
              >
                {currentSlide.ctaLabel}
              </Button>
              <Button href={currentSlide.secondaryHref} variant="outline-light">
                {currentSlide.secondaryLabel}
              </Button>
            </div>
          </div>
        </Container>

        {/* Right Floating Admissions & Industry Partner Marquee Box */}
        <aside className="hero-floating-box" aria-label="Admissions quick links and partners">
          <div className="hero-floating-box__header">
            <span aria-hidden="true">▾ </span>
            {HERO_FLOATING_BOX.admissionsTitle}
          </div>

          <ul className="hero-floating-box__list">
            {HERO_FLOATING_BOX.admissionsLinks.map((item) => (
              <li key={item.label}>
                <a className="hero-floating-box__link" href={item.href}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hero-floating-box__subheader">
            {HERO_FLOATING_BOX.associationTitle}
          </div>

          <div className="hero-marquee" aria-label="Industry and hiring partners">
            <div className="hero-marquee__track">
              {[...HERO_FLOATING_BOX.marqueePartners, ...HERO_FLOATING_BOX.marqueePartners].map(
                (partner, index) => (
                  <div
                    key={`${partner}-${index}`}
                    className="hero-marquee__item"
                    aria-hidden={index >= HERO_FLOATING_BOX.marqueePartners.length}
                  >
                    {partner}
                  </div>
                ),
              )}
            </div>
          </div>
        </aside>

        {/* Accessible Carousel Controls */}
        <div className="hero-controls">
          <button
            type="button"
            className="hero-controls__btn"
            aria-label="Previous slide"
            onClick={goPrev}
          >
            ‹
          </button>

          <div className="hero-dots" role="tablist" aria-label="Choose a hero slide">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                id={`hero-tab-${slide.id}`}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-controls="hero-slide-panel"
                tabIndex={idx === activeIndex ? 0 : -1}
                aria-label={`Slide ${idx + 1}: ${slide.headingPrefix} ${slide.headingEmphasis}`}
                className={cn('hero-dot', idx === activeIndex && 'hero-dot--active')}
                onKeyDown={(event) => handleTabKeyDown(event, idx)}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>

          <button
            type="button"
            className="hero-controls__btn"
            aria-label="Next slide"
            onClick={goNext}
          >
            ›
          </button>

          <button
            type="button"
            className="hero-controls__btn"
            aria-pressed={isPaused}
            aria-label={isPaused ? 'Resume slide rotation' : 'Pause slide rotation'}
            onClick={() => setIsPaused((prev) => !prev)}
          >
            {isPaused ? 'Play' : 'Pause'}
          </button>
        </div>
      </div>

      {/* 5-Column Flush Quick-Navigation Bar */}
      <nav className="hero-quick-nav" aria-label="Programme categories quick navigation">
        <ul className="hero-quick-nav__list">
          {HERO_QUICK_NAV.map((item) => (
            <li key={item.label} className="hero-quick-nav__item">
              <a
                href={item.href}
                className={cn(
                  'hero-quick-nav__link',
                  item.isCta && 'hero-quick-nav__link--cta',
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
