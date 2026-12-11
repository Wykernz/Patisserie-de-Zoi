export function Button({
  children,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled = false,
  className = '',
  onClick,
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-200 ease-out active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-cream-50 disabled:cursor-not-allowed disabled:opacity-50 disabled:active:scale-100';

  const variantClasses = {
    primary:
      'bg-bakery-600 text-white shadow-sm hover:bg-bakery-700 hover:shadow-bakery focus:ring-bakery-500',
    secondary:
      'bg-cream-100 text-espresso-800 hover:bg-cream-200 focus:ring-espresso-600',
    outline:
      'border border-cream-300 bg-[#FFFDF9] text-espresso-700 shadow-sm hover:border-bakery-300 hover:bg-bakery-50/50 hover:text-espresso-900 focus:ring-bakery-400',
    danger:
      'bg-red-600 text-white shadow-sm hover:bg-red-700 focus:ring-red-500',
    ghost:
      'text-espresso-600 hover:bg-cream-100 hover:text-espresso-900 focus:ring-espresso-400',
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${sizeClasses[size] || sizeClasses.md} ${className}`}
    >
      {children}
    </button>
  );
}
