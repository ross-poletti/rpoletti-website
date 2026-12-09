import { motion } from "motion/react";
import { stagger } from "../lib/motion.js";

/**
 * Route-level wrapper. Mounts in the "hidden" state and immediately animates
 * to "show"; any descendant using the `rise` variant joins the stagger.
 * There is no exit animation, so navigation responds instantly; the new page
 * simply settles in.
 */
export default function Page({ as = "section", className = "page", children }) {
  const Component = motion[as];
  return (
    <Component className={className} variants={stagger} initial="hidden" animate="show">
      {children}
    </Component>
  );
}
