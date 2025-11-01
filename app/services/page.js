import ServiceCard from '@/components/ServiceCard';
import Section from '@/components/Section';
import { services } from '@/data/services';

export const metadata = { title: 'Services', description: 'Web Design, UI/UX, Branding, and Frontend Development' };

export default function ServicesPage() {
  return (
    <main>
      <Section className="container mx-auto px-4 py-16">
        <h1 className="text-3xl md:text-4xl">Services</h1>
        <p className="mt-2 max-w-2xl">We blend design and engineering to create delightful, accessible, and performant web experiences.</p>
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map(s => <ServiceCard key={s.title} service={s} />)}
        </div>
      </Section>

      <Section className="section-gradient">
        <div className="container mx-auto px-4 py-16">
          <h2 className="text-2xl">How we work</h2>
          <ol className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-4">
            {['Kickoff & discovery','Wireframes & content','High-fidelity design','Implementation & QA'].map((s,i)=> (
              <li key={i} className="glass p-6">
                <div className="text-sm text-gray-400">Phase {i+1}</div>
                <div className="mt-1 text-lg">{s}</div>
                <p className="mt-2 text-sm text-gray-400">We partner with your team to move quickly and deliver measurable outcomes.</p>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      <Section>
        <div className="container mx-auto px-4 py-16">
          <h2 className="text-2xl">FAQs</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            {[
              ['What industries do you specialize in?','SaaS, e‑commerce, developer tools, and modern brands.'],
              ['How long does a project take?','Most projects ship in 3–8 weeks depending on scope.'],
              ['Do you offer ongoing support?','Yes, we provide maintenance and iteration retainers.'],
              ['What about accessibility?','WCAG-conscious from day one with semantic markup and reduced-motion support.'],
            ].map(([q,a]) => (
              <div key={q} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="font-medium">{q}</div>
                <p className="mt-1 text-sm text-gray-400">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </main>
  );
}
