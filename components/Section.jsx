"use client";
import { motion } from 'framer-motion';

export default function Section({ as: As = 'section', children, className = '' }) {
  return (
    <As className={className}>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </As>
  );
}
