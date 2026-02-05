import { useState } from 'react'
import { addCustomer } from '../api/customerApi'
import { CustomerForm } from '../components/customers/CustomerForm'
import { Card } from '../components/ui/Card'
import { Toast } from '../components/ui/Toast'

export function AddCustomerPage() {
  const [busy, setBusy] = useState(false)
  const [toast, setToast] = useState(null)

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

      <Card title="Add Customer" subtitle="POST /add">
        <CustomerForm
          submitLabel={busy ? 'Adding…' : 'Add Customer'}
          disabled={busy}
          onSubmit={async (customer) => {
            try {
              setBusy(true)
              await addCustomer(customer)
              setToast({
                variant: 'success',
                title: 'Customer added',
                message: 'Saved successfully.',
              })
            } catch (e) {
              setToast({
                variant: 'error',
                title: 'Add failed',
                message: e.message,
              })
            } finally {
              setBusy(false)
            }
          }}
        />
      </Card>
    </div>
  )
}

