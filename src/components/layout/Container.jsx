import { cn } from '@utils/cn';

/**
 * Responsive max-width layout container.
 */
export function Container({ width = 'default', className, children }) {
  return (
    <div
      className={cn(
        'container',
        width === 'wide' && 'container--wide',
        width === 'fluid' && 'container--fluid',
        className,
      )}
    >
      {children}
    </div>
  );
}
