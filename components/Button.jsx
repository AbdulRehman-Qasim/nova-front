export default function Button({ as: As = 'button', className = '', variant = 'primary', children, ...props }) {
  const base = 'inline-flex items-center justify-center rounded-full px-5 py-2.5 text-sm font-medium transition focus:outline-none focus:ring-2';
  const styles = variant === 'primary'
    ? 'bg-gradient-to-r from-brand-500 to-brand-800 text-white hover:opacity-90 focus:ring-brand-500/50'
    : 'bg-black/10 dark:bg-white/10 text-slate-900 dark:text-white hover:bg-black/20 dark:hover:bg-white/20 focus:ring-slate-400/40 dark:focus:ring-white/30';
  return (
    <As className={`${base} ${styles} ${className}`} {...props}>{children}</As>
  );
}
