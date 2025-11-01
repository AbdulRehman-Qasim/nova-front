"use client";
import { useState } from 'react';
import Modal from '@/components/Modal';

const jobs = [
  { id: 1, title: 'Senior Frontend Engineer', location: 'Remote', type: 'Full-time' },
  { id: 2, title: 'Motion Designer', location: 'Remote', type: 'Contract' },
  { id: 3, title: 'Product Designer', location: 'Remote', type: 'Full-time' },
  { id: 4, title: 'Creative Developer', location: 'Remote', type: 'Contract' },
];

export default function CareersClient() {
  const [open, setOpen] = useState(false);
  const [job, setJob] = useState(null);

  return (
    <>
      <div className="mt-4 space-y-4">
        {jobs.map(j => (
          <div key={j.id} className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 p-4 md:flex-row md:items-center">
            <div>
              <div className="text-slate-900 dark:text-white">{j.title}</div>
              <div className="text-sm text-slate-600 dark:text-gray-400">{j.location} • {j.type}</div>
            </div>
            <button onClick={() => { setJob(j); setOpen(true); }} className="rounded-full bg-black/10 dark:bg-white/10 px-4 py-2 text-sm text-slate-900 dark:text-white hover:bg-black/20 dark:hover:bg-white/20">Apply now</button>
          </div>
        ))}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={job ? `Apply: ${job.title}` : 'Apply'}>
        <form className="space-y-3">
          <input placeholder="Full name" className="w-full rounded-lg bg-black/5 dark:bg-white/10 px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400" />
          <input type="email" placeholder="Email" className="w-full rounded-lg bg-black/5 dark:bg-white/10 px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400" />
          <textarea placeholder="Tell us about yourself" rows={4} className="w-full rounded-lg bg-black/5 dark:bg-white/10 px-3 py-2 text-sm text-slate-900 dark:text-white placeholder:text-slate-500 dark:placeholder:text-gray-400" />
          <button type="button" className="rounded-full bg-gradient-to-r from-brand-500 to-brand-800 px-5 py-2 text-sm text-white">Submit</button>
        </form>
      </Modal>
    </>
  );
}
