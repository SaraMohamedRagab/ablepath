import ShopByNeedCard from '../cards/ShopByNeedCard'
import shopByNeed from '../../data/shopByNeed.json'

function ShopByNeed() {
  return (
    <section
      aria-labelledby="shop-by-need"
      className="mt-5 flex flex-col p-2 md:p-20 xl:px-[max(5rem,calc(50%-37.5rem))]"
    >
      <h2 id="shop-by-need" tabIndex={-1} className="text-content font-semibold text-2xl ">
        Shop by need
      </h2>
      <p className="text-content-muted">
        Browse by what you want to make easier, not by product category.
      </p>
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-8 mt-4 md:mt-12">
        {shopByNeed.map((shop) => (
          <li key={shop.id}>
            <ShopByNeedCard need={shop} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ShopByNeed
