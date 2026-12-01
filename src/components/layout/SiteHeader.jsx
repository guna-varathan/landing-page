import { useEffect, useRef, useState } from 'react';
import { MEDIA } from '@assets/media';
import { BRAND, PRIMARY_NAV, UTILITY_LINKS } from '@data/siteConfig';
import { Button } from '@components/ui';
import { Container } from '@components/layout/Container';
import { NavMenu } from '@components/navigation/NavMenu';
import { MobileDrawer } from '@components/navigation/MobileDrawer';
import { SearchModal } from '@components/navigation/SearchModal';
import { cn } from '@utils/cn';

/**
 * 2-Tier Sticky Site Header overlaid on the Hero (HKBK structural pattern),
 * branded with Masters' Union University's animated logo, spectrum border,
 * keyboard-navigable mega-menus, Search dialog, and mobile drawer.
 */
export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [logoFailed, setLogoFailed] = useState(false);
  const menuButtonRef = useRef(null);
  const desktopSearchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const activeSearchTriggerRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const openSearchFrom = (triggerRef) => {
    activeSearchTriggerRef.current = triggerRef.current;
    setSearchOpen(true);
  };

  return (
    <header className={cn('site-header', isScrolled && 'site-header--scrolled')}>
      {/* Mobile Top Quick Action Strip (<768px, HKBK pattern) */}
      <div className="mobile-action-strip" aria-label="Quick mobile actions">
        <a className="mobile-action-strip__btn" href="#enquiry">
          Enquire
        </a>
        <a className="mobile-action-strip__btn" href={`mailto:${BRAND.email}`}>
          Email Us
        </a>
        <a className="mobile-action-strip__btn" href="#programmes">
          Apply Now
        </a>
      </div>

      {/* Tier 1: Top Utility Bar */}
      <div className="top-header">
        <Container width="fluid" className="top-header__inner">
          <div className="top-header__brand">
            <span>{BRAND.shortName}</span>
            <span className="top-header__campus">{BRAND.campusTag}</span>
          </div>

          <nav className="top-header__nav" aria-label="Utility navigation">
            <ul className="top-header__links">
              {UTILITY_LINKS.map((item) => (
                <li key={item.label} className="top-header__item">
                  <a
                    className="top-header__link"
                    href={item.href}
                    {...(item.external
                      ? {
                          target: '_blank',
                          rel: 'noopener noreferrer',
                          'aria-label': `${item.label} (opens in a new tab)`,
                        }
                      : {})}
                  >
                    {item.label}
                    {item.external && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </a>
                </li>
              ))}
              <li className="top-header__item">
                <button
                  ref={desktopSearchRef}
                  type="button"
                  className="top-header__search-btn"
                  aria-haspopup="dialog"
                  aria-expanded={searchOpen}
                  aria-controls="site-search-dialog"
                  onClick={() => openSearchFrom(desktopSearchRef)}
                >
                  <span aria-hidden="true">⌕</span> Search
                </button>
              </li>
            </ul>
          </nav>
        </Container>
      </div>

      {/* Tier 2: Main Navigation Bar */}
      <div className="main-menu">
        <Container width="fluid" className="main-menu__inner">
          <a className="brand-logo" href="#top" aria-label={`${BRAND.name} home`}>
            {!logoFailed ? (
              <img
                src={MEDIA.logo.animatedGif}
                alt={MEDIA.logo.alt}
                className="brand-logo__media"
                width="200"
                height="52"
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <span className="brand-logo__text">
                <span className="brand-logo__name">masters’ union</span>
                <span className="brand-logo__sub">university</span>
              </span>
            )}
          </a>

          <NavMenu items={PRIMARY_NAV} />

          <div className="main-menu__actions">
            <Button
              href="#enquiry"
              variant="primary-gold"
              size="sm"
              shape="cta-pill"
              className="main-menu__cta"
            >
              APPLY NOW
            </Button>

            <button
              ref={mobileSearchRef}
              type="button"
              className="mobile-search-toggle"
              aria-label="Open site search"
              aria-haspopup="dialog"
              aria-expanded={searchOpen}
              aria-controls="site-search-dialog"
              onClick={() => openSearchFrom(mobileSearchRef)}
            >
              <span aria-hidden="true">⌕</span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              className="menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setDrawerOpen(true)}
            >
              <span aria-hidden="true">☰</span>
            </button>
          </div>
        </Container>
      </div>

      <MobileDrawer
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={PRIMARY_NAV}
        returnFocusRef={menuButtonRef}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        returnFocusRef={activeSearchTriggerRef}
      />
    </header>
  );
}
