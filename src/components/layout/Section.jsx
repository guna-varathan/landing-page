import { useId } from 'react';
import { cn } from '@utils/cn';
import { Heading } from '@components/ui';
import { Container } from './Container';

/**
 * Semantic <section> wrapper enforcing consistent spacing, theme backgrounds,
 * container widths, and aria-labelledby landmark bindings.
 */
export function Section({
  id,
  theme = 'light',
  spacing = 'default',
  containerWidth = 'default',
  eyebrow,
  title,
  emphasis,
  subtitle,
  alignHeader = 'left',
  headingLevel = 'h2',
  ariaLabel,
  className,
  children,
}) {
  const autoHeadingId = useId();
  const headingId = title ? `${id || autoHeadingId}-heading` : undefined;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      aria-label={!headingId ? ariaLabel : undefined}
      className={cn(
        'section',
        `section--${theme}`,
        spacing !== 'default' && `section--${spacing}`,
        className,
      )}
    >
      <Container width={containerWidth}>
        {title && (
          <div
            className={cn(
              'section__header',
              alignHeader === 'center' && 'section__header--center',
            )}
          >
            <Heading
              as={headingLevel}
              id={headingId}
              eyebrow={eyebrow}
              title={title}
              emphasis={emphasis}
              subtitle={subtitle}
            />
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
