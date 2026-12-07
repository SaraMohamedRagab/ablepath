import { useRef, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  FiChevronLeft,
  FiChevronRight,
  FiCheckCircle,
  FiMinusCircle,
  FiHeart,
} from 'react-icons/fi'
import products from '../data/product.json'
import shopByNeed from '../data/shopByNeed.json'
import NotFoundPage from './NotFoundPage'
import ProductCard from '../components/cards/ProductCard'
import { addItems } from '../store/cartSlice.js'
import { toggleWishlist } from '../store/wishlistSlice.js'
import { productSlug } from '../utils/productSlug.js'
import BreadCrumbs from '../components/ui/BreadCrumbs.jsx'

function Stars({ rating, className = '' }) {
  const full = Math.floor(rating)
  return (
    <span aria-hidden="true" className={`tracking-tight ${className}`}>
      <span className="text-rating">{'★'.repeat(full)}</span>
      <span className="text-line-strong">{'★'.repeat(5 - full)}</span>
    </span>
  )
}

function ProductDetailPage() {
  const { slug } = useParams()
  const product = products.find((item) => productSlug(item) === slug)

  if (!product) {
    return <NotFoundPage />
  }

  return <ProductContent key={product.id} product={product} />
}

function ProductContent({ product }) {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)
  const saved = useSelector((state) => state.wishlist.ids.includes(product.id))

  const details = product.details ?? {}
  const gallery = details.gallery ?? [
    { src: product.image, alt: product.alt || product.name, caption: 'product photo' },
  ]
  const tags = [...(product.tags ?? []), ...(details.extraTags ?? [])]
  const category = shopByNeed.find((need) => need.id === product.category)

  const relatedIds = details.related ?? []
  const related = relatedIds.length
    ? products.filter((item) => relatedIds.includes(item.id))
    : products
        .filter((item) => item.category === product.category && item.id !== product.id)
        .slice(0, 3)

  const [imageIndex, setImageIndex] = useState(0)
  const [option, setOption] = useState(details.options?.choices[0].id)
  const [quantity, setQuantity] = useState(1)
  const [status, setStatus] = useState('')

  const reviewsHeadingRef = useRef(null)

  const image = gallery[imageIndex]
  const chosen = details.options?.choices.find((choice) => choice.id === option)

  function showImage(index) {
    setImageIndex((index + gallery.length) % gallery.length)
  }

  function handleAddToCart() {
    const item = chosen
      ? { ...product, id: `${product.id}-${chosen.id}`, name: `${product.name}, ${chosen.label}` }
      : product

    for (let i = 0; i < quantity; i++) {
      dispatch(addItems(item))
    }

    const total = cartItems.reduce((sum, cartItem) => sum + cartItem.quantity, 0) + quantity
    setStatus(
      `Added ${item.name}${chosen ? ',' : ''} to your cart. Your cart has ${total} ${total === 1 ? 'item' : 'items'}.`,
    )
  }

  function jumpToReviews(event) {
    event.preventDefault()
    reviewsHeadingRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    reviewsHeadingRef.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <title>{`${product.name} – AblePath`}</title>
      {/* Breadcrumb */}
      <div className="px-5 pt-6 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))]">
        <BreadCrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: category.label, to: category.link },
            { label: product.name },
          ]}
        />
      </div>

      {/* Product */}
      <section
        aria-labelledby="product-title"
        className="px-5 pt-4 pb-16 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))]"
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <div>
            <img
              src={image.src}
              alt={image.alt}
              className="aspect-square w-full rounded-2xl bg-surface-subtle object-cover"
            />

            {gallery.length > 1 && (
              <>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() => showImage(imageIndex - 1)}
                    className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line-strong bg-surface hover:bg-surface-subtle"
                  >
                    <FiChevronLeft className="size-5" aria-hidden="true" />
                  </button>

                  <ul className="-m-1.5 flex gap-3 overflow-x-auto p-1.5">
                    {gallery.map((photo, index) => (
                      <li key={photo.src}>
                        <button
                          type="button"
                          aria-label={`Show image ${index + 1}: ${photo.caption}`}
                          aria-current={index === imageIndex ? 'true' : undefined}
                          onClick={() => setImageIndex(index)}
                          className={`block size-20 cursor-pointer overflow-hidden rounded-lg md:size-24 ${
                            index === imageIndex
                              ? 'border-3 border-action p-1'
                              : 'border border-line p-0.5'
                          }`}
                        >
                          <img src={photo.src} alt="" className="size-full rounded object-cover" />
                        </button>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => showImage(imageIndex + 1)}
                    className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-line-strong bg-surface hover:bg-surface-subtle"
                  >
                    <FiChevronRight className="size-5" aria-hidden="true" />
                  </button>
                </div>

                <p aria-live="polite" className="mt-3 text-sm text-content-muted">
                  Image {imageIndex + 1} of {gallery.length}: {image.caption}
                </p>
              </>
            )}
          </div>

          {/* Product info */}
          <div className="flex flex-col gap-6">
            <div>
              <h1 id="product-title" className="font-display text-3xl font-bold text-content">
                {product.name}
              </h1>
              <p className="mt-2 flex flex-wrap items-center gap-2 text-content-muted">
                <Stars rating={product.rating} />
                <span>{product.rating} out of 5</span>
                <a href="#reviews" onClick={jumpToReviews} className="text-action underline">
                  Read {product.reviewCount} reviews
                </a>
              </p>
            </div>

            <p className="text-3xl font-bold text-content">${product.price.toFixed(2)}</p>

            <p className="text-lg text-content-muted">{details.summary ?? product.description}</p>

            {tags.length > 0 && (
              <ul aria-label="Accessibility features" className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded bg-action-subtle px-2.5 py-1 text-xs font-medium text-action"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            )}

            {details.options && (
              <fieldset>
                <legend className="font-semibold text-content">{details.options.label}</legend>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {details.options.choices.map((choice) => {
                    const checked = choice.id === option
                    return (
                      <label
                        key={choice.id}
                        className={`flex cursor-pointer items-center gap-3 rounded-lg p-4 ${
                          checked
                            ? 'border-2 border-action bg-action-subtle'
                            : 'border border-line-strong bg-surface'
                        }`}
                      >
                        <input
                          type="radio"
                          name="option"
                          value={choice.id}
                          checked={checked}
                          onChange={() => setOption(choice.id)}
                          className="size-5 accent-action"
                        />
                        <span>
                          <span className="block font-semibold text-content">{choice.label}</span>
                          <span className="block text-sm text-content-muted">{choice.hint}</span>
                        </span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>
            )}

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div>
                <p id="quantity-label" className="font-semibold text-content">
                  Quantity
                </p>
                <div
                  role="group"
                  aria-labelledby="quantity-label"
                  className="mt-2 flex h-14 w-40 items-center rounded-lg border border-line-strong"
                >
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    // aria-disabled so focus stays on the button
                    aria-disabled={quantity === 1}
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="flex h-full flex-1 cursor-pointer items-center justify-center text-xl aria-disabled:cursor-not-allowed aria-disabled:text-line-strong"
                  >
                    −
                  </button>
                  <span
                    aria-live="polite"
                    aria-atomic="true"
                    className="flex-1 text-center text-lg font-semibold"
                  >
                    <span className="sr-only">Quantity </span>
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="flex h-full flex-1 cursor-pointer items-center justify-center text-xl"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className="h-14 flex-1 cursor-pointer rounded-lg bg-action px-6 text-lg font-semibold text-content-on-action hover:bg-action-hover"
              >
                Add to cart
              </button>
            </div>
            <p aria-live="polite" className="-mt-2 text-sm font-medium text-success empty:hidden">
              {status}
            </p>

            <button
              type="button"
              aria-pressed={saved}
              onClick={() => dispatch(toggleWishlist(product.id))}
              className="flex h-13 cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-action font-semibold text-action hover:bg-action-subtle"
            >
              <FiHeart className={`size-5 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
              {saved ? 'Saved to wishlist' : 'Save to wishlist'}
            </button>

            <ul className="flex flex-col gap-3 rounded-xl border border-line bg-surface-subtle p-5 text-content">
              <li>
                {product.inStock ? 'In stock. Ships in 1 to 2 business days.' : 'Out of stock.'}
              </li>
              <li>Free shipping on orders over $75.</li>
              <li>30-day returns, even if it has been used.</li>
              <li>
                Not sure it is right for you? Call{' '}
                <span className="font-semibold">1-800-555-0123</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Is it right for you? */}
      {(details.goodFor || details.notIdealFor) && (
        <section
          aria-labelledby="right-for-you-heading"
          className="bg-surface-subtle px-5 py-10 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))] md:py-16"
        >
          <h2 id="right-for-you-heading" className="font-display text-2xl font-bold text-content">
            Is it right for you?
          </h2>
          <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-2">
            {details.goodFor && (
              <div className="rounded-xl border border-line bg-surface p-6">
                <h3 className="font-display text-lg font-bold text-content">Good for</h3>
                <ul className="mt-4 flex flex-col gap-4">
                  {details.goodFor.map((item) => (
                    <li key={item} className="flex gap-3">
                      <FiCheckCircle
                        className="mt-0.5 size-5 shrink-0 text-success"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {details.notIdealFor && (
              <div className="rounded-xl border border-line bg-surface p-6">
                <h3 className="font-display text-lg font-bold text-content">Not ideal for</h3>
                <ul className="mt-4 flex flex-col gap-4">
                  {details.notIdealFor.map((item) => (
                    <li key={item} className="flex gap-3">
                      <FiMinusCircle
                        className="mt-0.5 size-5 shrink-0 text-content-muted"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Key features and specifications */}
      {(details.features || details.specs) && (
        <section
          aria-label="Details"
          className="px-5 py-10 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))] md:py-16"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              {details.features && (
                <>
                  <h2 className="font-display text-2xl font-bold text-content">Key features</h2>
                  <ul className="mt-4 flex list-disc flex-col gap-4 pl-5 marker:text-content">
                    {details.features.map((feature) => (
                      <li key={feature}>{feature}</li>
                    ))}
                  </ul>
                </>
              )}
              {details.inTheBox && (
                <>
                  <h3 className="mt-10 font-display text-lg font-bold text-content">
                    What is in the box
                  </h3>
                  <p className="mt-3">{details.inTheBox}</p>
                </>
              )}
            </div>

            {details.specs && (
              <div>
                <h2 className="font-display text-2xl font-bold text-content">Specifications</h2>
                <table className="mt-4 w-full text-left">
                  <tbody>
                    {details.specs.map(([label, value]) => (
                      <tr key={label} className="border-b border-line">
                        <th scope="row" className="w-40 py-3.5 pr-4 font-semibold text-content">
                          {label}
                        </th>
                        <td className="py-3.5 text-content">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Reviews */}
      <section
        id="reviews"
        aria-labelledby="reviews-heading"
        className="bg-surface-subtle px-5 py-10 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))] md:py-16"
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="reviews-heading"
              ref={reviewsHeadingRef}
              tabIndex={-1}
              className="font-display text-2xl font-bold text-content"
            >
              Reviews
            </h2>
            <p className="mt-2 flex items-center gap-2 text-lg text-content-muted">
              <Stars rating={product.rating} />
              {product.rating} out of 5, based on {product.reviewCount} reviews
            </p>
          </div>
          <Link
            to={`/products/${productSlug(product)}/review`}
            className="flex h-13 items-center justify-center rounded-lg border-2 border-action px-5 font-semibold text-action hover:bg-action-subtle"
          >
            Write a review
          </Link>
        </div>

        {details.reviews && (
          <ul className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {details.reviews.map((review) => (
              <li key={review.title} className="rounded-xl border border-line bg-surface p-6">
                <Stars rating={review.rating} />
                <span className="sr-only">Rated {review.rating} out of 5</span>
                <h3 className="mt-2 font-display text-lg font-bold text-content">{review.title}</h3>
                <p className="mt-2 text-content">{review.text}</p>
                <p className="mt-3 text-sm text-content-muted">{review.author}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      {/* You might also need */}
      {related.length > 0 && (
        <section
          aria-labelledby="related-heading"
          className="px-5 py-10 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))] md:py-16"
        >
          <h2 id="related-heading" className="font-display text-2xl font-bold text-content">
            You might also need
          </h2>
          <ul className="mt-5 flex flex-col gap-3 sm:hidden">
            {related.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/products/${productSlug(item)}`}
                  className="flex items-center gap-4 rounded-xl border border-line bg-surface p-2.5 pr-4 hover:border-action"
                >
                  <img
                    src={item.image}
                    alt=""
                    className="size-18 shrink-0 rounded-lg bg-surface-subtle object-cover"
                  />
                  <span className="flex flex-1 flex-col gap-1">
                    <span className="font-display text-lg font-bold text-content">{item.name}</span>
                    <span className="text-content">${item.price.toFixed(2)}</span>
                  </span>
                  <FiChevronRight aria-hidden="true" className="size-5 shrink-0 text-content" />
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-8 hidden gap-6 sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item) => (
              <li key={item.id}>
                <ProductCard product={item} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}

export default ProductDetailPage
