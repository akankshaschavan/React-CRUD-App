import { useEffect, useState } from 'react'
import { getCustomers } from '../api/customerApi'
import { Card } from '../components/ui/Card'
import { CustomerTable } from '../components/customers/CustomerTable'

function Spinner() {
  return (
    <div className="flex items-center justify-center gap-3 py-10 text-sm text-slate-200">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-sky-400 border-t-transparent" />
      <span>Loading customers…</span>
    </div>
  )
}

function ViewCustomers() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setLoading(true)
        setError(null)
        const data = await getCustomers()
        if (!cancelled) {
          setCustomers(Array.isArray(data) ? data : [])
        }
      } catch (e) {
        if (!cancelled) {
          setError(e.message || 'Failed to load customers')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    load()
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="grid gap-8">
      {error && (
        <div className="rounded-2xl border border-rose-400/40 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
          {error}
        </div>
      )}

      <Card
        title="All Customers"
        subtitle="Fetched from GET /Customer/display"
      >
        {loading ? (
          <Spinner />
        ) : customers.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 px-4 py-10 text-center text-sm text-slate-400">
            No customers available yet.
          </div>
        ) : (
          <CustomerTable customers={customers} />
        )}
      </Card>
    </div>
  )
}

export default ViewCustomers

