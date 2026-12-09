// Shared motion vocabulary.
// - Springs for anything a person drives (nav pill, menu), so it can be
//   interrupted and re-targeted from its current on-screen value.
// - No orchestrated entrance sequences: the drawn rack is the one visual moment.
//   Everything else just appears: no staggered fade-ups on every section.

/** Default UI spring: critically damped (no overshoot). */
export const spring = { type: "spring", bounce: 0, duration: 0.4 };

/** Quicker spring for small, frequent things: nav pills, menus. */
export const snappy = { type: "spring", bounce: 0, duration: 0.3 };

/** Page container: content fades in as one piece. */
export const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.25, ease: "easeOut" } }
};

/** Kept for components that opt into the page variant tree. */
export const rise = {
  hidden: {},
  show: {}
};
