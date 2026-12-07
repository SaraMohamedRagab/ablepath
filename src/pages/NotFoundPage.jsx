import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <section className="px-5 py-20 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))]">
      <title>Page not found – AblePath</title>
      <h1 className="font-display text-4xl font-bold text-content">Page not found</h1>
      <p className="mt-3 max-w-xl text-lg text-content-muted">
        This page doesn't exist yet, or the link is out of date.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex h-12 items-center rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
      >
        Back to the homepage
      </Link>
    </section>
  )
}

export default NotFoundPage
