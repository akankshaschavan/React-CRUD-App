import { Button } from '../ui/Button'

export function CustomerTable({ customers, onDelete, busyId }) {
  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-white/10">
      <div className="inline-block min-w-full align-middle">
        <table className="min-w-full divide-y divide-white/10">
          <thead className="bg-white/5">
            <tr className="text-left text-xs font-semibold uppercase tracking-wider text-slate-300">
              <th className="px-4 py-3">ID</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Mobile</th>
              <th className="px-4 py-3">Address</th>
              <th className="px-4 py-3 text-right">Total</th>
              {onDelete ? <th className="px-4 py-3 text-right">Actions</th> : null}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10 bg-slate-950/30">
            {customers?.length ? (
              customers.map((c) => (
                <tr key={c.id} className="text-sm text-slate-200">
                  <td className="px-4 py-3 font-mono text-xs text-slate-300">{c.id}</td>
                  <td className="px-4 py-3 font-semibold text-white">{c.name}</td>
                  <td className="px-4 py-3">{c.mob}</td>
                  <td className="px-4 py-3 text-slate-300">{c.address}</td>
                  <td className="px-4 py-3 text-right font-semibold">
                    {Number(c.total ?? 0).toFixed(2)}
                  </td>
                  {onDelete ? (
                    <td className="px-4 py-3 text-right">
                      <Button
                        variant="danger"
                        disabled={busyId === c.id}
                        onClick={() => onDelete(c)}
                      >
                        {busyId === c.id ? 'Deleting…' : 'Delete'}
                      </Button>
                    </td>
                  ) : null}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  className="px-4 py-8 text-center text-sm text-slate-400"
                  colSpan={onDelete ? 6 : 5}
                >
                  No customers found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

