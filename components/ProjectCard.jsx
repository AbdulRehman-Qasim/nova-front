"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';

export default function ProjectCard({ project }) {
  const ref = useRef(null);
  useEffect(() => {
    let ctx;
    (async () => {
      const { gsap } = await import('gsap');
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);
      const el = ref.current;
      ctx = gsap.context(() => {
        gsap.fromTo(
          el,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } }
        );
      }, el);
    })();
    return () => { ctx && ctx.revert(); };
  }, []);

  return (
    <Link ref={ref} href={`/projects/${project.slug}`} className="group block overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
      <div className="overflow-hidden">
        <Image src={project.image} alt={project.title} width={1200} height={800} sizes="(max-width: 1024px) 100vw, 33vw" className="h-56 w-full object-cover transition duration-500 group-hover:scale-105" />
      </div>
      <div className="p-4">
        <div className="flex items-center justify-between">
          <h3 className="text-slate-900 dark:text-white">{project.title}</h3>
          <span className="rounded-full bg-black/5 dark:bg-white/10 px-3 py-1 text-xs text-slate-600 dark:text-gray-300">{project.category}</span>
        </div>
        <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-gray-400">{project.excerpt}</p>
      </div>
    </Link>
  );
}
