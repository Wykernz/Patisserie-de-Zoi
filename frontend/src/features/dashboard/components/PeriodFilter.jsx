const PERIOD_OPTIONS = [
  { value: '7d', label: 'Last 7 Days' },
  { value: '30d', label: 'Last 30 Days' },
  { value: '90d', label: 'Last 90 Days' },
  { value: 'all', label: 'All Time' },
];

export function PeriodFilter({ value, onChange }) {
  return (
    <div className="inline-flex rounded-xl border border-cream-200 bg-[#FFFDF9] p-1 shadow-soft">
      {PERIOD_OPTIONS.map((option) => {
        const isSelected = value === option.value;
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => onChange(option.value)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 active:scale-[0.97] ${
              isSelected
                ? 'bg-bakery-600 text-white shadow-sm'
                : 'text-espresso-600 hover:bg-cream-100 hover:text-espresso-900'
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
