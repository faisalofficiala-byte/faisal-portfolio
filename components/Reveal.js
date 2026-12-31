"use client";

import { motion, useReducedMotion } from "framer-motion";

// Scroll-reveal wrapper: fades and rises into view once.
// With reduced motion it renders content plainly, with no movement.
export default function Reveal({ children, className = "", delay = 0, y = 36 }) {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div data-reveal className={className}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
