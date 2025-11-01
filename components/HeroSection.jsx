"use client";
import { motion } from 'framer-motion';
import Button from './Button';
import Image from 'next/image';
import Link from 'next/link';
import styles from '@/styles/components.module.scss';
import Parallax from './Parallax';

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <Parallax strength={60}>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-radial-gradient" />
      </Parallax>
      <div className="container mx-auto px-4 py-24 sm:py-28 md:py-32">
        <div className={`mx-auto mb-4 w-fit text-xs text-slate-600 dark:text-gray-300 ${styles.pill}`}>NovaFront • Creative Frontend Design Agency</div>
        <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mx-auto max-w-3xl text-center text-4xl font-semibold sm:text-5xl md:text-6xl">
          Creative Frontend Experiences for bold brands
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.6 }} className="mx-auto mt-6 max-w-2xl text-center text-slate-600 dark:text-gray-300">
          NovaFront is a design-led frontend agency crafting modern websites with performance, accessibility, and motion at the core.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }} className="mt-10 flex items-center justify-center gap-4">
          <Button as={Link} href="/projects">View projects</Button>
          <Button as={Link} href="/contact" variant="secondary">Contact us</Button>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 0.8 }} className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[1,2,3].map(i => (
            <Parallax key={i} strength={30}>
              <div className="glass">
                <Image src={`https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1400&auto=format&fit=crop`} alt="Showcase" width={1200} height={800} className="h-56 w-full rounded-2xl object-cover" />
                <div className="p-4">
                  <h3 className="text-lg font-medium text-slate-900 dark:text-white">Showcase #{i}</h3>
                  <p className="mt-1 text-sm text-slate-600 dark:text-gray-400">High-quality UI with motion finesse and buttery smooth scroll.</p>
                </div>
              </div>
            </Parallax>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
