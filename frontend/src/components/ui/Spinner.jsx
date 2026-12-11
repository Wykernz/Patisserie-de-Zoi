export function Spinner({ label = 'Loading...' }) {
  return (
    <div className="flex animate-fade-in items-center justify-center gap-3 py-10 text-sm text-espresso-600">
      <span className="relative flex h-5 w-5">
        <span className="absolute inset-0 rounded-full border-2 border-cream-300" />
        <span className="h-5 w-5 animate-spin rounded-full border-2 border-bakery-600 border-t-transparent" />
      </span>
      <span className="font-medium">{label}</span>
    </div>
  );
}
