import { AnimatePresence, motion } from "motion/react";
import { snappy } from "../lib/motion.js";

/** Completion / error feedback that settles in under the submit button. */
export default function FormStatus({ status, successText, errorText }) {
  const message = status === "success" ? successText : status === "error" ? errorText : null;
  return (
    <div aria-live="polite">
      <AnimatePresence mode="wait" initial={false}>
        {message ? (
          <motion.div
            key={status}
            className={`status-card ${status}`}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={snappy}
          >
            {message}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
