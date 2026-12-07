import { useState } from 'react'

function NewsLetter() {
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()

    // no backend yet
    setMessage(`Thank you. We will send the next newsletter to ${email}.`)
    setEmail('')
  }

  return (
    <section
      aria-labelledby="newsletter-heading"
      className="bg-surface px-5 py-10 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))] md:py-20"
    >
      <div className="mx-auto max-w-130 text-center">
        <p className="text-xs font-semibold uppercase tracking-wider text-action">Newsletter</p>

        <h2 id="newsletter-heading" className="mt-2 font-display text-2xl font-bold text-content">
          Stay informed with AblePath
        </h2>

        <p className="mt-2 text-content-muted">
          Guides, new products and practical tips. Once a month, never more.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mx-auto mt-8 flex max-w-110 flex-col">
        <label htmlFor="newsletter-email" className="text-sm font-medium text-content">
          Email address
        </label>

        <input
          id="newsletter-email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value)
            setMessage('')
          }}
          placeholder="you@example.com"
          aria-describedby="newsletter-note"
          className={`mt-2 min-h-12 rounded-lg border border-line-strong bg-surface px-3.5 text-content placeholder:text-content-muted`}
          required
        />

        <button
          type="submit"
          className={`mt-3 min-h-12 rounded-lg bg-action px-6 font-semibold text-content-on-action transition hover:bg-action-hover`}
        >
          Subscribe
        </button>

        <p id="newsletter-note" className="mt-2 text-center text-sm text-content-muted">
          We will not share your address. Unsubscribe any time.
        </p>

        {/* keep it rendered so the message gets announced */}
        <p role="status" className="mt-4 text-center font-semibold text-success empty:hidden">
          {message}
        </p>
      </form>
    </section>
  )
}

export default NewsLetter
