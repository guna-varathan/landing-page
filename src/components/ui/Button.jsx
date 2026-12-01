import { cn } from '@utils/cn';

/**
 * Accessible Button primitive rendering either a <button> or <a> based on `href`.
 * Supports variants mapped to the HKBK × Masters' Union design system.
 */
export function Button({
  variant = 'primary-gold',
  size = 'md',
  shape = 'square',
  href,
  external = false,
  type = 'button',
  className,
  children,
  ...props
}) {
  const classes = cn(
    'btn',
    `btn--${variant}`,
    size !== 'md' && `btn--${size}`,
    shape === 'pill' && 'btn--pill',
    shape === 'cta-pill' && 'btn--cta-pill',
    className,
  );

  if (href) {
    const computedAriaLabel =
      props['aria-label'] ??
      (external && typeof children === 'string'
        ? `${children} (opens in a new tab)`
        : undefined);

    return (
      <a
        className={classes}
        href={href}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...props}
        aria-label={computedAriaLabel}
      >
        {children}
        {external && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
