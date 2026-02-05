export function Toast({ variant = 'info', title, message, onClose }) {
  const variants = {
    info: 'border-sky-400/30 bg-sky-500/10 text-sky-100',
    success: 'border-emerald-400/30 bg-emerald-500/10 text-emerald-100',
    error: 'border-rose-400/30 bg-rose-500/10 text-rose-100',
    warning: 'border-amber-400/30 bg-amber-500/10 text-amber-100',
  }

  return (
    <div className={`rounded-2xl border px-4 py-3 ${variants[variant]}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          {title ? <div className="text-sm font-semibold">{title}</div> : null}
          {message ? <div className="mt-1 text-sm opacity-90">{message}</div> : null}
        </div>
        {onClose ? (
          <button
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-xs font-semibold opacity-80 hover:opacity-100"
            aria-label="Close"
          >
            ✕
          </button>
        ) : null}
      </div>
    </div>
  )
}

