import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import BreadCrumbs from '../../components/ui/BreadCrumbs'
import { TextField, PasswordField, ErrorSummary } from '../../components/forms/FormFields'
import { checkEmail } from '../../utils/checkEmail'
import { signIn } from '../../store/accountSlice'

const fieldIds = { email: 'signin-email', password: 'signin-password' }

// "dean.combs@example.com" -> "Dean Combs"
function nameFromEmail(email) {
  return email
    .split('@')[0]
    .split(/[._-]/)
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(' ')
}

function SignInPage() {
  const user = useSelector((state) => state.account.user)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState({})
  const [attempt, setAttempt] = useState(0)
  const [message, setMessage] = useState('')

  const summaryRef = useRef(null)

  useEffect(() => {
    if (attempt > 0) summaryRef.current?.focus()
  }, [attempt])

  if (user) return <Navigate to="/account" replace />

  function showErrors(found) {
    setErrors(found)
    setMessage('')
    const hasErrors = Object.values(found).some(Boolean)
    if (hasErrors) setAttempt((n) => n + 1)
    return hasErrors
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = {
      email: checkEmail(email),
      password: password ? '' : 'Enter your password',
    }
    if (showErrors(found)) return

    dispatch(signIn({ name: nameFromEmail(email), email: email.trim() }))
    navigate('/account')
  }

  function sendLink(what) {
    if (showErrors({ email: checkEmail(email) })) return
    setMessage(`We sent ${what} to ${email.trim()}. It works for the next 15 minutes.`)
  }

  const summary = Object.entries(errors)
    .filter(([, text]) => text)
    .map(([field, text]) => ({ id: fieldIds[field], message: text }))

  return (
    <div className="bg-surface-subtle px-5 pt-8 pb-16 md:pb-24">
      <title>Sign in – AblePath</title>
      <div className="mx-auto flex max-w-250 flex-col gap-6">
        <BreadCrumbs items={[{ label: 'Home', to: '/' }, { label: 'Sign in' }]} />

        <div className="flex flex-col gap-6 md:flex-row md:items-start">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 md:w-140 md:shrink-0 md:p-10"
          >
            <h1 className="font-display text-4xl font-bold text-content">Sign in</h1>

            <ErrorSummary errors={summary} summaryRef={summaryRef} />

            <p
              role="status"
              className="rounded-lg bg-action-subtle p-4 font-semibold text-content empty:hidden"
            >
              {message}
            </p>

            <TextField
              id={fieldIds.email}
              label="Email address"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              error={errors.email}
            />

            <PasswordField
              id={fieldIds.password}
              label="Password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            >
              <button
                type="button"
                onClick={() => sendLink('a link to reset your password')}
                className="self-start cursor-pointer py-2.5 text-action underline"
              >
                Forgot your password?
              </button>
            </PasswordField>

            <button
              type="submit"
              className="min-h-12.5 cursor-pointer rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
            >
              Sign in
            </button>

            <div aria-hidden="true" className="flex items-center gap-3 text-sm text-content-muted">
              <span className="h-px flex-1 bg-line" />
              or
              <span className="h-px flex-1 bg-line" />
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => sendLink('a sign-in link')}
                aria-describedby="magic-link-note"
                className="min-h-12.5 cursor-pointer rounded-lg border-[1.5px] border-action bg-surface px-6 font-semibold text-action hover:bg-action-subtle"
              >
                Email me a sign-in link
              </button>
              <p id="magic-link-note" className="text-sm text-content-muted">
                No password needed. We send a link to your email that signs you in.
              </p>
            </div>
          </form>

          <section
            aria-labelledby="new-here"
            className="flex flex-1 flex-col gap-6 rounded-2xl bg-action-subtle p-6 md:p-10"
          >
            <h2 id="new-here" className="font-display text-2xl font-bold text-content">
              New to AblePath?
            </h2>
            <p className="text-content">
              You do not need an account to shop. An account lets you track orders, save items, and
              keep your accessibility preferences on any device.
            </p>
            <Link
              to="/account/create"
              className="flex min-h-12.5 items-center justify-center rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
            >
              Create an account
            </Link>
            <Link to="/" className="self-start py-2.5 text-action underline">
              Continue shopping without an account
            </Link>
            <div className="pt-2">
              <p className="font-semibold text-content">Need help signing in?</p>
              <p className="text-content">
                Call <span className="font-semibold">1-800-555-0123</span>, Monday to Friday, 9am to
                5pm.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}

export default SignInPage
