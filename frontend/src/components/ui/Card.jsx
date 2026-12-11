export function Card({ title, subtitle, action, children, className = '' }) {
  return (
    <div
      className={`rounded-2xl border border-cream-200 bg-[#FFFDF9] p-5 shadow-soft transition-shadow duration-200 hover:shadow-elevated ${className}`}
    >
      {(title || action) && (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            {title && (
              <h2 className="text-base font-semibold text-espresso-900">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="mt-0.5 text-xs text-espresso-600">{subtitle}</p>
            )}
          </div>
          {action && <div>{action}</div>}
        </div>
      )}
      {children}
    </div>
  );
}
