import CareersClient from '@/components/CareersClient';

export const metadata = { title: 'Careers', description: 'Join the NovaFront team' };

export default function CareersPage() {
  return (
    <main className="container mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl">Careers</h1>
      <p className="mt-2 max-w-2xl">We’re always looking for talented designers and engineers who love craft and care about the details.</p>

      <section className="mt-8 section-gradient rounded-2xl p-6">
        <h2 className="text-2xl text-slate-900 dark:text-white">Open Roles</h2>
        <CareersClient />
      </section>

      <section className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="glass p-6"><h3 className="text-xl text-slate-900 dark:text-white">Benefits</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600 dark:text-gray-300"><li>Fully remote</li><li>Flexible hours</li><li>Learning stipend</li><li>Health & wellness</li></ul></div>
        <div className="glass p-6"><h3 className="text-xl text-slate-900 dark:text-white">Culture</h3><p className="mt-2 text-sm text-slate-600 dark:text-gray-300">We value autonomy, craft, and kindness. We ship fast and sweat the details.</p></div>
        <div className="glass p-6"><h3 className="text-xl text-slate-900 dark:text-white">Hiring process</h3><ol className="mt-2 list-decimal space-y-1 pl-5 text-sm text-slate-600 dark:text-gray-300"><li>Intro call</li><li>Portfolio/Code review</li><li>Practical exercise</li><li>Offer</li></ol></div>
      </section>
    </main>
  );
}
