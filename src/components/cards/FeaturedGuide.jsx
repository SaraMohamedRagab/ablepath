import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'

function FeaturedGuide({ guide }) {
  return (
    <article className="flex flex-col gap-3 md:gap-6">
      <img
        src={guide.image}
        alt={guide.alt}
        className="aspect-16/10 w-full rounded-xl object-cover md:aspect-2/1"
      />
      <p className="text-xs text-content-muted">{guide.readTime}</p>
      <h3 className="font-display text-xl font-bold text-content md:text-2xl">{guide.title}</h3>
      <p className="text-content-muted">{guide.description}</p>
      <Link
        to={guide.href}
        className="inline-flex w-fit items-center gap-2 font-semibold text-action underline md:no-underline md:hover:underline"
      >
        Read the guide
        <span className="sr-only">: {guide.title}</span>
        <FiArrowRight className="hidden md:block" aria-hidden="true" />
      </Link>
    </article>
  )
}

export default FeaturedGuide
