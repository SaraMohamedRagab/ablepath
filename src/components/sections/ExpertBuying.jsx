import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import guides from '../../data/guides.json'
import FeaturedGuide from '../cards/FeaturedGuide'
import GuideListItem from '../cards/GuideListItem'

function ExpertBuying() {
  const [featured, ...rest] = guides

  return (
    <section
      aria-labelledby="guides-heading"
      className="px-5 py-10 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))] md:py-24"
    >
      <div className="flex items-center justify-between">
        <h2 id="guides-heading" className="font-display text-2xl font-bold text-content">
          Guides worth reading first
        </h2>
        <Link
          to="/guides"
          className="hidden items-center gap-2 font-semibold text-action hover:underline md:inline-flex"
        >
          All guides <FiArrowRight aria-hidden="true" />
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:mt-12 md:gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <FeaturedGuide guide={featured} />
        </div>

        <ul>
          {rest.map((guide) => (
            <li
              key={guide.id}
              className="border-t border-line py-4 md:py-6 lg:first:border-t-0 lg:first:pt-0"
            >
              <GuideListItem guide={guide} />
            </li>
          ))}
        </ul>
      </div>

      <Link
        to="/guides"
        className="mt-5 flex h-13 items-center justify-center rounded-lg border border-action font-semibold text-action md:hidden"
      >
        All guides
      </Link>
    </section>
  )
}

export default ExpertBuying
