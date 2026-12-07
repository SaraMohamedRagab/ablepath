import { Link } from 'react-router-dom'
import PageShell from '../components/layout/PageShell'
import UserStoryCard from '../components/cards/UserStoryCart'
import testimonials from '../data/testimonials.json'

function StoriesPage() {
  return (
    <PageShell
      title="Customer stories"
      intro="In their own words: what changed for people after finding the right product."
    >
      <ul className="grid gap-6 lg:grid-cols-2">
        {testimonials.map((testimonial) => (
          <li key={testimonial.id}>
            <UserStoryCard testimonial={testimonial} />
          </li>
        ))}
      </ul>
      <p className="text-lg text-content">
        Want to share yours? Write a review on any product page, or{' '}
        <Link to="/support" className="text-action underline">
          get in touch
        </Link>
        .
      </p>
    </PageShell>
  )
}

export default StoriesPage
