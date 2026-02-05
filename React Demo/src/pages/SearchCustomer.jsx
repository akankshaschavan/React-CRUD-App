import { useState } from 'react'
import {
  searchCustomerByAddress,
  searchCustomerById,
  searchCustomerByMob,
  searchCustomerByName,
} from '../api/customerApi'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { Toast } from '../components/ui/Toast'
import { CustomerTable } from '../components/customers/CustomerTable'

const SEARCH_TYPES = [
  { value: 'id', label: 'By ID' },
  { value: 'mob', label: 'By Mobile' },
  { value: 'name', label: 'By Name' },
  { value: 'address', label: 'By Address' },
]

export function SearchCustomer() {
  const [type, setType] = useState('id')
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [notFound, setNotFound] = useState(false)
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState(null)

  async function handleSearch() {
    if (!query.trim()) return
    setBusy(true)
    setNotFound(false)
    setToast(null)
    setResults([])
    try {
      let data
      if (type === 'id') {
        data = await searchCustomerById(query.trim())
      } else if (type === 'mob') {
        data = await searchCustomerByMob(query.trim())
      } else if (type === 'name') {
        data = await searchCustomerByName(query.trim())
      } else if (type === 'address') {
        data = await searchCustomerByAddress(query.trim())
      }

      // Endpoints for name/address return List, id/mob return single Customer
      if (Array.isArray(data)) {
        if (data.length === 0) {
          setNotFound(true)
          setResults([])
        } else {
          setResults(data)
        }
      } else if (data) {
        setResults([data])
      } else {
        setNotFound(true)
      }
    } catch (e) {
      if (e.status === 404 || /not found/i.test(e.message || '')) {
        setNotFound(true)
      } else {
        setToast({
          variant: 'error',
          title: 'Search failed',
          message: e.message || 'Something went wrong while searching.',
        })
      }
    } finally {
      setBusy(false)
    }
  }

  const currentLabel = SEARCH_TYPES.find((t) => t.value === type)?.label ?? 'Search'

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
        title="Search Customer"
        subtitle="Use different fields to search customers and view them in the table."
      >
        <div className="space-y-6">
          <div className="grid gap-4 md:grid-cols-[minmax(0,0.5fr)_minmax(0,1.5fr)_auto] md:items-end">
            <div>
              <div className="mb-1 text-sm font-medium text-slate-200">Search type</div>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-100 outline-none transition focus:border-sky-400/60 focus:ring-2 focus:ring-sky-400/20"
              >
                {SEARCH_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>

            <Input
              label={`${currentLabel} value`}
              placeholder={
                type === 'id'
                  ? 'Enter ID'
                  : type === 'mob'
                  ? 'Enter mobile number'
                  : type === 'name'
                  ? 'Enter name'
                  : 'Enter address'
              }
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              inputMode={type === 'id' ? 'numeric' : 'text'}
            />

            <div className="md:pb-1">
              <Button
                type="button"
                variant="primary"
                className="w-full md:w-auto"
                disabled={busy || !query.trim()}
                onClick={handleSearch}
              >
                {busy ? 'Searching…' : 'Search'}
              </Button>
            </div>
          </div>

          {notFound ? (
            <div className="rounded-2xl border border-dashed border-rose-400/40 bg-rose-500/10 px-4 py-4 text-sm text-rose-100">
              No customer found for this query.
            </div>
          ) : null}

          {results.length > 0 && (
            <div className="mt-2">
              <CustomerTable customers={results} />
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}

