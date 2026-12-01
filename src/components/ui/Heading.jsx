import { cn } from '@utils/cn';

/**
 * Editorial section/block heading combining bold sans-serif with an optional
 * italic serif emphasis word and HKBK's signature 60px accent bar.
 */
export function Heading({
  as: Tag = 'h2',
  id,
  eyebrow,
  title,
  emphasis,
  subtitle,
  showBar = true,
  className,
}) {
  return (
    <div className={cn('editorial-heading', className)}>
      {eyebrow && <p className="editorial-heading__eyebrow">{eyebrow}</p>}
      <Tag id={id} className="editorial-heading__title">
        {title}
        {emphasis && (
          <>
            {' '}
            <span className="editorial-heading__emphasis">{emphasis}</span>
          </>
        )}
      </Tag>
      {showBar && <span className="editorial-heading__bar" aria-hidden="true" />}
      {subtitle && <p className="editorial-heading__subtitle">{subtitle}</p>}
    </div>
  );
}
