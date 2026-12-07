import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import BreadCrumbs from '../../components/ui/BreadCrumbs'
import { TextField, PasswordField, ErrorSummary } from '../../components/forms/FormFields'
import { checkEmail } from '../../utils/checkEmail'
import { signIn } from '../../store/accountSlice'

const fieldIds = { name: 'create-name', email: 'create-email', password: 'create-password' }

function CreateAccountPage() {
  const user = useSelector((state) => state.account.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [form, setForm] = useState({ name: '', email: '', password: '', guides: false })
  const [errors, setErrors] = useState({})
  const [attempt, setAttempt] = useState(0)

  const summaryRef = useRef(null)

  useEffect(() => {
    if (attempt > 0) summaryRef.current?.focus()
  }, [attempt])

  if (user) return <Navigate to="/account" replace />

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = {
      name: form.name.trim() ? '' : 'Enter your full name',
      email: checkEmail(form.email),
      password: form.password.length >= 8 ? '' : 'Your password needs at least 8 characters',
    }
    setErrors(found)

    if (Object.values(found).some(Boolean)) {
      setAttempt((n) => n + 1)
      return
    }

    dispatch(signIn({ name: form.name.trim(), email: form.email.trim() }))
    navigate('/account')
  }

  const summary = Object.entries(errors)
    .filter(([, text]) => text)
    .map(([field, text]) => ({ id: fieldIds[field], message: text }))

  return (
    <div className="bg-surface-subtle px-5 pt-8 pb-16 md:pb-24">
      <title>Create an account – AblePath</title>
      <div className="mx-auto flex max-w-250 flex-col gap-6">
        <BreadCrumbs items={[{ label: 'Home', to: '/' }, { label: 'Create an account' }]} />

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto flex w-full max-w-160 flex-col gap-6 rounded-2xl border border-line bg-surface p-6 md:p-10"
        >
          <div className="flex flex-col gap-2">
            <h1 className="font-display text-4xl font-bold text-content">Create an account</h1>
            <p className="text-content-muted">
              It takes about a minute. All fields are required unless marked optional.
            </p>
          </div>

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

          <PasswordField
            id={fieldIds.password}
            label="Create a password"
            hint="At least 8 characters. Using a password manager is fine, and you can paste."
            autoComplete="new-password"
            value={form.password}
            onChange={(e) => update('password', e.target.value)}
            error={errors.password}
          />

          <label className="flex cursor-pointer items-start gap-3 py-1 text-content">
            <input
              type="checkbox"
              checked={form.guides}
              onChange={(e) => update('guides', e.target.checked)}
              className="mt-0.5 size-5.5 shrink-0 cursor-pointer accent-action"
            />
            Email me helpful guides, about once a month (optional)
          </label>

          <button
            type="submit"
            className="min-h-12.5 cursor-pointer rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
          >
            Create account
          </button>

          <p className="text-content">
            Already have an account?{' '}
            <Link to="/account/sign-in" className="inline-block py-2.5 text-action underline">
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}

export default CreateAccountPage
