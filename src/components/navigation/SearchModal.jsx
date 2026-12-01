import { useEffect, useRef, useState } from 'react';
import { SEARCH_SUGGESTIONS } from '@data/siteConfig';
import { trapFocusOnTab } from '@utils/a11y';

/**
 * Accessible search overlay modal triggered from the utility bar and mobile header.
 */
export function SearchModal({ isOpen, onClose, returnFocusRef }) {
  const [query, setQuery] = useState('');
  const dialogRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    const returnEl = returnFocusRef?.current;
    document.body.style.overflow = 'hidden';
    inputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }
      trapFocusOnTab(event, dialogRef.current);
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      returnEl?.focus();
    };
  }, [isOpen, onClose, returnFocusRef]);

  if (!isOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const results = trimmed
    ? SEARCH_SUGGESTIONS.filter(
        (item) =>
          item.title.toLowerCase().includes(trimmed) ||
          item.category.toLowerCase().includes(trimmed),
      )
    : SEARCH_SUGGESTIONS;

  return (
    <div
      className="search-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        id="site-search-dialog"
        className="search-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Search Masters’ Union programmes and pages"
      >
        <div className="search-dialog__header">
          <h2 className="search-dialog__title">Search Masters’ Union</h2>
          <button
            type="button"
            className="mobile-drawer__close"
            aria-label="Close search dialog"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <label className="sr-only" htmlFor="site-search-input">
          Search programmes, faculty, or admissions
        </label>
        <input
          ref={inputRef}
          id="site-search-input"
          type="search"
          className="search-dialog__input"
          placeholder="Search BBA, B.Tech AI, PGD TBM, Faculty, Yearbook..."
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />

        <ul className="search-dialog__results" aria-label="Matching results">
          {results.length > 0 ? (
            results.map((item) => (
              <li key={item.title}>
                <a
                  className="search-dialog__result-link"
                  href={item.href}
                  {...(item.external
                    ? {
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        'aria-label': `${item.title} (${item.category}, opens in a new tab)`,
                      }
                    : {})}
                  onClick={onClose}
                >
                  <span className="search-dialog__result-cat">{item.category}</span>
                  <span className="search-dialog__result-title">
                    {item.title}
                    {item.external && (
                      <span className="sr-only"> (opens in a new tab)</span>
                    )}
                  </span>
                </a>
              </li>
            ))
          ) : (
            <li className="search-dialog__empty">
              No matching programmes or topics found for &ldquo;{query}&rdquo;.
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
