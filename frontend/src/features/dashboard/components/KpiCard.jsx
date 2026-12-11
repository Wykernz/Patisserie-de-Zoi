export function KpiCard({
  title,
  value,
  subtitle,
  icon: Icon,
  tone = 'neutral',
  delayMs = 0,
}) {
  const toneStyles = {
    neutral: 'bg-cream-100 text-espresso-700 ring-cream-200',
    success: 'bg-emerald-50 text-emerald-700 ring-emerald-200/70',
    warning: 'bg-amber-50 text-amber-700 ring-amber-200/70',
    danger: 'bg-red-50 text-red-700 ring-red-200/70',
    bakery: 'bg-bakery-100 text-bakery-700 ring-bakery-200/70',
  };

  return (
    <div
      style={{ animationDelay: `${delayMs}ms` }}
      className="group animate-fade-up rounded-2xl border border-cream-200 bg-[#FFFDF9] p-5 shadow-soft transition-all duration-200 hover:-translate-y-0.5 hover:border-bakery-300/70 hover:shadow-elevated"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-wider text-espresso-600">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold tracking-tight text-espresso-900 tabular-nums">
            {value}
          </p>
          {subtitle && (
            <p className="mt-1 text-xs text-espresso-600 tabular-nums">
              {subtitle}
            </p>
          )}
        </div>
        {Icon && (
          <div
            className={`rounded-xl p-2.5 ring-1 ring-inset transition-transform duration-200 group-hover:scale-105 ${toneStyles[tone] || toneStyles.neutral}`}
          >
            <Icon className="h-5 w-5" />
          </div>
        )}
      </div>
    </div>
  );
}
