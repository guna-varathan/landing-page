import { useEffect, useRef, useState } from 'react';

/**
 * Accessible desktop primary navigation with keyboard-navigable mega-menus.
 * Supports hover, click-pin, Enter/Space/ArrowDown open, Escape close (restoring trigger focus),
 * focus-exit auto-close, and screen-reader external-link indicators.
 */
export function NavMenu({ items }) {
  const [openId, setOpenId] = useState(null);
  const [openedBy, setOpenedBy] = useState(null);
  const navRef = useRef(null);
  const triggerRefs = useRef({});
  const menuRefs = useRef({});

  const closeMenu = () => {
    setOpenId(null);
    setOpenedBy(null);
  };

  useEffect(() => {
    function handleOutsideClick(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        closeMenu();
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape' && openId) {
        const activeTrigger = triggerRefs.current[openId];
        closeMenu();
        activeTrigger?.focus();
      }
    }

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [openId]);

  const handleTriggerKeyDown = (event, itemId) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setOpenId(itemId);
      setOpenedBy('click');
      window.requestAnimationFrame(() => {
        const firstLink = menuRefs.current[itemId]?.querySelector('a[href]');
        firstLink?.focus();
      });
    }
  };

  return (
    <nav ref={navRef} className="primary-nav" aria-label="Primary navigation">
      <ul className="primary-nav__list">
        {items.map((item, index) => {
          const hasGroups = Array.isArray(item.groups) && item.groups.length > 0;
          const isOpen = openId === item.id;
          const menuId = `mega-menu-${item.id}`;
          const alignRight = index >= items.length - 3;

          if (!hasGroups) {
            return (
              <li key={item.id} className="primary-nav__item">
                <a
                  className="primary-nav__link"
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
            );
          }

          return (
            <li
              key={item.id}
              className="primary-nav__item"
              onMouseEnter={() => {
                if (openedBy !== 'click' || openId !== item.id) {
                  setOpenId(item.id);
                  setOpenedBy('hover');
                }
              }}
              onMouseLeave={() => {
                if (openId === item.id && openedBy === 'hover') {
                  closeMenu();
                }
              }}
              onBlur={(event) => {
                if (
                  openId === item.id &&
                  !event.currentTarget.contains(event.relatedTarget)
                ) {
                  closeMenu();
                }
              }}
            >
              <button
                ref={(el) => {
                  triggerRefs.current[item.id] = el;
                }}
                type="button"
                className="primary-nav__trigger"
                aria-expanded={isOpen}
                aria-controls={menuId}
                aria-haspopup="true"
                onKeyDown={(event) => handleTriggerKeyDown(event, item.id)}
                onClick={() => {
                  if (openId === item.id && openedBy === 'hover') {
                    setOpenedBy('click');
                  } else if (openId === item.id) {
                    closeMenu();
                  } else {
                    setOpenId(item.id);
                    setOpenedBy('click');
                  }
                }}
              >
                {item.label}
                <span className="primary-nav__caret" aria-hidden="true">
                  ▾
                </span>
              </button>

              {isOpen && (
                <div
                  id={menuId}
                  ref={(el) => {
                    menuRefs.current[item.id] = el;
                  }}
                  className={`mega-menu${alignRight ? ' mega-menu--right' : ''}`}
                  role="region"
                  aria-label={`${item.label} submenu`}
                >
                  <div className="mega-menu__grid">
                    {item.groups.map((group) => (
                      <div key={group.title}>
                        <p className="mega-menu__group-title">{group.title}</p>
                        <ul>
                          {group.links.map((link) => (
                            <li key={link.label}>
                              <a
                                className="mega-menu__link"
                                href={link.href}
                                {...(link.external
                                  ? {
                                      target: '_blank',
                                      rel: 'noopener noreferrer',
                                      'aria-label': `${link.label} (opens in a new tab)`,
                                    }
                                  : {})}
                                onClick={closeMenu}
                              >
                                <span className="mega-menu__link-title">
                                  {link.label}
                                  {link.external && (
                                    <span className="sr-only"> (opens in a new tab)</span>
                                  )}
                                </span>
                                {link.desc && (
                                  <span className="mega-menu__link-desc">{link.desc}</span>
                                )}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
