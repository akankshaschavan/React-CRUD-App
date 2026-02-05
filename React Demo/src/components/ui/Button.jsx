export function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-sky-400/50 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-sky-500 text-white hover:bg-sky-400',
    ghost: 'bg-white/5 text-slate-100 hover:bg-white/10',
    danger: 'bg-rose-500 text-white hover:bg-rose-400',
    subtle: 'bg-slate-800 text-slate-100 hover:bg-slate-700',
  }

  return (
    <button type={type} className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}

