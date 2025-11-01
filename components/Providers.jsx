"use client";
import { AnimatePresence, motion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import SmoothScrollProvider from './SmoothScrollProvider';
import { ThemeProvider } from './ThemeProvider';

export default function Providers({ children }) {
  const pathname = usePathname();
  return (
    <ThemeProvider>
      <SmoothScrollProvider>
        <AnimatePresence mode="wait">
          <motion.div key={pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: 'easeOut' }}>
            {children}
          </motion.div>
        </AnimatePresence>
      </SmoothScrollProvider>
    </ThemeProvider>
  );
}
