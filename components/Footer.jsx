import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <div className="flex items-center gap-2 font-semibold mb-4">
            <span className="h-6 w-6 rounded-md bg-gradient-to-br from-brand-500 to-brand-800" />
            <span className="text-slate-900 dark:text-white">NovaFront</span>
          </div>
          <p className="text-sm text-slate-600 dark:text-gray-400">Creative Frontend Design Agency. We craft immersive, performant web experiences.</p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold tracking-wide text-slate-900 dark:text-white">Company</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-gray-400">
            <li><Link href="/about">About</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><Link href="/blog">Blog</Link></li>
            <li><Link href="/careers">Careers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold tracking-wide text-slate-900 dark:text-white">Services</h4>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-gray-400">
            <li>Web Design</li>
            <li>UI/UX</li>
            <li>Branding</li>
            <li>Frontend Dev</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold tracking-wide text-slate-900 dark:text-white">Newsletter</h4>
          <p className="text-sm text-slate-600 dark:text-gray-400 mb-3">Get updates about new case studies and articles.</p>
          <form className="flex gap-2">
            <input type="email" placeholder="Email address" className="w-full rounded-lg bg-black/5 dark:bg-white/10 px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500" />
            <button type="button" className="rounded-lg bg-gradient-to-r from-brand-500 to-brand-800 px-4 py-2 text-sm text-white">Subscribe</button>
          </form>
        </div>
      </div>
      <div className="border-t border-white/10 py-6 text-center text-xs text-gray-500">© {new Date().getFullYear()} NovaFront. All rights reserved.</div>
    </footer>
  );
}
