import { useEffect, useState } from 'react'
import { deleteCustomerById, getCustomers } from '../api/customerApi'
import { CustomerTable } from '../components/customers/CustomerTable'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Toast } from '../components/ui/Toast'

export function DeleteCustomerPage() {
  const [customers, setCustomers] = useState([])
  const [loading, setLoading] = useState(true)
  const [busyId, setBusyId] = useState(null)
  const [toast, setToast] = useState(null)

  async function load() {
    try {
      setLoading(true)
      setToast(null)
      const list = await getCustomers()
      setCustomers(Array.isArray(list) ? list : [])
    } catch (e) {
      setToast({ variant: 'error', title: 'Load failed', message: e.message })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  async function handleDelete(c) {
    const ok = window.confirm(`Delete customer #${c.id} (${c.name})?`)
    if (!ok) return
    try {
      setBusyId(c.id)
      await deleteCustomerById(c.id)
      setCustomers((prev) => prev.filter((x) => x.id !== c.id))
      setToast({ variant: 'success', title: 'Deleted', message: `Customer #${c.id} removed.` })
    } catch (e) {
      setToast({ variant: 'error', title: 'Delete failed', message: e.message })
    } finally {
      setBusyId(null)
    }
  }

  return (
    <div className="grid gap-8">
      {toast ? (
        <Toast
          variant={toast.variant}
          title={toast.title}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      ) : null}

      <Card
        title="Delete Customer"
        subtitle="GET /display then DELETE /delete/{id}"
        right={
          <Button variant="ghost" onClick={load} disabled={loading}>
            {loading ? 'Refreshing…' : 'Refresh'}
          </Button>
        }
      >
        {loading ? (
          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-10 text-center text-sm text-slate-300">
            Loading customers…
          </div>
        ) : (
          <CustomerTable customers={customers} onDelete={handleDelete} busyId={busyId} />
        )}
      </Card>
    </div>
  )
}

