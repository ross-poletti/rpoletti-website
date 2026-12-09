import { motion } from "motion/react";
import { rise, snappy } from "../lib/motion.js";

// Spotlight tracking writes straight to CSS custom properties, so following
// the pointer 1:1 never triggers a React render.
function trackPointer(event) {
  if (event.pointerType !== "mouse") return;
  const el = event.currentTarget;
  const rect = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${event.clientX - rect.left}px`);
  el.style.setProperty("--my", `${event.clientY - rect.top}px`);
}

/**
 * Glass card that reveals with its page and lifts on hover. Hover lift is a
 * spring, so sweeping the cursor across a grid never queues or jumps.
 */
export default function Card({ as = "article", className = "", lift = false, children, ...rest }) {
  const Component = motion[as];
  return (
    <Component
      className={`panel card ${className}`.trim()}
      variants={rise}
      whileHover={lift ? { y: -3, transition: snappy } : undefined}
      onPointerMove={trackPointer}
      {...rest}
    >
      {children}
    </Component>
  );
}
