import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import PageShell from '../../components/layout/PageShell'
import { TextField, ErrorSummary } from '../../components/forms/FormFields'
import { checkEmail } from '../../utils/checkEmail'
import { updateUser } from '../../store/accountSlice'

const fieldIds = { name: 'details-name', email: 'details-email', phone: 'details-phone' }

function DetailsPage() {
  const user = useSelector((state) => state.account.user)
  const dispatch = useDispatch()

  const [form, setForm] = useState({ name: user.name, email: user.email, phone: user.phone ?? '' })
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
      name: form.name.trim() ? '' : 'Enter your full name',
      email: checkEmail(form.email),
    }
    setErrors(found)
    if (Object.values(found).some(Boolean)) {
      setAttempt((n) => n + 1)
      return
    }
    dispatch(
      updateUser({ name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() }),
    )
    setMessage('Your details are saved.')
  }

  const summary = Object.entries(errors)
    .filter(([, text]) => text)
    .map(([field, text]) => ({ id: fieldIds[field], message: text }))

  return (
    <PageShell
      title="Personal details"
      intro="Change your name, email or phone number."
      width="max-w-160"
      crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Your account', to: '/account' },
        { label: 'Personal details' },
      ]}
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 md:p-10"
      >
        <ErrorSummary errors={summary} summaryRef={summaryRef} />

        <TextField
          id={fieldIds.name}
          label="Full name"
          autoComplete="name"
          value={form.name}
          onChange={(e) => update('name', e.target.value)}
          error={errors.name}
        />
        <TextField
          id={fieldIds.email}
          label="Email address"
          hint="We send order updates here."
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={(e) => update('email', e.target.value)}
          error={errors.email}
        />
        <TextField
          id={fieldIds.phone}
          label="Phone number (optional)"
          hint="Only used if there is a problem with a delivery."
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={(e) => update('phone', e.target.value)}
        />

        <button
          type="submit"
          className="min-h-12.5 cursor-pointer rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
        >
          Save details
        </button>

        <p
          role="status"
          className="rounded-lg bg-action-subtle p-4 font-semibold text-content empty:hidden"
        >
          {message}
        </p>

        <p className="text-content">
          To change your password, use “Forgot your password?” next time you sign in, or{' '}
          <Link to="/support" className="text-action underline">
            contact us
          </Link>
          .
        </p>
      </form>
    </PageShell>
  )
}

export default DetailsPage
