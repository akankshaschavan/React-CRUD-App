import { useMemo, useState } from 'react'
import { Button } from '../ui/Button'
import { Input } from '../ui/Input'

const emptyCustomer = {
  name: '',
  mob: '',
  address: '',
  total: '',
}

function normalizeTotal(v) {
  if (v === '' || v === null || v === undefined) return ''
  const n = Number(v)
  return Number.isFinite(n) ? String(n) : ''
}

export function CustomerForm({
  initialValue,
  submitLabel = 'Save',
  onSubmit,
  disabled = false,
  showIdHint = false,
}) {
  const initial = useMemo(() => {
    const v = initialValue || emptyCustomer
    return {
      name: v.name ?? '',
      mob: v.mob ?? '',
      address: v.address ?? '',
      total: normalizeTotal(v.total),
    }
  }, [initialValue])

  const [value, setValue] = useState(initial)
  const [errors, setErrors] = useState({})

  function setField(field, fieldValue) {
    setValue((prev) => ({ ...prev, [field]: fieldValue }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  function validate() {
    const e = {}
    if (!value.name.trim()) e.name = 'Name is required'
    if (!value.mob.trim()) e.mob = 'Mobile is required'
    if (value.total !== '' && !Number.isFinite(Number(value.total))) e.total = 'Total must be a number'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  async function handleSubmit(ev) {
    ev.preventDefault()
    if (!validate()) return
    await onSubmit?.({
      name: value.name.trim(),
      mob: value.mob.trim(),
      address: value.address.trim(),
      total: value.total === '' ? 0 : Number(value.total),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {showIdHint ? (
        <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
          Tip: update uses the <span className="font-semibold text-white">ID</span> you search for.
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Input
          label="Name"
          placeholder="Akanksha"
          value={value.name}
          onChange={(e) => setField('name', e.target.value)}
          error={errors.name}
          disabled={disabled}
        />
        <Input
          label="Mobile"
          placeholder="9876543210"
          value={value.mob}
          onChange={(e) => setField('mob', e.target.value)}
          error={errors.mob}
          disabled={disabled}
        />
      </div>

      <Input
        label="Address"
        placeholder="Pune, Maharashtra"
        value={value.address}
        onChange={(e) => setField('address', e.target.value)}
        disabled={disabled}
      />

      <Input
        label="Total"
        placeholder="0"
        value={value.total}
        onChange={(e) => setField('total', e.target.value)}
        error={errors.total}
        disabled={disabled}
        inputMode="decimal"
      />

      <div className="flex flex-wrap gap-4">
        <Button type="submit" variant="primary" disabled={disabled}>
          {submitLabel}
        </Button>
        <Button
          type="button"
          variant="ghost"
          disabled={disabled}
          onClick={() => {
            setValue(initial)
            setErrors({})
          }}
        >
          Reset
        </Button>
      </div>
    </form>
  )
}

