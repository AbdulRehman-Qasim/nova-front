export default function ServiceCard({ service }) {
  return (
    <div className="group glass p-6 transition hover:-translate-y-1">
      <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-800 text-white">{service.icon}</div>
      <h3 className="text-lg font-medium text-slate-900 dark:text-white">{service.title}</h3>
      <p className="mt-1 text-sm text-slate-600 dark:text-gray-400">{service.description}</p>
    </div>
  );
}
