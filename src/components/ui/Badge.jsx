import { cn } from '@utils/cn';

/**
 * Reusable badge/chip primitive supporting pill, dark, spectrum, and circle variants.
 */
export function Badge({ variant = 'pill', className, children, ...props }) {
  return (
    <span className={cn('badge', `badge--${variant}`, className)} {...props}>
      {children}
    </span>
  );
}
