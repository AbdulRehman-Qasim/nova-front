export const metadata = { title: 'Contact', description: 'Get in touch with NovaFront' };

export default function ContactPage() {
  return (
    <main className="container mx-auto px-4 py-16">
      <h1 className="text-3xl md:text-4xl">Contact</h1>
      <p className="mt-2 max-w-2xl">Tell us about your goals and we’ll get back within 1–2 business days.</p>
      <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-2">
        <form className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <input required placeholder="First name" className="rounded-lg bg-black/5 dark:bg-white/10 px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500" />
            <input required placeholder="Last name" className="rounded-lg bg-black/5 dark:bg-white/10 px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <input type="email" required placeholder="Email" className="w-full rounded-lg bg-black/5 dark:bg-white/10 px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500" />
          <textarea required placeholder="Tell us about your project" rows={6} className="w-full rounded-lg bg-black/5 dark:bg-white/10 px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-brand-500" />
          <button type="button" className="rounded-full bg-gradient-to-r from-brand-500 to-brand-800 px-6 py-3 text-sm text-white">Send message</button>
        </form>
        <div>
          <div className="glass p-6">
            <h3 className="text-xl">Our Office</h3>
            <p className="mt-1 text-gray-400">123 Design Ave, San Francisco, CA</p>
            <div className="mt-4 overflow-hidden rounded-xl">
              <iframe title="map" className="h-64 w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.086438191441!2d-122.40140792346002!3d37.78970827198126!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80858064dfb3f9e5%3A0x3a4e2a76e85ee511!2sSalesforce%20Tower!5e0!3m2!1sen!2sus!4v1680300000000"></iframe>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
