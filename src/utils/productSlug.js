// "Bump Dots" -> "bump-dots"
export function productSlug(product) {
  return product.name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
