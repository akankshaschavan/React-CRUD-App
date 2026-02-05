export function Card({ title, subtitle, right, children }) {
  return (
    <div className="w-full rounded-2xl border border-slate-200 bg-white shadow-lg shadow-slate-200">
      {(title || subtitle || right) && (
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 md:px-8">
          <div>
            {title ? (
              <h2 className="text-xl font-semibold text-slate-900 md:text-2xl lg:text-3xl">
                {title}
              </h2>
            ) : null}
            {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
          </div>
          {right ? <div className="shrink-0">{right}</div> : null}
        </div>
      )}
      <div className="px-6 py-6 md:px-8 md:py-8">{children}</div>
    </div>
  )
}

