"use client";

import { motion } from "framer-motion";

// Moves content up slightly on scroll. It never hides content,
// and globals.css switches the movement off for reduced motion.
export default function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      data-reveal
      className={className}
      initial={{ y: 16 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
