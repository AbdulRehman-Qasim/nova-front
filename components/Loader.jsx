"use client";
import { motion } from 'framer-motion';

export default function Loader() {
  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-[#0b0f19]">
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="flex items-center gap-3">
        <span className="h-6 w-6 rounded-md bg-gradient-to-br from-brand-500 to-brand-800 animate-pulse" />
        <span className="text-sm text-gray-300">Loading NovaFront…</span>
      </motion.div>
    </div>
  );
}
