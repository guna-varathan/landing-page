/**
 * WCAG 2.2 AA Skip Navigation Link allowing keyboard users to bypass the sticky header.
 */
export function SkipLink({ targetId = 'main-content', label = 'Skip to main content' }) {
  return (
    <a className="skip-link" href={`#${targetId}`}>
      {label}
    </a>
  );
}
