import { Link } from 'react-router-dom'

function GuideListItem({ guide }) {
  return (
    <article className="flex items-start gap-4">
      <img
        src={guide.image}
        alt={guide.alt}
        className="h-16 w-24 shrink-0 rounded-lg object-cover md:h-20 md:w-30"
      />
      <div className="flex flex-col gap-2">
        <p className="text-xs text-content-muted">{guide.readTime}</p>
        <h3 className="font-display text-lg font-bold">
          <Link
            to={guide.href}
            className="text-action underline md:no-underline md:hover:underline"
          >
            {guide.title}
          </Link>
        </h3>
      </div>
    </article>
  )
}

export default GuideListItem
