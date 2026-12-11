export function Badge({ children, variant = 'neutral' }) {
  const styles = {
    neutral:
      'bg-cream-100 text-espresso-700 ring-1 ring-inset ring-cream-300/70',
    success:
      'bg-emerald-50 text-emerald-800 ring-1 ring-inset ring-emerald-600/20',
    warning: 'bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-600/20',
    danger: 'bg-red-50 text-red-800 ring-1 ring-inset ring-red-600/20',
    info: 'bg-sky-50 text-sky-800 ring-1 ring-inset ring-sky-600/20',
    purple: 'bg-purple-50 text-purple-800 ring-1 ring-inset ring-purple-600/20',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${styles[variant] || styles.neutral}`}
    >
      {children}
    </span>
  );
}
