"use client";
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Parallax({ children, strength = 40, axis = 'y', className = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const translate = useTransform(scrollYProgress, [0, 1], [strength, -strength]);
  const style = axis === 'y' ? { y: translate } : { x: translate };
  return (
    <div ref={ref} className={className}>
      <motion.div style={style}>{children}</motion.div>
    </div>
  );
}