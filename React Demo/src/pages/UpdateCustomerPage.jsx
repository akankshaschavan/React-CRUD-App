import { useState } from 'react'
import { searchCustomerById, updateCustomerById } from '../api/customerApi'
import { CustomerForm } from '../components/customers/CustomerForm'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { Toast } from '../components/ui/Toast'

export function UpdateCustomerPage() {
  const [id, setId] = useState('')
  const [busy, setBusy] = useState(false)
  const [customer, setCustomer] = useState(null)
  const [toast, setToast] = useState(null)

  async function handleSearch() {
    try {
      setBusy(true)
      setToast(null)
      const data = await searchCustomerById(id)
      setCustomer(data)
    } catch (e) {
      setCustomer(null)
      setToast({ variant: 'error', title: 'Search failed', message: e.message })
    } finally {
      setBusy(false)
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

      <Card title="Update Customer" subtitle="POST /search/{id} then PUT /update/{id}">
        <div className="grid gap-6">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-[1fr_auto] md:items-end">
            <Input
              label="Customer ID"
              placeholder="Enter ID to search"
              value={id}
              onChange={(e) => setId(e.target.value)}
              inputMode="numeric"
              hint="Your backend uses POST /search/{id}."
            />
            <Button variant="subtle" onClick={handleSearch} disabled={busy || !id.trim()}>
              {busy ? 'Searching…' : 'Search'}
            </Button>
          </div>

          {customer ? (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-3 text-sm font-semibold text-white">
                Editing: <span className="font-mono text-slate-300">#{customer.id}</span>
              </div>
              <CustomerForm
                initialValue={customer}
                showIdHint
                disabled={busy}
                submitLabel={busy ? 'Updating…' : 'Update Customer'}
                onSubmit={async (payload) => {
                  try {
                    setBusy(true)
                    const updated = await updateCustomerById(customer.id, payload)
                    setCustomer(updated)
                    setToast({
                      variant: 'success',
                      title: 'Customer updated',
                      message: 'Saved successfully.',
                    })
                  } catch (e) {
                    setToast({ variant: 'error', title: 'Update failed', message: e.message })
                  } finally {
                    setBusy(false)
                  }
                }}
              />
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 px-4 py-8 text-center text-sm text-slate-400">
              Search by ID to load a customer.
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}

