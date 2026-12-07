import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import testimonials from '../../data/testimonials.json'
import UserStoryCard from '../cards/UserStoryCart'

function UserStories() {
  return (
    <section
      aria-labelledby="stories-heading"
      className="bg-surface-subtle px-5 py-10 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))] md:py-24"
    >
      <h2 id="stories-heading" className="font-display text-2xl font-bold text-content">
        What customers say
      </h2>

      <ul className="mt-5 grid grid-cols-1 gap-5 md:mt-12 md:grid-cols-2 md:gap-8">
        {testimonials.map((testimonial) => (
          <li key={testimonial.id}>
            <UserStoryCard testimonial={testimonial} />
          </li>
        ))}
      </ul>

      <Link
        to="/stories"
        className="mt-5 inline-flex items-center gap-2 font-semibold text-action underline md:mt-12 md:no-underline md:hover:underline"
      >
        Read more customer stories
        <FiArrowRight className="hidden md:block" aria-hidden="true" />
      </Link>
    </section>
  )
}

export default UserStories
