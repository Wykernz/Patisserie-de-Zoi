export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex animate-fade-up flex-col items-center justify-center rounded-2xl border border-dashed border-cream-300 bg-[#FFFDF9] px-6 py-12 text-center">
      {Icon && (
        <div className="mb-3.5 animate-float rounded-2xl bg-bakery-100 p-3.5 text-bakery-600 shadow-soft">
          <Icon className="h-6 w-6" />
        </div>
      )}
      <h3 className="text-sm font-semibold text-espresso-900">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-xs text-espresso-600">{description}</p>
      )}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
