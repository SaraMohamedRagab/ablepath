import BreadCrumbs from '../ui/BreadCrumbs'

function PageShell({ title, intro, crumbs, width = 'max-w-250', children }) {
  return (
    <div className="bg-surface-subtle px-5 pt-8 pb-16 md:pb-24">
      <title>{`${title} – AblePath`}</title>
      <div className={`mx-auto flex flex-col gap-8 ${width}`}>
        <BreadCrumbs items={crumbs ?? [{ label: 'Home', to: '/' }, { label: title }]} />
        <div>
          <h1 className="font-display text-4xl font-bold text-content">{title}</h1>
          {intro && <p className="mt-3 max-w-2xl text-lg text-content-muted">{intro}</p>}
        </div>
        {children}
      </div>
    </div>
  )
}

export default PageShell
