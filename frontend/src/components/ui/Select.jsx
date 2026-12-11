export function Select({
  label,
  id,
  options = [],
  placeholder,
  error,
  className = '',
  ...props
}) {
  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={id}
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-espresso-700"
        >
          {label}
        </label>
      )}
      <select
        id={id}
        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-espresso-900 transition-all duration-200 focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-400 bg-red-50/30 focus:border-red-500 focus:ring-red-200'
            : 'border-cream-300 bg-[#FFFDF9] focus:border-bakery-500 focus:ring-bakery-200'
        } ${className}`}
        {...props}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-xs font-medium text-red-600">{error}</p>
      )}
    </div>
  );
}
