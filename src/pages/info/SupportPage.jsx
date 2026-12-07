import { Link } from 'react-router-dom'
import { FiPhone, FiMail, FiTruck, FiBookOpen } from 'react-icons/fi'
import PageShell from '../../components/layout/PageShell'

const questions = [
  {
    q: 'Can I return something I have already used?',
    a: 'Yes. You have 30 days to return anything, even if you have used it. We send you a prepaid label.',
  },
  {
    q: 'I am not sure which product is right for me.',
    a: 'Try "Find what fits you", which asks three short questions, or call us and we will talk it through with you.',
  },
  {
    q: 'Can someone else order for me?',
    a: 'Yes. Family members and carers can order and pay for you, and we can deliver to your address.',
  },
  {
    q: 'Do I need an account to buy?',
    a: 'No. An account only helps you track orders, save products and keep your settings on any device.',
  },
]

const boxClass = 'flex h-full items-start gap-4 rounded-xl border border-line bg-surface p-6'
const cardClass = `${boxClass} hover:border-action`

function SupportPage() {
  return (
    <PageShell
      title="Support"
      intro="Real people, happy to help. Call us, email us, or find an answer below."
    >
      <section aria-labelledby="contact-us" className="flex flex-col gap-4">
        <h2 id="contact-us" className="font-display text-2xl font-bold text-content">
          Contact us
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          <li>
            <div className={boxClass}>
              <FiPhone aria-hidden="true" className="mt-1 size-6 shrink-0 text-action" />
              <span>
                <span className="block font-display text-xl font-bold text-content">
                  Call 1-800-555-0123
                </span>
                <span className="text-content-muted">
                  Monday to Friday, 9am to 5pm. Free to call.
                </span>
              </span>
            </div>
          </li>
          <li>
            <div className={boxClass}>
              <FiMail aria-hidden="true" className="mt-1 size-6 shrink-0 text-action" />
              <span>
                <span className="block font-display text-xl font-bold text-content">
                  Email help@ablepath.example
                </span>
                <span className="text-content-muted">We reply within one business day.</span>
              </span>
            </div>
          </li>
          <li>
            <Link to="/track-order" className={cardClass}>
              <FiTruck aria-hidden="true" className="mt-1 size-6 shrink-0 text-action" />
              <span>
                <span className="block font-display text-xl font-bold text-content">
                  Track an order
                </span>
                <span className="text-content-muted">
                  See where your order is with your order number.
                </span>
              </span>
            </Link>
          </li>
          <li>
            <Link to="/guides" className={cardClass}>
              <FiBookOpen aria-hidden="true" className="mt-1 size-6 shrink-0 text-action" />
              <span>
                <span className="block font-display text-xl font-bold text-content">
                  Read our guides
                </span>
                <span className="text-content-muted">
                  Plain advice on choosing and using products.
                </span>
              </span>
            </Link>
          </li>
        </ul>
      </section>

      <section aria-labelledby="questions" className="flex flex-col gap-4">
        <h2 id="questions" className="font-display text-2xl font-bold text-content">
          Common questions
        </h2>
        <div className="flex flex-col gap-3">
          {questions.map((item) => (
            <details key={item.q} className="group rounded-xl border border-line bg-surface">
              <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 text-lg font-semibold text-content">
                {item.q}
                <span aria-hidden="true" className="text-2xl text-action group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="px-5 pb-5 text-content">{item.a}</p>
            </details>
          ))}
        </div>
        <p className="text-content">
          More about{' '}
          <Link to="/delivery" className="text-action underline">
            delivery and returns
          </Link>
          .
        </p>
      </section>
    </PageShell>
  )
}

export default SupportPage
