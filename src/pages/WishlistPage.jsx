import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import PageShell from '../components/layout/PageShell'
import ProductCard from '../components/cards/ProductCard'
import products from '../data/product.json'
import { toggleWishlist } from '../store/wishlistSlice'

function WishlistPage() {
  const ids = useSelector((state) => state.wishlist.ids)
  const dispatch = useDispatch()
  const [message, setMessage] = useState('')
  const countRef = useRef(null)

  const saved = ids.map((id) => products.find((p) => p.id === id)).filter(Boolean)

  // the button is gone after removing, so focus the heading
  function remove(product) {
    dispatch(toggleWishlist(product.id))
    setMessage(`Removed ${product.name} from your wishlist.`)
    countRef.current?.focus()
  }

  return (
    <PageShell
      title="Your wishlist"
      intro="Products you saved to look at again. They stay here on this device until you remove them."
    >
      <p role="status" className="font-semibold text-success empty:hidden">
        {message}
      </p>

      <section aria-labelledby="wishlist-count" className="flex flex-col gap-6">
        <h2
          id="wishlist-count"
          ref={countRef}
          tabIndex={-1}
          className="font-display text-2xl font-bold text-content"
        >
          {saved.length === 0
            ? 'Nothing saved yet'
            : `${saved.length} saved ${saved.length === 1 ? 'product' : 'products'}`}
        </h2>

        {saved.length === 0 ? (
          <div className="flex flex-col items-start gap-4 rounded-2xl border border-line bg-surface p-6 md:p-10">
            <p className="text-content-muted">
              Use "Save to wishlist" on any product page to keep it here.
            </p>
            <Link
              to="/#shop-by-need"
              className="flex min-h-12 items-center rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
            >
              Browse products
            </Link>
          </div>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {saved.map((product) => (
              <li key={product.id} className="flex flex-col gap-3">
                <ProductCard product={product} />
                <button
                  type="button"
                  onClick={() => remove(product)}
                  className="min-h-12 cursor-pointer rounded-lg border-[1.5px] border-line-strong bg-surface px-4 font-semibold text-content hover:bg-surface-subtle"
                >
                  Remove<span className="sr-only"> {product.name}</span> from wishlist
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </PageShell>
  )
}

export default WishlistPage
