import { useState } from 'react'

const inputClass = 'h-13 w-full rounded-lg border-[1.5px] bg-surface pl-4 text-content'

export function TextField({ id, label, hint, error, ...inputProps }) {
  const hintId = hint ? `${id}-hint` : null
  const errorId = error ? `${id}-error` : null

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-semibold text-content">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-content-muted">
          {hint}
        </p>
      )}
      {error && <FieldError id={errorId}>{error}</FieldError>}
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
        className={`${inputClass} pr-4 ${error ? 'border-error' : 'border-line-strong'}`}
        {...inputProps}
      />
    </div>
  )
}

export function PasswordField({ id, label, hint, error, children, ...inputProps }) {
  const [visible, setVisible] = useState(false)
  const hintId = hint ? `${id}-hint` : null
  const errorId = error ? `${id}-error` : null

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="font-semibold text-content">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-content-muted">
          {hint}
        </p>
      )}
      {error && <FieldError id={errorId}>{error}</FieldError>}
      <div className="relative">
        <input
          id={id}
          type={visible ? 'text' : 'password'}
          aria-invalid={error ? true : undefined}
          aria-describedby={[hintId, errorId].filter(Boolean).join(' ') || undefined}
          className={`${inputClass} pr-20 ${error ? 'border-error' : 'border-line-strong'}`}
          {...inputProps}
        />
        <button
          type="button"
          aria-pressed={visible}
          onClick={() => setVisible((v) => !v)}
          className="absolute top-1/2 right-1.5 -translate-y-1/2 cursor-pointer rounded-md px-3 py-2.5 text-sm font-semibold text-action hover:bg-action-subtle"
        >
          {visible ? 'Hide' : 'Show'}
          <span className="sr-only"> password</span>
        </button>
      </div>
      {children}
    </div>
  )
}

function FieldError({ id, children }) {
  return (
    <p id={id} className="font-semibold text-error">
      <span className="sr-only">Error: </span>
      {children}
    </p>
  )
}

export function ErrorSummary({ errors, summaryRef }) {
  if (errors.length === 0) return null

  function goToField(event, id) {
    event.preventDefault()
    document.getElementById(id)?.focus()
  }

  return (
    <div
      ref={summaryRef}
      tabIndex={-1}
      aria-labelledby="error-summary-title"
      className="rounded-lg border-2 border-error bg-surface p-4"
    >
      <h2 id="error-summary-title" className="font-display text-lg font-bold text-content">
        There is a problem
      </h2>
      <ul className="mt-2 flex flex-col gap-1">
        {errors.map((error) => (
          <li key={error.id}>
            <a
              href={`#${error.id}`}
              onClick={(event) => goToField(event, error.id)}
              className="font-semibold text-error underline"
            >
              {error.message}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
