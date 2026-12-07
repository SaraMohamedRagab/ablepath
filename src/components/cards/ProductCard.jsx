import { useEffect, useRef } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { addItems, openDrawer } from '../../store/cartSlice.js'

import { Link } from 'react-router-dom'
import QuantityControl from '../ui/QuantityControl.jsx'
import { productSlug } from '../../utils/productSlug.js'

function ProductCard({ product }) {
  const items = useSelector((state) => state.cart.items)
  const dispatch = useDispatch()

  function handleAddItem(item) {
    dispatch(addItems(item))
  }
  function handleOpenDrawer() {
    dispatch(openDrawer())
  }

  const cartItem = items.find((item) => item.id === product.id)

  // focus Add to cart again after the last one is removed
  const addButtonRef = useRef(null)
  const focusAddButton = useRef(false)

  useEffect(() => {
    if (!cartItem && focusAddButton.current) {
      focusAddButton.current = false
      addButtonRef.current?.focus()
    }
  }, [cartItem])

  return (
    <div className="box-border flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
      <div className="relative w-full aspect-square overflow-hidden bg-surface-subtle">
        <img src={product.image} alt={product.alt} className="w-full h-full object-cover" />
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-col gap-2">
          <h3 className="font-display text-lg font-bold text-content">
            <Link
              to={`/products/${productSlug(product)}`}
              className="hover:text-action hover:underline"
            >
              {product.name}
            </Link>
          </h3>
          <p className="text-content-muted line-clamp-3">{product.description}</p>
        </div>

        {product.tags && (
          <ul className="flex flex-wrap gap-1.5">
            {product.tags.map((tag) => (
              <li
                key={tag}
                className="rounded bg-action-subtle px-2 py-1 text-xs font-medium text-action"
              >
                {tag}
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-col gap-2">
          <p className="flex items-center gap-2 text-sm text-content-muted">
            <span aria-hidden="true" className="tracking-tight">
              <span className="text-rating">{'★'.repeat(Math.floor(product.rating))}</span>
              <span className="text-line-strong">{'★'.repeat(5 - Math.floor(product.rating))}</span>
            </span>
            <span>
              {product.rating} out of 5 <span aria-hidden="true">({product.reviewCount})</span>
              <span className="sr-only">, {product.reviewCount} reviews</span>
            </span>
          </p>

          <p className="text-2xl font-bold text-content">${product.price.toFixed(2)}</p>
        </div>

        {cartItem ? (
          <QuantityControl
            item={cartItem}
            onRemoved={() => {
              focusAddButton.current = true
            }}
          />
        ) : (
          <button
            ref={addButtonRef}
            className="flex h-12 w-full items-center justify-center rounded-lg bg-action px-2 text-base font-semibold whitespace-nowrap text-content-on-action cursor-pointer hover:bg-action-hover mt-auto disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => {
              handleAddItem(product)
              handleOpenDrawer()
            }}
          >
            Add to cart
            <span className="sr-only">, {product.name}</span>
          </button>
        )}
      </div>
    </div>
  )
}

export default ProductCard
