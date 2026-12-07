import { useEffect, useRef } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import QuantityControl from '../ui/QuantityControl.jsx'

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'

// where focus was before the drawer opened, so it can go back there
let lastFocused = null
let lastFocusedParent = null
document.addEventListener('focusin', (event) => {
  if (!event.target.closest('#cart-drawer')) {
    lastFocused = event.target
    lastFocusedParent = event.target.parentElement
  }
})

function CartDrawer({ isOpen, onClose }) {
  const cartItems = useSelector((state) => state.cart.items)
  const closeButtonRef = useRef(null)
  const drawerRef = useRef(null)
  const overlayRef = useRef(null)

  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0)

  const subtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0)

  // make the rest of the page inert while the drawer is open
  useEffect(() => {
    if (!isOpen) return

    const opener = lastFocused
    const openerParent = lastFocusedParent

    const inerted = []
    for (let node = drawerRef.current; node && node !== document.body; node = node.parentElement) {
      for (const sibling of node.parentElement.children) {
        if (sibling !== node && sibling !== overlayRef.current && !sibling.inert) {
          sibling.inert = true
          inerted.push(sibling)
        }
      }
    }

    closeButtonRef.current?.focus()

    return () => {
      inerted.forEach((el) => (el.inert = false))

      const cartButton = [...document.querySelectorAll('[aria-controls="cart-drawer"]')].find(
        (el) => el.getClientRects().length,
      )
      const target =
        (opener?.isConnected && opener) ||
        (openerParent?.isConnected && [...openerParent.querySelectorAll(FOCUSABLE)].at(-1)) ||
        cartButton
      target?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [isOpen, onClose])

  return (
    <>
      {/* Dark page overlay */}
      <div
        ref={overlayRef}
        onClick={onClose}
        aria-hidden="true"
        className={`
          fixed inset-0 z-40 bg-black/50
          transition-opacity duration-300
          ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}
        `}
      />

      {/* Cart drawer */}
      <div
        ref={drawerRef}
        id="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
        aria-hidden={!isOpen}
        className={`
          fixed right-0 top-0 z-50
          flex h-screen w-full max-w-lg flex-col
          bg-surface shadow-2xl
          transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
      >
        {/* Header */}
        <div className="flex shrink-0 items-center justify-between border-b border-line px-5 py-4">
          <div>
            <h2 id="cart-title" className="text-2xl font-bold text-content">
              Shopping Cart
            </h2>

            <p aria-live="polite" className="mt-1 text-sm text-content-muted">
              {totalQuantity === 0
                ? 'No items'
                : `${totalQuantity} ${totalQuantity === 1 ? 'item' : 'items'}`}
            </p>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close shopping cart"
            className="
              flex min-h-11 min-w-11 items-center justify-center
              rounded-lg text-3xl leading-none text-content
              transition-colors
              hover:bg-surface-subtle hover:text-content
            "
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        {/* Scrollable cart content */}
        <div className="flex-1 overflow-y-auto">
          {cartItems.length === 0 ? (
            <div className="flex min-h-full flex-col items-center justify-center px-6 py-12 text-center">
              <div aria-hidden="true" className="mb-5 text-6xl">
                🛒
              </div>

              <h3 className="text-2xl font-bold text-content">Your cart is empty</h3>

              <p className="mt-3 max-w-sm text-base leading-relaxed text-content-muted">
                Browse our accessible products and find something that can make everyday life
                easier.
              </p>

              <button
                type="button"
                onClick={onClose}
                className="
                  mt-7 min-h-12 rounded-lg bg-action
                  px-6 py-3 text-base font-semibold text-content-on-action
                  transition-colors hover:bg-action-hover
                "
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <div>
              {cartItems.map((item) => (
                <article key={item.id} className="border-b border-line p-5">
                  <div className="flex gap-4">
                    <img
                      src={item.image}
                      alt=""
                      className="
                        h-24 w-24 shrink-0 rounded-lg
                        border border-line bg-surface
                        object-contain p-1
                      "
                    />

                    <div className="min-w-0 flex-1">
                      <h3 className="text-base font-bold leading-snug text-content">
                        {item.name ?? item.title}
                      </h3>

                      <p className="mt-2 text-lg font-bold text-content">
                        ${Number(item.price).toFixed(2)}
                      </p>

                      <div className="mt-4">
                        <QuantityControl
                          item={item}
                          onRemoved={() => closeButtonRef.current?.focus()}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-4">
                    <p className="text-sm text-content-muted">Item total</p>

                    <p className="font-bold text-content">
                      ${(Number(item.price) * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </article>
              ))}

              <div className="m-5 rounded-lg bg-action-subtle p-4">
                <p className="font-semibold text-action">Secure and accessible checkout</p>

                <p className="mt-1 text-sm leading-relaxed text-action">
                  Review your products and quantities before continuing to checkout.
                </p>
              </div>
            </div>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="shrink-0 border-t border-line bg-surface p-5 shadow-[0_-4px_12px_rgba(0,0,0,0.08)]">
            <div className="flex items-center justify-between">
              <span className="text-lg font-semibold text-content">Subtotal</span>

              <span className="text-2xl font-bold text-content">${subtotal.toFixed(2)}</span>
            </div>

            <p className="mt-2 text-sm text-content-muted">
              Taxes and shipping are calculated at checkout.
            </p>

            <Link
              to="/checkout"
              onClick={onClose}
              className="
                mt-5 flex min-h-12 w-full items-center
                justify-center rounded-lg bg-action
                px-5 py-3 text-lg font-bold text-content-on-action
                transition-colors hover:bg-action-hover
              "
            >
              Proceed to Checkout
            </Link>

            <button
              type="button"
              onClick={onClose}
              className="
                mt-3 min-h-11 w-full rounded-lg
                px-4 py-2 font-semibold text-action
                underline-offset-4 hover:underline
              "
            >
              ← Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  )
}

export default CartDrawer
