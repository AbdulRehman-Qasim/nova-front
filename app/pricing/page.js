export const metadata = { title: 'Pricing', description: 'Transparent pricing for projects of all sizes' };

const tiers = [
  { name: 'Starter', price: '$2,500', features: ['1 landing page', 'Basic animations', '2 rounds of revisions'] },
  { name: 'Growth', price: '$6,500', features: ['Up to 5 pages', 'Advanced motion', 'Design system', '3 rounds of revisions'] },
  { name: 'Scale', price: '$12,000+', features: ['Custom components', 'Complex animations', 'Ongoing support'] },
];

export default function PricingPage() {
  return (
    <main className="container mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl">Pricing</h1>
      <p className="mt-2 max-w-2xl">Flexible tiers tailored to different project scopes. Transparent and predictable.</p>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {tiers.map((t,i) => (
          <div key={t.name} className={`rounded-2xl border border-black/10 dark:border-white/10 p-6 ${i===1 ? 'bg-gradient-to-b from-black/5 dark:from-white/10 to-black/5 dark:to-white/5' : 'bg-black/5 dark:bg-white/5'}`}>
            <div className="text-sm text-slate-600 dark:text-gray-400">{t.name}</div>
            <div className="mt-2 text-3xl text-slate-900 dark:text-white">{t.price}</div>
            <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-gray-300">
              {t.features.map(f => <li key={f}>• {f}</li>)}
            </ul>
            <a href="/contact" className="mt-6 inline-block rounded-full bg-gradient-to-r from-brand-500 to-brand-800 px-5 py-2 text-sm text-white">Get started</a>
          </div>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="glass p-6"><h3 className="text-xl text-slate-900 dark:text-white">What’s included</h3><p className="mt-2 text-sm text-slate-600 dark:text-gray-400">Design system tokens, responsive layouts, motion guidelines, and performance budgets.</p></div>
        <div className="glass p-6"><h3 className="text-xl text-slate-900 dark:text-white">Add‑ons</h3><p className="mt-2 text-sm text-slate-600 dark:text-gray-400">Brand refresh, iconography, illustration, and ongoing optimization.</p></div>
      </div>

      <div className="mt-12 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-8 text-center">
        <h3 className="text-xl text-slate-900 dark:text-white">Have a custom scope?</h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-gray-400">We’ll tailor a package to your goals and timeline.</p>
        <a href="/contact" className="mt-4 inline-block rounded-full bg-gradient-to-r from-brand-500 to-brand-800 px-6 py-3 text-sm text-white">Request a quote</a>
      </div>
    </main>
  );
}
