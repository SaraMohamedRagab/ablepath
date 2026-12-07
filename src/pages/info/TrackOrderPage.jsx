import { useEffect, useRef, useState } from 'react'
import PageShell from '../../components/layout/PageShell'
import { TextField, ErrorSummary } from '../../components/forms/FormFields'
import { checkEmail } from '../../utils/checkEmail'

const fieldIds = { order: 'track-order-number', email: 'track-email' }

const sampleOrder = { number: 'A1043', status: 'On its way. Arrives Thursday, 9 October.' }

function TrackOrderPage() {
  const [form, setForm] = useState({ order: '', email: '' })
  const [errors, setErrors] = useState({})
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState('')
  const summaryRef = useRef(null)

  useEffect(() => {
    if (attempt > 0) summaryRef.current?.focus()
  }, [attempt])

  function handleSubmit(event) {
    event.preventDefault()
    const found = {
      order: form.order.trim() ? '' : 'Enter your order number',
      email: checkEmail(form.email),
    }
    setErrors(found)
    if (Object.values(found).some(Boolean)) {
      setResult('')
      setAttempt((n) => n + 1)
      return
    }

    const number = form.order.trim().toUpperCase().replace(/^#/, '')
    setResult(
      number === sampleOrder.number
        ? `Order ${number}: ${sampleOrder.status}`
        : `We could not find order ${number} for that email. Check the number in your confirmation email, or call 1-800-555-0123.`,
    )
  }

  const summary = Object.entries(errors)
    .filter(([, text]) => text)
    .map(([field, text]) => ({ id: fieldIds[field], message: text }))

  return (
    <PageShell
      title="Track an order"
      intro="Enter the order number from your confirmation email. You do not need an account."
      width="max-w-160"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 md:p-10"
      >
        <ErrorSummary errors={summary} summaryRef={summaryRef} />

        <TextField
          id={fieldIds.order}
          label="Order number"
          hint="For example, A1043"
          value={form.order}
          onChange={(e) => setForm({ ...form, order: e.target.value })}
          error={errors.order}
        />
        <TextField
          id={fieldIds.email}
          label="Email address"
          hint="The one you used when you ordered."
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          error={errors.email}
        />
        <button
          type="submit"
          className="min-h-12.5 cursor-pointer rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
        >
          Track order
        </button>

        <p
          role="status"
          className="rounded-lg bg-action-subtle p-4 font-semibold text-content empty:hidden"
        >
          {result}
        </p>
      </form>
    </PageShell>
  )
}

export default TrackOrderPage
