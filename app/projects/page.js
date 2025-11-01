"use client";
import { useMemo, useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/data/projects';

export default function ProjectsPage() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];
  const filtered = useMemo(() => (filter === 'All' ? projects : projects.filter(p => p.category === filter)), [filter]);

  return (
    <main className="container mx-auto px-4 py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl md:text-4xl">Projects</h1>
        <div className="flex flex-wrap gap-2">
          {categories.map(c => (
            <button key={c} onClick={() => setFilter(c)} className={`rounded-full px-3 py-1 text-sm ${filter === c ? 'bg-white/20 text-white' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}>{c}</button>
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(p => <ProjectCard key={p.slug} project={p} />)}
      </div>
    </main>
  );
}
