import PageShell from '../../components/layout/PageShell'
import pages from '../../data/infoPages.json'

function InfoPage({ pageId }) {
  const page = pages[pageId]

  return (
    <PageShell title={page.title} intro={page.intro} width="max-w-200">
      <div className="flex flex-col gap-8 rounded-2xl border border-line bg-surface p-6 text-lg text-content md:p-10">
        {page.sections.map((section) => (
          <section key={section.heading} className="flex flex-col gap-3">
            <h2 className="font-display text-2xl font-bold">{section.heading}</h2>
            {section.paragraphs.map((text) => (
              <p key={text.slice(0, 30)} className="leading-relaxed">
                {text}
              </p>
            ))}
          </section>
        ))}
      </div>
    </PageShell>
  )
}

export default InfoPage
