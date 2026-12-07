import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import PageShell from '../components/layout/PageShell'
import { TextField, ErrorSummary } from '../components/forms/FormFields'
import { checkEmail } from '../utils/checkEmail'
import { clearCart } from '../store/cartSlice'

const FREE_SHIPPING_FROM = 75
const SHIPPING = 5.99

const fieldIds = {
  email: 'checkout-email',
  name: 'checkout-name',
  line1: 'checkout-line1',
  city: 'checkout-city',
  zip: 'checkout-zip',
  card: 'checkout-card',
  expiry: 'checkout-expiry',
  cvc: 'checkout-cvc',
}

function money(amount) {
  return `$${amount.toFixed(2)}`
}

function checkExpiry(value) {
  const match = /^(\d{2})\s*\/\s*(\d{2})$/.exec(value.trim())
  if (!match || match[1] < 1 || match[1] > 12) return 'Enter the expiry date like 08/28'
  const now = new Date()
  const year = now.getFullYear() % 100
  const month = now.getMonth() + 1
  const [expMonth, expYear] = [Number(match[1]), Number(match[2])]
  if (expYear < year || (expYear === year && expMonth < month)) return 'This card has expired'
  return ''
}

function CheckoutPage() {
  const cartItems = useSelector((state) => state.cart.items)
  const user = useSelector((state) => state.account.user)
  const dispatch = useDispatch()

  const [form, setForm] = useState({
    email: user?.email ?? '',
    name: user?.name ?? '',
    line1: user?.address?.line1 ?? '',
    line2: user?.address?.line2 ?? '',
    city: user?.address?.city ?? '',
    zip: user?.address?.zip ?? '',
    card: '',
    expiry: '',
    cvc: '',
  })
  const [errors, setErrors] = useState({})
  const [attempt, setAttempt] = useState(0)
  const [order, setOrder] = useState(null)
  const summaryRef = useRef(null)

  useEffect(() => {
    if (attempt > 0) summaryRef.current?.focus()
  }, [attempt])

  // same url after ordering, so PageChange won't move focus for us
  useEffect(() => {
    if (!order) return
    window.scrollTo(0, 0)
    const heading = document.querySelector('main h1')
    heading?.setAttribute('tabindex', '-1')
    heading?.focus({ preventScroll: true })
  }, [order])

  if (order) return <OrderPlaced order={order} />

  if (cartItems.length === 0) {
    return (
      <PageShell title="Checkout" width="max-w-160">
        <div className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-surface p-6 md:p-10">
          <h2 className="font-display text-2xl font-bold text-content">Your cart is empty</h2>
          <p className="text-content">
            Add something to your cart first, then come back here to pay.
          </p>
          <Link
            to="/#shop-by-need"
            className="inline-flex min-h-12 items-center rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
          >
            Shop by need
          </Link>
        </div>
      </PageShell>
    )
  }

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)
  const shipping = subtotal >= FREE_SHIPPING_FROM ? 0 : SHIPPING
  const total = subtotal + shipping

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    const cardDigits = form.card.replace(/[\s-]/g, '')
    const found = {
      email: checkEmail(form.email),
      name: form.name.trim() ? '' : 'Enter the name of the person receiving the order',
      line1: form.line1.trim() ? '' : 'Enter the first line of the address',
      city: form.city.trim() ? '' : 'Enter the town or city',
      zip: /^\d{5}(-\d{4})?$/.test(form.zip.trim()) ? '' : 'Enter a ZIP code like 12345',
      card: /^\d{13,19}$/.test(cardDigits)
        ? ''
        : 'Enter the card number, the long number on the front of the card',
      expiry: checkExpiry(form.expiry),
      cvc: /^\d{3,4}$/.test(form.cvc.trim()) ? '' : 'Enter the security code, 3 or 4 digits',
    }
    setErrors(found)
    if (Object.values(found).some(Boolean)) {
      setAttempt((n) => n + 1)
      return
    }

    setOrder({
      number: 'A1044',
      email: form.email.trim(),
      firstName: form.name.trim().split(' ')[0],
      items: cartItems,
      total,
    })
    dispatch(clearCart())
  }

  const summary = Object.entries(errors)
    .filter(([, text]) => text)
    .map(([field, text]) => ({ id: fieldIds[field], message: text }))

  const legendClass = 'mb-5 font-display text-2xl font-bold text-content'

  return (
    <PageShell
      title="Checkout"
      width="max-w-300"
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Checkout' }]}
    >
      <div className="grid gap-8 lg:grid-cols-[1fr_24rem] lg:items-start">
        <section
          aria-labelledby="order-summary"
          className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 lg:sticky lg:top-6 lg:order-last"
        >
          <h2 id="order-summary" className="font-display text-2xl font-bold text-content">
            Your order
          </h2>
          <ul className="flex flex-col divide-y divide-line">
            {cartItems.map((item) => (
              <li key={item.id} className="flex items-center gap-4 py-3">
                <img
                  src={item.image}
                  alt=""
                  className="size-16 shrink-0 rounded-lg bg-surface-subtle object-cover"
                />
                <span className="flex flex-1 flex-col">
                  <span className="font-semibold text-content">{item.name}</span>
                  <span className="text-sm text-content-muted">Quantity {item.quantity}</span>
                </span>
                <span className="font-semibold text-content">
                  {money(item.price * item.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="flex flex-col gap-2 border-t border-line pt-4 text-content">
            <div className="flex justify-between">
              <dt>Subtotal</dt>
              <dd>{money(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Shipping</dt>
              <dd>{shipping === 0 ? 'Free' : money(shipping)}</dd>
            </div>
            <div className="flex justify-between text-xl font-bold">
              <dt>Total</dt>
              <dd>{money(total)}</dd>
            </div>
          </dl>
          {shipping > 0 && (
            <p className="text-sm text-content-muted">
              Spend {money(FREE_SHIPPING_FROM - subtotal)} more for free shipping.
            </p>
          )}
        </section>

        <form
          onSubmit={handleSubmit}
          noValidate
          aria-label="Checkout"
          className="flex flex-col gap-8 rounded-2xl border border-line bg-surface p-6 md:p-10"
        >
          <ErrorSummary errors={summary} summaryRef={summaryRef} />

          <fieldset className="flex flex-col gap-6">
            <legend className={legendClass}>Contact</legend>
            <TextField
              id={fieldIds.email}
              label="Email address"
              hint="We send the order confirmation and delivery updates here."
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => update('email', e.target.value)}
              error={errors.email}
            />
          </fieldset>

          <fieldset className="flex flex-col gap-6">
            <legend className={legendClass}>Delivery address</legend>
            <TextField
              id={fieldIds.name}
              label="Full name"
              autoComplete="name"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              error={errors.name}
            />
            <TextField
              id={fieldIds.line1}
              label="Address line 1"
              autoComplete="address-line1"
              value={form.line1}
              onChange={(e) => update('line1', e.target.value)}
              error={errors.line1}
            />
            <TextField
              id="checkout-line2"
              label="Address line 2 (optional)"
              autoComplete="address-line2"
              value={form.line2}
              onChange={(e) => update('line2', e.target.value)}
            />
            <div className="grid gap-6 sm:grid-cols-2">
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
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-6">
            <legend className={legendClass}>Payment</legend>
            <p className="rounded-lg bg-action-subtle p-4 text-content">
              <strong>This is a demo shop.</strong> No payment is taken and card details are not
              saved or sent anywhere. You can use the test number 4242 4242 4242 4242.
            </p>
            <TextField
              id={fieldIds.card}
              label="Card number"
              autoComplete="cc-number"
              inputMode="numeric"
              value={form.card}
              onChange={(e) => update('card', e.target.value)}
              error={errors.card}
            />
            <div className="grid gap-6 sm:grid-cols-2">
              <TextField
                id={fieldIds.expiry}
                label="Expiry date"
                hint="Month and year, like 08/28"
                autoComplete="cc-exp"
                inputMode="numeric"
                value={form.expiry}
                onChange={(e) => update('expiry', e.target.value)}
                error={errors.expiry}
              />
              <TextField
                id={fieldIds.cvc}
                label="Security code"
                hint="The last 3 digits on the back"
                autoComplete="cc-csc"
                inputMode="numeric"
                value={form.cvc}
                onChange={(e) => update('cvc', e.target.value)}
                error={errors.cvc}
              />
            </div>
          </fieldset>

          <button
            type="submit"
            className="min-h-13 cursor-pointer rounded-lg bg-action px-6 text-lg font-bold text-content-on-action hover:bg-action-hover"
          >
            Place order, {money(total)}
          </button>
        </form>
      </div>
    </PageShell>
  )
}

function OrderPlaced({ order }) {
  return (
    <PageShell
      title="Order placed"
      width="max-w-160"
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Order placed' }]}
    >
      <div className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-6 md:p-10">
        <p className="text-lg text-content">
          Thank you{order.firstName ? `, ${order.firstName}` : ''}. Your order number is{' '}
          <strong>{order.number}</strong>. We have sent a confirmation to {order.email}.
        </p>
        <p className="text-content">It should arrive in 3 to 5 business days.</p>

        <h2 className="font-display text-xl font-bold text-content">What you ordered</h2>
        <ul className="flex flex-col gap-2 text-content">
          {order.items.map((item) => (
            <li key={item.id}>
              {item.quantity} × {item.name}
            </li>
          ))}
        </ul>
        <p className="font-bold text-content">Order total: {money(order.total)}</p>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex min-h-12 items-center rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
          >
            Continue shopping
          </Link>
          <Link
            to="/support"
            className="inline-flex min-h-12 items-center rounded-lg border-[1.5px] border-action bg-surface px-6 font-semibold text-action hover:bg-action-subtle"
          >
            Questions? Contact us
          </Link>
        </div>
      </div>
    </PageShell>
  )
}

export default CheckoutPage
