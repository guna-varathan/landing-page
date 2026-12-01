import { cn } from '@utils/cn';

/**
 * Renders content accessible only to screen readers.
 */
export function VisuallyHidden({ as: Component = 'span', className, children, ...props }) {
  return (
    <Component className={cn('sr-only', className)} {...props}>
      {children}
    </Component>
  );
}
