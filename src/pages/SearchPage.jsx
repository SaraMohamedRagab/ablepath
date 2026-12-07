import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'
import PageShell from '../components/layout/PageShell'
import ProductCard from '../components/cards/ProductCard'
import products from '../data/product.json'
import shopByNeed from '../data/shopByNeed.json'
import { hasProducts } from '../utils/hasProducts'

const searchable = products.map((product) => {
  const need = shopByNeed.find((item) => item.id === product.category)
  const text = [product.name, product.description, ...(product.tags ?? []), need?.label]
    .join(' ')
    .toLowerCase()
  return { product, text }
})

// every word has to match
function search(query) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (words.length === 0) return []
  return searchable
    .filter(({ text }) => words.every((word) => text.includes(word)))
    .map(({ product }) => product)
}

function SearchPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const query = (searchParams.get('q') ?? '').trim()
  const results = search(query)

  let title = 'Search products'
  if (query) {
    const count = results.length === 0 ? 'No' : results.length
    title = `${count} ${results.length === 1 ? 'result' : 'results'} for “${query}”`
  }

  function handleSubmit(event) {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('q').trim()
    navigate(`/search?q=${encodeURIComponent(value)}`)
  }

  return (
    <PageShell
      title={title}
      width="max-w-300"
      crumbs={[{ label: 'Home', to: '/' }, { label: 'Search' }]}
    >
      <form
        role="search"
        aria-label="Search again"
        onSubmit={handleSubmit}
        className="flex max-w-xl flex-col gap-2"
      >
        <label htmlFor="search-page-input" className="font-semibold text-content">
          Search again
        </label>
        <div className="flex gap-2">
          <input
            key={query}
            id="search-page-input"
            name="q"
            type="search"
            defaultValue={query}
            className="h-12 min-w-0 flex-1 rounded-lg border-[1.5px] border-line-strong bg-surface px-4 text-content"
          />
          <button
            type="submit"
            className="flex h-12 cursor-pointer items-center gap-2 rounded-lg bg-action px-5 font-semibold text-content-on-action hover:bg-action-hover"
          >
            <FiSearch aria-hidden="true" className="size-5" />
            Search
          </button>
        </div>
      </form>

      {results.length > 0 && (
        <section aria-labelledby="results-heading">
          <h2 id="results-heading" className="sr-only">
            Results
          </h2>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {results.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {query && results.length === 0 && (
        <section
          aria-labelledby="no-results"
          className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-6 md:p-10"
        >
          <h2 id="no-results" className="font-display text-2xl font-bold text-content">
            Try something different
          </h2>
          <ul className="list-disc pl-5 text-content">
            <li>Check the spelling</li>
            <li>Use fewer words, like “magnifier” instead of “small magnifier with light”</li>
            <li>Search for the task, like “reading” or “cooking”</li>
          </ul>
          <SuggestedLinks heading="h3" />
        </section>
      )}

      {!query && <SuggestedLinks />}
    </PageShell>
  )
}

function SuggestedLinks({ heading: Heading = 'h2' }) {
  return (
    <div className="flex flex-col gap-3">
      <Heading className="font-display text-xl font-bold text-content">Or browse by need</Heading>
      <ul className="flex flex-wrap gap-3">
        {shopByNeed
          .filter((need) => hasProducts(need.id))
          .map((need) => (
            <li key={need.id}>
              <Link
                to={need.link}
                className="inline-flex min-h-12 items-center rounded-lg border-[1.5px] border-line-strong bg-surface px-4 font-semibold text-content hover:border-action"
              >
                {need.label}
              </Link>
            </li>
          ))}
        <li>
          <Link
            to="/find-what-fits-you"
            className="inline-flex min-h-12 items-center rounded-lg bg-action px-4 font-semibold text-content-on-action hover:bg-action-hover"
          >
            Find what fits you
          </Link>
        </li>
      </ul>
    </div>
  )
}

export default SearchPage
