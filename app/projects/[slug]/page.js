import Image from 'next/image';
import { notFound } from 'next/navigation';
import { projects } from '@/data/projects';
import Parallax from '@/components/Parallax';

export function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const project = projects.find(p => p.slug === params.slug);
  return { title: project ? project.title : 'Project', description: project?.excerpt };
}

export default function ProjectDetails({ params }) {
  const project = projects.find(p => p.slug === params.slug);
  if (!project) return notFound();

  return (
    <main className="container mx-auto px-4 py-16">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl md:text-4xl">{project.title}</h1>
        <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-gray-300">{project.category}</span>
      </div>
      <div className="overflow-hidden rounded-2xl">
        <Parallax strength={50}>
          <Image src={project.image} alt={project.title} width={1600} height={900} className="h-[420px] w-full object-cover" />
        </Parallax>
      </div>
      <article className="mt-8 max-w-none leading-relaxed">
        <h2 className="text-2xl">Overview</h2>
        <p className="mt-2 text-gray-400">{project.content}</p>
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="glass p-6"><div className="text-sm text-gray-400">Challenge</div><p className="mt-1 text-sm text-gray-300">Craft a compelling story with speed and accessibility.</p></div>
          <div className="glass p-6"><div className="text-sm text-gray-400">Approach</div><p className="mt-1 text-sm text-gray-300">GSAP + Framer Motion choreography with Lenis smoothing.</p></div>
          <div className="glass p-6"><div className="text-sm text-gray-400">Results</div><p className="mt-1 text-sm text-gray-300">+38% time-on-site, +22% conversions.</p></div>
        </div>
      </article>
    </main>
  );
}
