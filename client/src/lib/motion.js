// Shared motion vocabulary. Every value here is deliberate:
// - Springs, not durations, so anything in flight can be interrupted and
//   re-targeted from its current on-screen value.
// - bounce: 0 (critically damped) everywhere. Nothing on this site is thrown
//   or flicked, so nothing earns overshoot.

/** Default UI spring — Apple's "reposition" spring (damping 1.0, response ~0.4). */
export const spring = { type: "spring", bounce: 0, duration: 0.4 };

/** Quicker spring for small, frequent things: nav pills, hover lift, menus. */
export const snappy = { type: "spring", bounce: 0, duration: 0.3 };

/** Parent variant: children reveal one after another. */
export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.02 } }
};

/** Child variant: rise a few px and fade in. Small distance = calm, not showy. */
export const rise = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: spring }
};
