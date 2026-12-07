import products from '../data/product.json'
import finder from '../data/finder.json'

// score every product and return the top 3 with reasons
export function findProducts(answers) {
  const need = finder.needs.find((n) => n.id === answers.need)
  if (!need) return []

  const details = need.details.filter((d) => answers.details.includes(d.id))
  const hands = finder.hands.filter((h) => answers.hands.includes(h.id))
  const budget = finder.budgets.find((b) => b.id === answers.budget)

  const results = products.map((product) => {
    const matchedDetails = details.filter((d) => d.products.includes(product.id))
    const tags = product.tags ?? []

    const helpfulTags = hands
      .flatMap((h) => h.tags ?? [])
      .filter((tag, i, all) => tags.includes(tag) && all.indexOf(tag) === i)
    const avoided = hands.some((h) => (h.avoidTags ?? []).some((tag) => tags.includes(tag)))

    // up to 3 reasons, and the budget one always fits in
    const reasons = [
      ...matchedDetails.map((d) => d.reason),
      ...helpfulTags.map((tag) => finder.tagReasons[tag]),
    ].slice(0, budget.max ? 2 : 3)
    if (budget.max) reasons.push('Under your budget')

    return {
      product,
      reasons,
      score: matchedDetails.length * 3 + helpfulTags.length - (avoided ? 2 : 0),
      matches: matchedDetails.length > 0,
    }
  })

  return results
    .filter((r) => r.matches)
    .filter(
      (r) => (budget.min ?? 0) <= r.product.price && r.product.price <= (budget.max ?? Infinity),
    )
    .sort((a, b) => b.score - a.score || b.product.rating - a.product.rating)
    .slice(0, 3)
}
