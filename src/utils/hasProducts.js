import products from '../data/product.json'

const stocked = new Set(products.map((product) => product.category))

export function hasProducts(needId) {
  return stocked.has(needId)
}
