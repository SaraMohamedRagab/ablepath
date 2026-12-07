import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FiCheckCircle } from 'react-icons/fi'
import BreadCrumbs from '../components/ui/BreadCrumbs'
import finder from '../data/finder.json'
import { addItems, openDrawer } from '../store/cartSlice.js'
import { findProducts } from '../utils/findProducts.js'
import { productSlug } from '../utils/productSlug.js'

// "I mostly read" stays "I", only the first letter changes
const lowerFirst = (text) => text.charAt(0).toLowerCase() + text.slice(1)

const emptyAnswers = { need: '', ownWords: '', details: [], hands: [], budget: 'any' }

function FinderPage() {
  const [step, setStep] = useState(1)
  const [answers, setAnswers] = useState(emptyAnswers)
  const [error, setError] = useState('')

  const headingRef = useRef(null)
  const errorRef = useRef(null)
  const firstRender = useRef(true)

  const need = finder.needs.find((n) => n.id === answers.need)

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    headingRef.current?.focus()
  }, [step])

  useEffect(() => {
    if (error) errorRef.current?.focus()
  }, [error])

  function update(field, value) {
    setAnswers((current) => ({ ...current, [field]: value }))
    setError('')
  }

  function toggle(field, id) {
    const list = answers[field]
    update(field, list.includes(id) ? list.filter((x) => x !== id) : [...list, id])
  }

  function chooseNeed(id) {
    setAnswers((current) => ({
      ...current,
      need: id,
      details: id === current.need ? current.details : [],
    }))
    setError('')
  }

  function goTo(nextStep) {
    setError('')
    setStep(nextStep)
  }

  function next() {
    if (step === 1 && !answers.need) return setError('Choose one option to continue.')
    if (step === 2 && answers.details.length === 0)
      return setError('Choose at least one option to continue.')
    goTo(step === 3 ? 'results' : step + 1)
  }

  function startAgain() {
    setAnswers(emptyAnswers)
    goTo(1)
  }

  return (
    <div className="bg-surface-subtle px-5 pt-6 pb-16 md:pb-24">
      <title>
        {`${step === 'results' ? 'Your suggestions' : `Step ${step} of 3`} – Find what fits you – AblePath`}
      </title>
      <div className="mx-auto max-w-2xl">
        <BreadCrumbs items={[{ label: 'Home', to: '/' }, { label: 'Find what fits you' }]} />

        {step !== 'results' && (
          <div className="mt-6">
            <p aria-hidden="true" className="text-sm font-semibold text-content-muted">
              Step {step} of 3
            </p>
            <div aria-hidden="true" className="mt-2 grid grid-cols-3 gap-1.5">
              {[1, 2, 3].map((n) => (
                <span
                  key={n}
                  className={`h-1.5 rounded-full ${n <= step ? 'bg-action' : 'bg-line'}`}
                />
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 rounded-2xl border border-line bg-surface p-6 md:p-8">
          {error && (
            <p
              ref={errorRef}
              tabIndex={-1}
              className="mb-6 rounded-lg border-2 border-error bg-surface p-4 font-semibold text-error"
            >
              {error}
            </p>
          )}

          {step === 1 && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                next()
              }}
            >
              <StepHeading headingRef={headingRef} step={1}>
                What do you want to make easier?
              </StepHeading>
              <fieldset className="mt-6">
                <legend className="text-content-muted">Choose one. You can change it later.</legend>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {finder.needs.map((option) => (
                    <OptionCard
                      key={option.id}
                      type="radio"
                      name="need"
                      label={option.label}
                      hint={option.hint}
                      checked={answers.need === option.id}
                      onChange={() => chooseNeed(option.id)}
                    />
                  ))}
                </div>
              </fieldset>

              <label htmlFor="own-words" className="mt-6 block font-semibold text-content">
                Or describe it in your own words (optional)
              </label>
              <textarea
                id="own-words"
                rows={3}
                value={answers.ownWords}
                onChange={(e) => update('ownWords', e.target.value)}
                placeholder="For example: I struggle to read the small print on my medicine."
                className="mt-2 w-full rounded-lg border border-line-strong bg-surface p-3 text-content placeholder:text-content-muted"
              />

              <StepButtons />
            </form>
          )}

          {step === 2 && need && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                next()
              }}
            >
              <StepHeading headingRef={headingRef} step={2}>
                {need.question}
              </StepHeading>
              <fieldset className="mt-6">
                <legend className="text-content-muted">Choose all that apply.</legend>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {need.details.map((option) => (
                    <OptionCard
                      key={option.id}
                      type="checkbox"
                      label={option.label}
                      checked={answers.details.includes(option.id)}
                      onChange={() => toggle('details', option.id)}
                    />
                  ))}
                </div>
              </fieldset>

              <StepButtons onBack={() => goTo(1)} />
            </form>
          )}

          {step === 3 && (
            <form
              onSubmit={(e) => {
                e.preventDefault()
                next()
              }}
            >
              <StepHeading headingRef={headingRef} step={3}>
                Anything else we should know?
              </StepHeading>
              <p className="mt-2 text-content-muted">
                Optional. This helps us suggest products that suit your hands and budget.
              </p>

              <fieldset className="mt-6">
                <legend className="font-semibold text-content">
                  About your hands (choose any)
                </legend>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {finder.hands.map((option) => (
                    <OptionCard
                      key={option.id}
                      type="checkbox"
                      label={option.label}
                      checked={answers.hands.includes(option.id)}
                      onChange={() => toggle('hands', option.id)}
                    />
                  ))}
                </div>
              </fieldset>

              <fieldset className="mt-6">
                <legend className="font-semibold text-content">Budget</legend>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {finder.budgets.map((option) => (
                    <OptionCard
                      key={option.id}
                      type="radio"
                      name="budget"
                      label={option.label}
                      checked={answers.budget === option.id}
                      onChange={() => update('budget', option.id)}
                    />
                  ))}
                </div>
              </fieldset>

              <StepButtons
                onBack={() => goTo(2)}
                nextLabel="See my suggestions"
                onSkip={() => goTo('results')}
              />
            </form>
          )}

          {step === 'results' && (
            <Results
              answers={answers}
              headingRef={headingRef}
              onChange={() => goTo(1)}
              onStartAgain={startAgain}
            />
          )}

          {step !== 'results' && (
            <p className="mt-6 text-content-muted">
              Prefer to talk to someone? Call{' '}
              <span className="font-semibold text-content">1-800-555-0123</span>
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

function StepHeading({ headingRef, step, children }) {
  return (
    <h1
      ref={headingRef}
      tabIndex={-1}
      className="font-display text-2xl font-bold text-content md:text-3xl"
    >
      <span className="sr-only">Step {step} of 3: </span>
      {children}
    </h1>
  )
}

function OptionCard({ type, name, label, hint, checked, onChange }) {
  return (
    <label
      className={`flex h-full cursor-pointer items-center gap-3 rounded-lg p-4 ${
        checked
          ? 'border-2 border-action bg-action-subtle'
          : 'border border-line-strong bg-surface hover:bg-surface-subtle'
      }`}
    >
      <input
        type={type}
        name={name}
        value={label}
        checked={checked}
        onChange={onChange}
        className="size-5 shrink-0 accent-action"
      />
      <span>
        <span className="block font-semibold text-content">{label}</span>
        {hint && <span className="block text-sm text-content-muted">{hint}</span>}
      </span>
    </label>
  )
}

function StepButtons({ onBack, nextLabel = 'Continue', onSkip }) {
  return (
    <div className="mt-8 flex flex-wrap items-center gap-4">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          className="h-12 cursor-pointer rounded-lg border-2 border-action px-5 font-semibold text-action hover:bg-action-subtle"
        >
          Back
        </button>
      )}
      <div className="ml-auto flex flex-wrap items-center gap-4">
        {onSkip && (
          <button
            type="button"
            onClick={onSkip}
            className="cursor-pointer font-semibold text-action underline"
          >
            Skip this step
          </button>
        )}
        <button
          type="submit"
          className="h-12 cursor-pointer rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
        >
          {nextLabel}
        </button>
      </div>
    </div>
  )
}

function Results({ answers, headingRef, onChange, onStartAgain }) {
  const dispatch = useDispatch()
  const results = findProducts(answers)

  const need = finder.needs.find((n) => n.id === answers.need)
  const details = need.details
    .filter((d) => answers.details.includes(d.id))
    .map((d) => lowerFirst(d.label))
  const hands = finder.hands.filter((h) => answers.hands.includes(h.id)).map((h) => h.summary)
  const budget = finder.budgets.find((b) => b.id === answers.budget).summary
  const summary = [`${lowerFirst(need.label)}: ${details.join(', ')}`, ...hands, budget]
    .filter(Boolean)
    .join(' · ')

  return (
    <>
      <h1
        ref={headingRef}
        tabIndex={-1}
        className="font-display text-2xl font-bold text-content md:text-3xl"
      >
        Here is what we suggest
      </h1>
      <p className="mt-2 text-content-muted">You told us: {summary}.</p>
      <button
        type="button"
        onClick={onChange}
        className="mt-1 cursor-pointer text-action underline"
      >
        Change my answers
      </button>

      {results.length > 0 ? (
        <ol className="mt-6 flex flex-col gap-4">
          {results.map(({ product, reasons }, index) => (
            <li
              key={product.id}
              className={`flex flex-col gap-4 rounded-xl p-4 sm:flex-row ${
                index === 0 ? 'border-2 border-action' : 'border border-line'
              }`}
            >
              <img
                src={product.image}
                alt=""
                className="aspect-square w-full shrink-0 self-start rounded-lg bg-surface-subtle object-cover sm:w-28"
              />
              <div className="flex-1">
                {index === 0 && (
                  <p className="mb-2 inline-block rounded bg-action px-2 py-0.5 text-xs font-semibold text-content-on-action">
                    Best match
                  </p>
                )}
                <div className="flex items-start justify-between gap-4">
                  <h2 className="font-display text-lg font-bold text-content">{product.name}</h2>
                  <p className="font-bold text-content">${product.price.toFixed(2)}</p>
                </div>

                <h3 className="mt-2 text-sm font-semibold text-content">Why this fits you</h3>
                <ul className="mt-2 flex flex-col gap-1.5 text-sm text-content">
                  {reasons.map((reason) => (
                    <li key={reason} className="flex gap-2">
                      <FiCheckCircle
                        className="mt-0.5 size-4 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      {reason}
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-3">
                  <Link
                    to={`/products/${productSlug(product)}`}
                    className="flex h-11 items-center rounded-lg border-2 border-action px-4 font-semibold text-action hover:bg-action-subtle"
                  >
                    View product<span className="sr-only">: {product.name}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      dispatch(addItems(product))
                      dispatch(openDrawer())
                    }}
                    className="h-11 cursor-pointer rounded-lg bg-action px-4 font-semibold text-content-on-action hover:bg-action-hover"
                  >
                    Add to cart<span className="sr-only">: {product.name}</span>
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ol>
      ) : (
        <p className="mt-6 rounded-xl border border-line p-4 text-content">
          We don't have a product that matches these answers yet.
        </p>
      )}

      <div className="mt-6 rounded-xl bg-surface-subtle p-5">
        <h2 className="font-display text-lg font-bold text-content">
          {results.length > 0 ? 'Not quite right?' : 'Let us help you'}
        </h2>
        <p className="mt-1 text-content">
          Call us at <span className="font-semibold">1-800-555-0123</span> and a real person will
          help, or{' '}
          <button
            type="button"
            onClick={onStartAgain}
            className="cursor-pointer text-action underline"
          >
            start again
          </button>
          .
        </p>
      </div>
    </>
  )
}

export default FinderPage
