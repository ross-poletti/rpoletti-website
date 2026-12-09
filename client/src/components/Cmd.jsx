/**
 * A small shell command shown beside a section title, e.g. `$ uptime`.
 * Decorative: the heading already says what the section is, so it's hidden
 * from screen readers.
 */
export default function Cmd({ children, className = "" }) {
  return (
    <span className={`cmd ${className}`.trim()} aria-hidden="true">
      <span className="cmd-ps">$</span> {children}
    </span>
  );
}
