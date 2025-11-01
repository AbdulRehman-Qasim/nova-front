import { team } from '@/data/team';
import AvatarImage from '@/components/AvatarImage';

export const metadata = { title: 'About', description: 'Our story, mission, and the team behind NovaFront' };

export default function AboutPage() {
  return (
    <main className="container mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl">About NovaFront</h1>
      <p className="mt-2 max-w-2xl">We are a design-first frontend agency focused on crafting immersive interfaces with motion, performance, and accessibility.</p>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="glass p-6">
          <h3 className="text-xl">Our Mission</h3>
          <p className="mt-2 text-gray-400">Deliver exceptional digital experiences that feel effortless. We combine modern engineering with thoughtful design.</p>
        </div>
        <div className="glass p-6">
          <h3 className="text-xl">Our Approach</h3>
          <p className="mt-2 text-gray-400">Motion communicates meaning. We use animation sparingly and purposefully to guide attention and reinforce hierarchy.</p>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-6"><h3 className="text-xl">Values</h3><p className="mt-2 text-sm text-slate-600 dark:text-gray-400">Craft, curiosity, and care. We sweat the details and measure outcomes.</p></div>
        <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-6"><h3 className="text-xl">Timeline</h3><p className="mt-2 text-sm text-slate-600 dark:text-gray-400">Founded in 2021, we’ve shipped 50+ projects across industries.</p></div>
        <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-6"><h3 className="text-xl">Tools</h3><p className="mt-2 text-sm text-slate-600 dark:text-gray-400">Next.js, GSAP, Framer Motion, Tailwind, and modern web APIs.</p></div>
      </div>

      <h2 className="mt-12 text-2xl">Team</h2>
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4">
        {team.map(member => (
          <div key={member.name} className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5">
            <AvatarImage src={member.image} alt={member.name} width={800} height={800} sizes="(max-width: 768px) 100vw, 33vw" className="h-56 w-full object-cover" />
            <div className="p-4">
              <div className="font-medium text-slate-900 dark:text-white">{member.name}</div>
              <div className="text-sm text-slate-600 dark:text-gray-400">{member.role}</div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
