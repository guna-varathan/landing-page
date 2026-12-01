import { useEffect, useRef, useState } from 'react';
import { Button } from '@components/ui';
import { BRAND } from '@data/siteConfig';
import { trapFocusOnTab } from '@utils/a11y';

/**
 * Accessible mobile slide-in navigation drawer implementing accordion submenus,
 * focus trapping, Escape close, background scroll lock, and return-focus on close.
 */
export function MobileDrawer({ isOpen, onClose, items, returnFocusRef }) {
  const [expandedGroupId, setExpandedGroupId] = useState('academics');
  const drawerRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const returnFocusEl = returnFocusRef?.current;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      trapFocusOnTab(event, drawerRef.current);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      returnFocusEl?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="drawer-backdrop"
      role="presentation"
      onClick={handleBackdropClick}
    >
      <div
        id="mobile-nav-drawer"
        ref={drawerRef}
        className="mobile-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
      >
        <div className="mobile-drawer__header">
          <span className="brand-logo__name">{BRAND.name}</span>
          <button
            ref={closeButtonRef}
            type="button"
            className="mobile-drawer__close"
            aria-label="Close navigation menu"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <nav aria-label="Mobile primary navigation">
          {items.map((item) => {
            const hasGroups = Array.isArray(item.groups) && item.groups.length > 0;
            const isExpanded = expandedGroupId === item.id;
            const panelId = `mobile-accordion-${item.id}`;

            if (!hasGroups) {
              return (
                <div key={item.id} className="mobile-drawer__group">
                  <a
                    className="mobile-drawer__link"
                    href={item.href}
                    {...(item.external
                      ? {
                          target: '_blank',
                          rel: 'noopener noreferrer',
                          'aria-label': `${item.label} (opens in a new tab)`,
                        }
                      : {})}
                    onClick={onClose}
                  >
                    {item.label}
                    {item.external && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </a>
                </div>
              );
            }

            return (
              <div key={item.id} className="mobile-drawer__group">
                <button
                  type="button"
                  className="mobile-drawer__accordion-trigger"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() =>
                    setExpandedGroupId((prev) => (prev === item.id ? null : item.id))
                  }
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true">{isExpanded ? '−' : '+'}</span>
                </button>

                {isExpanded && (
                  <div id={panelId} className="mobile-drawer__accordion-panel">
                    {item.groups.flatMap((g) => g.links).map((link) => (
                      <a
                        key={link.label}
                        className="mobile-drawer__link"
                        href={link.href}
                        {...(link.external
                          ? {
                              target: '_blank',
                              rel: 'noopener noreferrer',
                              'aria-label': `${link.label} (opens in a new tab)`,
                            }
                          : {})}
                        onClick={onClose}
                      >
                        {link.label}
                        {link.external && (
                          <span className="sr-only"> (opens in a new tab)</span>
                        )}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        <Button href="#enquiry" variant="primary-gold" shape="cta-pill" onClick={onClose}>
          Apply Now
        </Button>
      </div>
    </div>
  );
}
