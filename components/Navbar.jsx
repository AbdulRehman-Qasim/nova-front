"use client";
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ThemeToggle } from './ThemeToggle';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/contact', label: 'Contact' },
  { href: '/careers', label: 'Careers' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 border-b transition-colors ${scrolled ? 'backdrop-blur-md bg-white/70 dark:bg-black/30 border-black/5 dark:border-white/10' : 'bg-transparent border-transparent'}`}>
      <nav className="container mx-auto flex items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="h-6 w-6 rounded-md bg-gradient-to-br from-brand-500 to-brand-800" />
          <span className="text-slate-900 dark:text-white">NovaFront</span>
        </Link>
        <ul className="hidden md:flex items-center gap-6 text-sm">
          {links.map(l => (
            <li key={l.href} className="group relative">
              <Link href={l.href} className="text-slate-700 dark:text-gray-300 hover:text-slate-900 dark:hover:text-white transition-colors">
                {l.label}
              </Link>
              <span className="pointer-events-none absolute -bottom-1 left-0 block h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-brand-500 to-brand-800 transition-transform duration-300 group-hover:scale-x-100" />
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/contact" className="hidden sm:inline-block rounded-full bg-black/10 dark:bg-white/10 px-4 py-2 text-sm text-slate-900 dark:text-white hover:bg-black/20 dark:hover:bg-white/20">
            Get in touch
          </Link>
          <button aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(o=>!o)} className="md:hidden inline-flex items-center justify-center rounded-md border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/10 p-2 text-slate-900 dark:text-white">
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="md:hidden border-t border-black/10 dark:border-white/10 bg-white/95 dark:bg-black/80 backdrop-blur">
          <ul className="px-4 py-4 space-y-2">
            {links.map(l => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-md px-2 py-2 text-slate-900 dark:text-gray-200 hover:bg-black/5 dark:hover:bg-white/10">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="px-4 pb-4">
            <Link href="/contact" onClick={() => setOpen(false)} className="block rounded-full bg-gradient-to-r from-brand-500 to-brand-800 px-4 py-2 text-center text-sm text-white">Get in touch</Link>
          </div>
        </div>
      )}
    </header>
  );
}
