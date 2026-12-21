export function Button({ children, className = '', variant = 'primary' }: { children: React.ReactNode; className?: string; variant?: 'primary' | 'secondary' | 'danger' }) {
  const baseClasses = 'inline-flex items-center justify-center rounded-md px-4 py-2 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  const variantClasses = {
    primary: 'bg-[#FA055F] text-white',
    secondary: 'bg-[#FECDDF] text-[#1A1A1A]',
    danger: 'bg-[#DC2626] text-white'
  };
  const variantClass = variantClasses[variant] || variantClasses['primary'];
  return (
    <button
      type="button"
      className={`${baseClasses} ${variantClass} ${className}`}
    >
      {children}
    </button>
  );
}