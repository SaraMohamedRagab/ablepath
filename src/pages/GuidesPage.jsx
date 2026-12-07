import { Link } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import guides from '../data/guides.json'

function GuidesPage() {
  return (
    <PageShell
      title="Guides"
      intro="Plain advice on choosing and using accessible products, written with the people who use them."
    >
      <ul className="grid gap-6 md:grid-cols-2">
        {guides.map((guide) => (
          <li key={guide.id}>
            <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface">
              <img src={guide.image} alt={guide.alt} className="aspect-video w-full object-cover" />
              <div className="flex flex-1 flex-col gap-2 p-6">
                <p className="text-sm text-content-muted">{guide.readTime}</p>
                <h2 className="font-display text-2xl font-bold text-content">
                  <Link to={guide.href} className="hover:underline">
                    {guide.title}
                  </Link>
                </h2>
                <p className="text-content-muted">{guide.description}</p>
              </div>
            </article>
          </li>
        ))}
      </ul>
    </PageShell>
  )
}

export default GuidesPage
