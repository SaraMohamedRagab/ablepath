import { Link } from 'react-router-dom'
import { FaFacebook, FaYoutube, FaInstagram } from 'react-icons/fa'
import Logo from '../ui/Logo'
import shopByNeed from '../../data/shopByNeed.json'
import { hasProducts } from '../../utils/hasProducts'

const supportLinks = [
  { label: 'Contact us', link: '/support' },
  { label: 'Delivery and returns', link: '/delivery' },
  { label: 'Track an order', link: '/track-order' },
  { label: 'Accessibility statement', link: '/accessibility' },
]

const companyLinks = [
  { label: 'About AblePath', link: '/about' },
  { label: 'How we choose products', link: '/how-we-choose' },
  { label: 'Guides', link: '/guides' },
  { label: 'Privacy', link: '/privacy' },
]

const socialLinks = [
  // add the real page addresses here when the accounts exist
  { label: 'AblePath on Facebook', href: '', icon: FaFacebook },
  { label: 'AblePath on YouTube', href: '', icon: FaYoutube },
  { label: 'AblePath on Instagram', href: '', icon: FaInstagram },
]

const socialClass =
  'flex size-11 items-center justify-center rounded-full border border-line-strong bg-surface text-content'

function FooterColumn({ title, links }) {
  return (
    <nav aria-label={title}>
      <h2 className="font-display text-base font-bold text-content">{title}</h2>
      <ul className="mt-3 flex flex-col gap-3 md:mt-3">
        {links.map((item) => (
          <li key={item.label}>
            {item.id && !hasProducts(item.id) ? (
              <span className="text-sm text-content">
                {item.label}
                <span className="block text-xs text-content-muted">Coming soon</span>
              </span>
            ) : (
              <Link to={item.link} className="text-sm text-content hover:underline">
                {item.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Footer() {
  return (
    <footer className="border-t border-line bg-action-subtle px-5 pt-10 pb-10 md:px-20 xl:px-[max(5rem,calc(50%-37.5rem))] md:pt-24 md:pb-12">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-5 lg:gap-12">
        <div className="col-span-2 lg:col-span-1">
          <Link to="/" className="inline-block">
            <Logo className="h-12 w-auto md:h-14" />
          </Link>
          <p className="mt-3 text-sm text-content">
            Practical products and honest guidance for living independently.
          </p>
        </div>

        <FooterColumn title="Shop" links={shopByNeed} />
        <FooterColumn title="Support" links={supportLinks} />
        <FooterColumn title="Company" links={companyLinks} />

        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-display text-base font-bold text-content">Contact</h2>
          <ul className="mt-3 flex flex-col gap-3 text-sm text-content">
            <li>1-800-555-0123</li>
            <li>help@ablepath.example</li>
            <li>Mon to Fri, 9am – 5pm</li>
          </ul>

          <Link
            to="/support"
            className="mt-4 flex h-11 w-full items-center justify-center rounded-lg bg-action px-4 text-sm font-semibold text-content-on-action hover:bg-action-hover lg:w-fit"
          >
            Contact us
          </Link>

          <ul
            aria-hidden={socialLinks.every((item) => !item.href) || undefined}
            className="mt-3 flex gap-3"
          >
            {socialLinks.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                {href ? (
                  <a
                    href={href}
                    aria-label={label}
                    className={`${socialClass} hover:bg-surface-subtle`}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </a>
                ) : (
                  <span aria-hidden="true" className={socialClass}>
                    <Icon className="size-5" />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="mt-10 text-sm text-content md:mt-16">
        © {new Date().getFullYear()} AblePath. All rights reserved.
      </p>
    </footer>
  )
}

export default Footer
