export function Input({ label, hint, error, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      {label ? <div className="mb-1 text-sm font-medium text-slate-200">{label}</div> : null}
      <input
        className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 outline-none transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
        {...props}
      />
      {error ? <div className="mt-1 text-xs text-rose-300">{error}</div> : null}
      {!error && hint ? <div className="mt-1 text-xs text-slate-400">{hint}</div> : null}
    </label>
  )
}

