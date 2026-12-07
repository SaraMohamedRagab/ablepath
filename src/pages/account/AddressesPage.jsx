import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import PageShell from '../../components/layout/PageShell'
import { TextField, ErrorSummary } from '../../components/forms/FormFields'
import { updateUser } from '../../store/accountSlice'

const emptyAddress = { line1: '', line2: '', city: '', zip: '' }
const fieldIds = { line1: 'address-line1', city: 'address-city', zip: 'address-zip' }

function AddressesPage() {
  const user = useSelector((state) => state.account.user)
  const dispatch = useDispatch()

  const [form, setForm] = useState(user.address ?? emptyAddress)
  const [errors, setErrors] = useState({})
  const [attempt, setAttempt] = useState(0)
  const [message, setMessage] = useState('')
  const summaryRef = useRef(null)

  useEffect(() => {
    if (attempt > 0) summaryRef.current?.focus()
  }, [attempt])

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = {
      line1: form.line1.trim() ? '' : 'Enter the first line of your address',
      city: form.city.trim() ? '' : 'Enter your town or city',
      zip: /^\d{5}(-\d{4})?$/.test(form.zip.trim()) ? '' : 'Enter a ZIP code like 12345',
    }
    setErrors(found)
    if (Object.values(found).some(Boolean)) {
      setAttempt((n) => n + 1)
      return
    }
    dispatch(updateUser({ address: form }))
    setMessage('Your delivery address is saved.')
  }

  const summary = Object.entries(errors)
    .filter(([, text]) => text)
    .map(([field, text]) => ({ id: fieldIds[field], message: text }))

  return (
    <PageShell
      title="Addresses and payment"
      intro="Where we deliver and how you pay."
      width="max-w-160"
      crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Your account', to: '/account' },
        { label: 'Addresses and payment' },
      ]}
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby="delivery-address"
        className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 md:p-10"
      >
        <h2 id="delivery-address" className="font-display text-2xl font-bold text-content">
          Delivery address
        </h2>

        <ErrorSummary errors={summary} summaryRef={summaryRef} />

        <TextField
          id={fieldIds.line1}
          label="Address line 1"
          autoComplete="address-line1"
          value={form.line1}
          onChange={(e) => update('line1', e.target.value)}
          error={errors.line1}
        />
        <TextField
          id="address-line2"
          label="Address line 2 (optional)"
          autoComplete="address-line2"
          value={form.line2}
          onChange={(e) => update('line2', e.target.value)}
        />
        <TextField
          id={fieldIds.city}
          label="Town or city"
          autoComplete="address-level2"
          value={form.city}
          onChange={(e) => update('city', e.target.value)}
          error={errors.city}
        />
        <TextField
          id={fieldIds.zip}
          label="ZIP code"
          autoComplete="postal-code"
          inputMode="numeric"
          value={form.zip}
          onChange={(e) => update('zip', e.target.value)}
          error={errors.zip}
        />

        <button
          type="submit"
          className="min-h-12.5 cursor-pointer rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
        >
          Save address
        </button>

        <p
          role="status"
          className="rounded-lg bg-action-subtle p-4 font-semibold text-content empty:hidden"
        >
          {message}
        </p>
      </form>

      <section
        aria-labelledby="payment"
        className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-6 md:p-10"
      >
        <h2 id="payment" className="font-display text-2xl font-bold text-content">
          Payment
        </h2>
        <p className="text-content">
          We do not keep your card details. You enter them at checkout each time, and your browser
          or password manager can fill them in for you.
        </p>
      </section>
    </PageShell>
  )
}

export default AddressesPage
