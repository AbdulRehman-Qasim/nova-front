"use client";
import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  return (
    <button aria-label="Toggle theme" onClick={toggle} className="inline-flex items-center justify-center rounded-full border border-white/10 bg-black/30 p-2 text-white hover:bg-black/50">
      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
