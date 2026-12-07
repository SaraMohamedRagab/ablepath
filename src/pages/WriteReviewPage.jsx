import { useEffect, useRef, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import { TextField, ErrorSummary } from '../components/forms/FormFields'
import NotFoundPage from './NotFoundPage'
import products from '../data/product.json'
import shopByNeed from '../data/shopByNeed.json'
import { productSlug } from '../utils/productSlug'

const fieldIds = {
  rating: 'rating-5',
  title: 'review-title',
  text: 'review-text',
  name: 'review-name',
}

function WriteReviewPage() {
  const { slug } = useParams()
  const product = products.find((item) => productSlug(item) === slug)

  const [form, setForm] = useState({ rating: '', title: '', text: '', name: '' })
  const [errors, setErrors] = useState({})
  const [attempt, setAttempt] = useState(0)
  const [sent, setSent] = useState(false)

  const summaryRef = useRef(null)
  const thanksRef = useRef(null)

  useEffect(() => {
    if (attempt > 0) summaryRef.current?.focus()
  }, [attempt])

  useEffect(() => {
    if (sent) thanksRef.current?.focus()
  }, [sent])

  if (!product) return <NotFoundPage />

  const category = shopByNeed.find((need) => need.id === product.category)
  const productLink = `/products/${slug}`

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const found = {
      rating: form.rating ? '' : 'Choose a star rating',
      title: form.title.trim() ? '' : 'Give your review a title',
      text: form.text.trim().length >= 20 ? '' : 'Write at least 20 characters about the product',
    }
    setErrors(found)
    if (Object.values(found).some(Boolean)) {
      setAttempt((n) => n + 1)
      return
    }
    setSent(true)
  }

  const summary = Object.entries(errors)
    .filter(([, text]) => text)
    .map(([field, text]) => ({ id: fieldIds[field], message: text }))

  return (
    <PageShell
      title={`Review the ${product.name}`}
      intro="Tell other people what it is like to use. Honest reviews help them choose."
      width="max-w-160"
      crumbs={[
        { label: 'Home', to: '/' },
        ...(category ? [{ label: category.label, to: category.link }] : []),
        { label: product.name, to: productLink },
        { label: 'Write a review' },
      ]}
    >
      {sent ? (
        <div className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-surface p-6 md:p-10">
          <h2
            ref={thanksRef}
            tabIndex={-1}
            className="font-display text-2xl font-bold text-content"
          >
            Thank you for your review
          </h2>
          <p className="text-content">
            We read every review before it goes live, usually within two business days.
          </p>
          <Link to={productLink} className="font-semibold text-action underline">
            Back to the {product.name}
          </Link>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-6 rounded-2xl border border-line bg-surface p-6 md:p-10"
        >
          <ErrorSummary errors={summary} summaryRef={summaryRef} />

          <fieldset aria-describedby={errors.rating ? 'rating-error' : undefined}>
            <legend className="font-semibold text-content">Your rating</legend>
            {errors.rating && (
              <p id="rating-error" className="mt-2 font-semibold text-error">
                <span className="sr-only">Error: </span>
                {errors.rating}
              </p>
            )}
            <div className="mt-3 flex flex-wrap gap-2">
              {[5, 4, 3, 2, 1].map((stars) => (
                <label
                  key={stars}
                  className="flex min-h-12 cursor-pointer items-center gap-2 rounded-lg border-[1.5px] border-line-strong px-4 has-checked:border-action has-checked:bg-action-subtle"
                >
                  <input
                    type="radio"
                    id={`rating-${stars}`}
                    name="rating"
                    value={stars}
                    checked={form.rating === String(stars)}
                    onChange={(e) => update('rating', e.target.value)}
                    className="accent-action"
                  />
                  <span aria-hidden="true" className="text-rating">
                    {'★'.repeat(stars)}
                  </span>
                  <span className="text-content">
                    {stars} {stars === 1 ? 'star' : 'stars'}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <TextField
            id={fieldIds.title}
            label="Review title"
            hint='For example, "I can read my own mail again"'
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            error={errors.title}
          />

          <div className="flex flex-col gap-2">
            <label htmlFor={fieldIds.text} className="font-semibold text-content">
              Your review
            </label>
            <p id="review-text-hint" className="text-sm text-content-muted">
              What do you use it for? What works well, and what could be better?
            </p>
            {errors.text && (
              <p id="review-text-error" className="font-semibold text-error">
                <span className="sr-only">Error: </span>
                {errors.text}
              </p>
            )}
            <textarea
              id={fieldIds.text}
              rows={6}
              value={form.text}
              onChange={(e) => update('text', e.target.value)}
              aria-invalid={errors.text ? true : undefined}
              aria-describedby={`review-text-hint${errors.text ? ' review-text-error' : ''}`}
              className={`w-full rounded-lg border-[1.5px] bg-surface p-4 text-content ${errors.text ? 'border-error' : 'border-line-strong'}`}
            />
          </div>

          <TextField
            id={fieldIds.name}
            label="Name to show (optional)"
            hint="Leave it empty to post as “AblePath customer”."
            autoComplete="given-name"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
          />

          <button
            type="submit"
            className="min-h-12.5 cursor-pointer rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
          >
            Send review
          </button>
        </form>
      )}
    </PageShell>
  )
}

export default WriteReviewPage
