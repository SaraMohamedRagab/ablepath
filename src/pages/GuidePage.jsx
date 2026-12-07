import { useParams } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import ProductCard from '../components/cards/ProductCard'
import NotFoundPage from './NotFoundPage'
import guides from '../data/guides.json'
import products from '../data/product.json'

function GuidePage() {
  const { guideId } = useParams()
  const guide = guides.find((item) => item.id === guideId)

  if (!guide) return <NotFoundPage />

  const related = products.filter((product) => guide.related.includes(product.id))

  return (
    <PageShell
      title={guide.title}
      intro={guide.description}
      width="max-w-200"
      crumbs={[
        { label: 'Home', to: '/' },
        { label: 'Guides', to: '/guides' },
        { label: guide.title },
      ]}
    >
      <p className="-mt-4 text-content-muted">{guide.readTime}</p>
      <img
        src={guide.image}
        alt={guide.alt}
        className="aspect-video w-full rounded-2xl object-cover"
      />

      <article className="flex flex-col gap-8 text-lg text-content">
        {guide.body.map((section) => (
          <section key={section.heading} className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-bold">{section.heading}</h2>
            {section.paragraphs.map((text) => (
              <p key={text.slice(0, 30)} className="leading-relaxed">
                {text}
              </p>
            ))}
          </section>
        ))}
      </article>

      {related.length > 0 && (
        <section
          aria-labelledby="guide-products"
          className="flex flex-col gap-6 border-t border-line pt-8"
        >
          <h2 id="guide-products" className="font-display text-2xl font-bold text-content">
            Products in this guide
          </h2>
          <ul className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {related.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </PageShell>
  )
}

export default GuidePage
