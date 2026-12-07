import { FiArrowRight } from 'react-icons/fi'
import products from '../../data/product.json'
import ProductCard from '../cards/ProductCard'

const featuredProducts = products.filter((product) => product.featured)

function ProductList() {
  return (
    <section
      aria-labelledby="featured-products-heading"
      className="bg-surface-subtle px-5 py-10 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))] md:py-24"
    >
      <div className="flex items-center justify-between">
        <h2 id="featured-products-heading" className="font-display text-2xl font-bold text-content">
          Featured products
        </h2>
        <a
          href="#shop-by-need"
          className="hidden items-center gap-2 font-semibold text-action hover:underline sm:inline-flex"
        >
          All products <FiArrowRight aria-hidden="true" />
        </a>
      </div>

      <ul className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 md:mt-12 md:gap-6 lg:grid-cols-4">
        {featuredProducts.map((product, index) => (
          <li key={product.id} className={index >= 2 ? 'max-sm:hidden' : undefined}>
            <ProductCard product={product} />
          </li>
        ))}
      </ul>

      <a
        href="#shop-by-need"
        className="mt-5 flex min-h-13 items-center justify-center rounded-lg border-[1.5px] border-action bg-surface font-semibold text-action sm:hidden"
      >
        View all products
      </a>
    </section>
  )
}

export default ProductList
