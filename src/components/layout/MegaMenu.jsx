import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { FiChevronDown, FiChevronUp, FiArrowRight } from 'react-icons/fi'

import shopByNeed from '../../data/shopByNeed.json'
import navigation from '../../data/navigation.json'
import products from '../../data/product.json'
import guides from '../../data/guides.json'
import { productSlug } from '../../utils/productSlug.js'
import { hasProducts } from '../../utils/hasProducts'

const tabClass =
  'flex cursor-pointer items-center gap-1 border-b-3 px-3 py-4 font-medium text-content'
const activeTab = 'border-action font-semibold text-action'
const linkClass = 'block py-2 font-medium text-content hover:text-action hover:underline'

function MegaMenu() {
  const [openId, setOpenId] = useState(null)
  const navRef = useRef(null)
  const buttonRefs = useRef({})
  const { pathname } = useLocation()

  // Escape or a click outside closes it
  useEffect(() => {
    if (!openId) return

    function handleKeyDown(event) {
      if (event.key !== 'Escape') return
      buttonRefs.current[openId]?.focus()
      setOpenId(null)
    }

    function handlePointerDown(event) {
      if (!navRef.current.contains(event.target)) setOpenId(null)
    }

    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('pointerdown', handlePointerDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [openId])

  // close when tabbing out of the nav
  function handleBlur(event) {
    const next = event.relatedTarget
    if (next && !navRef.current.contains(next)) setOpenId(null)
  }

  return (
    <nav
      ref={navRef}
      aria-label="Primary navigation"
      onBlur={handleBlur}
      className="relative border-b border-line"
    >
      <ul className="flex items-center gap-2 px-5 xl:px-[max(2rem,calc(50%-37.5rem))]">
        {shopByNeed.map((need) => {
          if (!hasProducts(need.id)) {
            return (
              <li
                key={need.id}
                className="border-b-3 border-transparent px-3 py-4 font-medium text-content-muted"
              >
                {need.label}
              </li>
            )
          }

          const isOpen = openId === need.id
          const isCurrent = pathname.startsWith(need.link)

          return (
            <li key={need.id}>
              <button
                ref={(el) => (buttonRefs.current[need.id] = el)}
                type="button"
                aria-expanded={isOpen}
                aria-controls={`mega-${need.id}`}
                onClick={() => setOpenId(isOpen ? null : need.id)}
                className={`${tabClass} ${isOpen || isCurrent ? activeTab : 'border-transparent'}`}
              >
                {need.label}
                {isOpen ? (
                  <FiChevronUp aria-hidden="true" className="size-4" />
                ) : (
                  <FiChevronDown aria-hidden="true" className="size-4" />
                )}
              </button>

              {/* panel goes right after its button for the tab order */}
              <Panel need={need} hidden={!isOpen} onLinkClick={() => setOpenId(null)} />
            </li>
          )
        })}

        {navigation.primary.map((item) => (
          <li key={item.href}>
            <NavLink
              to={item.href}
              className={({ isActive }) =>
                `${tabClass} ${isActive ? activeTab : 'border-transparent'}`
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Panel({ need, hidden, onLinkClick }) {
  const popular = products
    .filter((product) => product.category === need.id)
    .sort((a, b) => b.reviewCount - a.reviewCount)
    .slice(0, 4)
  const guide = guides.find((item) => item.id === need.guide)

  return (
    <div
      id={`mega-${need.id}`}
      hidden={hidden}
      className="absolute inset-x-0 top-full z-30 border-b border-line bg-surface py-10 shadow-[0_16px_32px_-8px_rgba(15,23,41,0.12)]"
    >
      <div className="mx-auto flex max-w-300 items-start gap-12 px-5">
        <div className="w-58">
          <p id={`${need.id}-tasks`} className="text-xs font-medium text-content-muted">
            Shop by task
          </p>
          {need.tasks.length > 0 ? (
            <ul aria-labelledby={`${need.id}-tasks`} className="mt-4 flex flex-col gap-1">
              {need.tasks.map((task) => (
                <li key={task.id}>
                  <Link
                    to={`${need.link}?task=${task.id}`}
                    onClick={onLinkClick}
                    className={linkClass}
                  >
                    {task.label}
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 py-2 font-medium text-content">{need.description}</p>
          )}
          <Link
            to={need.link}
            onClick={onLinkClick}
            className="mt-2 inline-flex items-center gap-2 pt-2 font-semibold text-action hover:underline"
          >
            Shop all {need.label}
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>

        {popular.length > 0 && (
          <div className="w-58">
            <p id={`${need.id}-popular`} className="text-xs font-medium text-content-muted">
              Popular in {need.label}
            </p>
            <ul aria-labelledby={`${need.id}-popular`} className="mt-4 flex flex-col gap-1">
              {popular.map((product) => (
                <li key={product.id}>
                  <Link
                    to={`/products/${productSlug(product)}`}
                    onClick={onLinkClick}
                    className={linkClass}
                  >
                    {product.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="w-58">
          <p id={`${need.id}-help`} className="text-xs font-medium text-content-muted">
            Help choosing
          </p>
          <ul aria-labelledby={`${need.id}-help`} className="mt-4 flex flex-col gap-1">
            <li>
              <Link to="/find-what-fits-you" onClick={onLinkClick} className={linkClass}>
                Find what fits you
              </Link>
            </li>
            <li>
              <Link to="/guides" onClick={onLinkClick} className={linkClass}>
                All guides
              </Link>
            </li>
            <li className="py-2 font-medium text-content">Call 1-800-555-0123</li>
          </ul>
        </div>

        {guide && (
          <Link
            to={guide.href}
            onClick={onLinkClick}
            className="group ml-auto flex w-80 flex-col overflow-hidden rounded-xl border border-line bg-surface-subtle"
          >
            <img src={guide.image} alt="" className="h-37.5 w-full object-cover" />
            <span className="flex flex-col gap-2 px-5 pt-4 pb-5">
              <span className="text-xs font-medium text-content-muted uppercase">
                Guide · {guide.readTime}
              </span>
              <span className="font-display text-xl leading-7 font-bold text-content">
                {guide.title}
              </span>
              <span
                aria-hidden="true"
                className="inline-flex items-center gap-2 font-semibold text-action group-hover:underline"
              >
                Read the guide
                <FiArrowRight aria-hidden="true" />
              </span>
            </span>
          </Link>
        )}
      </div>
    </div>
  )
}

export default MegaMenu
