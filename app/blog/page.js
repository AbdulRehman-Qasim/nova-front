"use client";
import { useMemo, useState } from 'react';
import BlogCard from '@/components/BlogCard';
import { blog } from '@/data/blog';

export default function BlogPage() {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('All');
  const categories = ['All', ...Array.from(new Set(blog.map(p => p.category)))];
  const list = useMemo(() => blog.filter(p => (cat === 'All' || p.category === cat) && (p.title.toLowerCase().includes(q.toLowerCase()) || p.excerpt.toLowerCase().includes(q.toLowerCase()))), [q, cat]);

  return (
    <main className="container mx-auto px-4 py-16">
      <div className="mb-6 grid grid-cols-1 items-end gap-4 md:grid-cols-2">
        <div>
          <h1 className="text-3xl md:text-4xl">Blog</h1>
          <p className="mt-2 max-w-xl">Articles on design, motion, and frontend craft.</p>
        </div>
        <div className="flex items-center justify-end gap-2">
          <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search articles…" className="w-full max-w-sm rounded-lg bg-black/5 dark:bg-white/10 px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500" />
          <select value={cat} onChange={e=>setCat(e.target.value)} className="rounded-lg bg-black/5 dark:bg-white/10 px-3 py-2 text-sm text-slate-900 dark:text-white">
            {categories.map(c => <option key={c} value={c} className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white">{c}</option>)}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map(p => <BlogCard key={p.slug} post={p} />)}
      </div>

      <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
        <h3 className="text-xl">Get the latest in your inbox</h3>
        <p className="mt-2 text-sm text-gray-400">No spam. Just high-signal reads on design and frontend.</p>
        <div className="mt-4 flex justify-center gap-2">
          <input placeholder="Email address" className="w-full max-w-sm rounded-lg bg-white/10 px-3 py-2 text-sm text-white placeholder:text-gray-400" />
          <button className="rounded-lg bg-gradient-to-r from-brand-500 to-brand-800 px-4 py-2 text-sm text-white">Subscribe</button>
        </div>
      </div>
    </main>
  );
}
