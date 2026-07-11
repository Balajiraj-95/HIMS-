const VARIANTS = {
  default: 'bg-white border-border text-ink-soft hover:bg-surface-2 hover:border-[#C7CDD5]',
  primary: 'bg-primary border-primary text-white hover:bg-primary-dark',
  accent: 'bg-accent border-accent text-white hover:opacity-90',
  danger: 'bg-critical border-critical text-white hover:opacity-90',
  ghost: 'bg-transparent border-transparent text-muted hover:bg-surface-2 hover:text-ink',
};

const SIZES = {
  md: 'px-3.5 py-2 text-[12.5px]',
  sm: 'px-2.5 py-1.5 text-[11.5px]',
};

export default function Button({
  variant = 'default',
  size = 'md',
  className = '',
  children,
  ...props
}) {
  return (
    <button
      className={`inline-flex items-center gap-1.5 rounded-md border font-semibold whitespace-nowrap transition-colors disabled:opacity-45 disabled:cursor-not-allowed ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
