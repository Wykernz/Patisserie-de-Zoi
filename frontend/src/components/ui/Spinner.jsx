export function Spinner({ label = 'Loading...' }) {
  return (
    <div className="flex items-center justify-center gap-2 py-10 text-sm text-stone-500">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-bakery-600 border-t-transparent" />
      <span>{label}</span>
    </div>
  );
}