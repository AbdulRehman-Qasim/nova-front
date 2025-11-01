import HeroSection from '@/components/HeroSection';
import ProjectCard from '@/components/ProjectCard';
import ServiceCard from '@/components/ServiceCard';
import Section from '@/components/Section';
import { projects } from '@/data/projects';
import { services } from '@/data/services';

export default function HomePage() {
  return (
    <main>
      <HeroSection />

      <Section className="container mx-auto px-4 py-20">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-2xl md:text-3xl">Featured Projects</h2>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.slice(0,3).map(p => <ProjectCard key={p.slug} project={p} />)}
        </div>
      </Section>

      <Section className="section-gradient">
        <div className="container mx-auto px-4 py-20">
          <h2 className="mb-6 text-2xl md:text-3xl">What we do</h2>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map(s => <ServiceCard key={s.title} service={s} />)}
          </div>
        </div>
      </Section>

      <Section>
        <div className="container mx-auto px-4 py-20">
          <h2 className="mb-6 text-2xl md:text-3xl">Our Process</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
            {['Discover','Design','Develop','Deliver'].map((step,i)=>(
              <div key={step} className="glass p-6">
                <div className="text-sm text-gray-400">Step {i+1}</div>
                <div className="mt-1 text-xl">{step}</div>
                <p className="mt-2 text-sm text-gray-400">We collaborate closely to understand goals, explore solutions, and ship delightful, performant outcomes.</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="container mx-auto px-4 py-20">
          <h2 className="mb-6 text-2xl md:text-3xl">Testimonials</h2>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {['NovaFront transformed our brand online.','The motion details are incredible.','Fast, communicative, and pixel-perfect.'].map((t,i)=> (
              <div key={i} className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-6">
                <p className="italic text-slate-700 dark:text-gray-300">“{t}”</p>
                <div className="mt-3 text-sm text-slate-600 dark:text-gray-400">— Client {i+1}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section>
        <div className="container mx-auto px-4 py-20">
          <div className="glass p-8 text-center">
            <h3 className="text-xl md:text-2xl"><span className="gradient-text">Ready to elevate your brand?</span></h3>
            <p className="mt-2">Let’s build something beautiful together.</p>
            <a href="/contact" className="mt-4 inline-block rounded-full bg-gradient-to-r from-brand-500 to-brand-800 px-6 py-3 text-sm text-white">Start a project</a>
          </div>
        </div>
      </Section>
    </main>
  );
}
