import { cn } from '@utils/cn';

/**
 * Reusable Card primitive supporting standard, elevated, counter, dark,
 * and HKBK color-inverting utility variants.
 */
export function Card({
  as: Tag = 'article',
  variant = 'default',
  eyebrow,
  title,
  headingAs: HeadingTag = 'h3',
  footer,
  className,
  children,
  ...props
}) {
  return (
    <Tag
      className={cn('card', variant !== 'default' && `card--${variant}`, className)}
      {...props}
    >
      {eyebrow && <p className="card__eyebrow">{eyebrow}</p>}
      {title && <HeadingTag className="card__title">{title}</HeadingTag>}
      <div className="card__body">{children}</div>
      {footer && <div className="card__footer">{footer}</div>}
    </Tag>
  );
}
