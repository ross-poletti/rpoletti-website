import { motion } from "motion/react";

/** A bordered surface. Purely structural; no hover theatrics. */
export default function Card({ as = "article", className = "", children, ...rest }) {
  const Component = motion[as];
  return (
    <Component className={`surface ${className}`.trim()} {...rest}>
      {children}
    </Component>
  );
}
