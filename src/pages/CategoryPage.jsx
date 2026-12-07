import { useEffect, useRef, useState } from 'react'
import { useParams, useSearchParams, Link } from 'react-router-dom'
import { FiCheckCircle } from 'react-icons/fi'
import shopByNeed from '../data/shopByNeed.json'
import NotFoundPage from './NotFoundPage'
import products from '../data/product.json'
import ProductCard from '../components/cards/ProductCard'
import BreadCrumbs from '../components/ui/BreadCrumbs'

function startPageSize() {
  return window.matchMedia('(min-width: 768px)').matches ? 8 : 4
}

const priceOptions = [
  { value: 'any', label: 'Any price', test: () => true },
  { value: 'under-25', label: 'Under $25', test: (price) => price < 25 },
  { value: '25-50', label: '$25 to $50', test: (price) => price >= 25 && price <= 50 },
  { value: 'over-50', label: 'Over $50', test: (price) => price > 50 },
]

const sortOptions = [
  { value: 'popular', label: 'Most popular', compare: (a, b) => b.reviewCount - a.reviewCount },
  { value: 'price-low', label: 'Price: low to high', compare: (a, b) => a.price - b.price },
  { value: 'price-high', label: 'Price: high to low', compare: (a, b) => b.price - a.price },
  { value: 'rating', label: 'Highest rated', compare: (a, b) => b.rating - a.rating },
]

function CategoryPage() {
  const { needId } = useParams()
  const need = shopByNeed.find((item) => item.id === needId)
  const [searchParams] = useSearchParams()
  const task = searchParams.get('task') ?? 'all'

  if (!need) {
    return <NotFoundPage />
  }

  // key resets the filters when the category or task changes
  return <CategoryContent key={need.id + task} need={need} startTask={task} />
}

function CategoryContent({ need, startTask }) {
  const [task, setTask] = useState(need.tasks.some((t) => t.id === startTask) ? startTask : 'all')
  const [price, setPrice] = useState('any')
  const [sort, setSort] = useState('popular')
  const [pageSize] = useState(startPageSize)
  const [visibleCount, setVisibleCount] = useState(pageSize)

  const firstNewRef = useRef(null)
  const loadedMore = useRef(false)

  const needProducts = products.filter((product) => product.category === need.id)

  const priceTest = priceOptions.find((option) => option.value === price).test
  const sortCompare = sortOptions.find((option) => option.value === sort).compare

  const results = needProducts
    .filter((product) => task === 'all' || product.task === task)
    .filter((product) => priceTest(product.price))
    .sort(sortCompare)

  const shown = results.slice(0, visibleCount)
  const remaining = results.length - shown.length

  // focus the first new product after Load more
  useEffect(() => {
    if (loadedMore.current) {
      firstNewRef.current?.querySelector('a')?.focus()
      loadedMore.current = false
    }
  }, [visibleCount])

  function chooseTask(value) {
    setTask(value)
    setVisibleCount(pageSize)
  }

  function handleLoadMore() {
    loadedMore.current = true
    setVisibleCount((count) => count + pageSize)
  }

  const taskButtons = [
    {
      id: 'all',
      label: `All ${need.label.toLowerCase()} products`,
      hint: `${needProducts.length} products`,
    },
    ...need.tasks,
  ]

  return (
    <>
      <title>{`${need.label} – AblePath`}</title>
      <section className="bg-surface-subtle px-5 pt-6 pb-10 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))]">
        <BreadCrumbs items={[{ label: 'Home', to: '/' }, { label: need.label }]} />

        <h1 className="mt-4 font-display text-4xl font-bold text-content">{need.label}</h1>
        <p className="mt-2 max-w-180 text-lg text-content-muted">{need.intro}</p>
      </section>

      <section
        aria-labelledby="help-with-heading"
        className="px-5 pt-10 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))]"
      >
        <h2 id="help-with-heading" className="font-display text-xl font-bold text-content">
          What do you need help with?
        </h2>

        <ul className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-5">
          {taskButtons.map((option) => {
            const selected = option.id === task
            const isAll = option.id === 'all'
            return (
              <li key={option.id} className={isAll ? 'col-span-2 lg:col-span-1' : ''}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => chooseTask(option.id)}
                  className={`flex h-full w-full cursor-pointer items-center gap-3 rounded-lg px-4 py-3 text-left lg:py-4 ${
                    selected
                      ? 'border-2 border-action bg-action-subtle'
                      : 'border border-line-strong bg-surface hover:bg-surface-subtle'
                  }`}
                >
                  {selected && (
                    <FiCheckCircle className="size-5 shrink-0 text-action" aria-hidden="true" />
                  )}
                  <span>
                    <span
                      className={`block font-semibold ${selected ? 'text-action' : 'text-content'}`}
                    >
                      {option.label}
                    </span>
                    <span
                      className={`text-sm text-content-muted ${isAll ? 'block' : 'hidden lg:block'}`}
                    >
                      {option.hint}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </section>

      {/* Not sure where to start? */}
      <section
        aria-labelledby="not-sure-heading"
        className="px-5 pt-6 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))]"
      >
        <div className="flex flex-col gap-4 rounded-2xl bg-action-subtle p-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-180">
            <h2 id="not-sure-heading" className="font-display text-xl font-bold text-content">
              Not sure where to start?
            </h2>
            <p className="mt-1 text-content-muted">
              {need.help?.text ?? 'The assistant can narrow it down for you.'}
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            {need.help?.guideLink && (
              <Link
                to={need.help.guideLink}
                className="font-semibold whitespace-nowrap text-action underline"
              >
                {need.help.guideLabel}
              </Link>
            )}
            <Link
              to="/find-what-fits-you"
              className="flex h-12 items-center justify-center rounded-lg bg-action px-5 font-semibold whitespace-nowrap text-content-on-action hover:bg-action-hover"
            >
              Find what fits you
            </Link>
          </div>
        </div>
      </section>

      {/* Results */}
      <section
        aria-labelledby="results-heading"
        className="px-5 pt-10 pb-16 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))] md:pb-24"
      >
        <h2 id="results-heading" className="sr-only">
          {need.label} products
        </h2>

        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <p aria-live="polite" className="font-display text-lg font-bold text-content">
            {results.length} {results.length === 1 ? 'product' : 'products'}
          </p>

          <div className="grid grid-cols-2 gap-4 md:flex">
            <div className="flex flex-col gap-1.5">
              <label htmlFor="price-filter" className="text-sm font-medium text-content">
                Price
              </label>
              <select
                id="price-filter"
                value={price}
                onChange={(e) => {
                  setPrice(e.target.value)
                  setVisibleCount(pageSize)
                }}
                className="h-12 rounded-lg border border-line-strong bg-surface px-3 text-content md:w-55"
              >
                {priceOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="sort-by" className="text-sm font-medium text-content">
                Sort by
              </label>
              <select
                id="sort-by"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="h-12 rounded-lg border border-line-strong bg-surface px-3 text-content md:w-55"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {results.length === 0 ? (
          <p className="mt-8 text-content-muted">
            No products match these choices yet. Try another price or task.
          </p>
        ) : (
          <ul className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {shown.map((product, index) => (
              <li key={product.id} ref={index === visibleCount - pageSize ? firstNewRef : null}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        )}

        {results.length > pageSize && (
          <div className="mt-10 flex flex-col items-center gap-3">
            <p className="text-sm text-content-muted">
              Showing {shown.length} of {results.length} products
            </p>
            {remaining > 0 && (
              <button
                type="button"
                onClick={handleLoadMore}
                className="h-13 cursor-pointer rounded-lg border-2 border-action px-8 font-semibold text-action hover:bg-action-subtle"
              >
                Load {Math.min(remaining, pageSize)} more {remaining === 1 ? 'product' : 'products'}
              </button>
            )}
          </div>
        )}
      </section>
    </>
  )
}

export default CategoryPage
