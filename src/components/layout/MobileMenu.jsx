import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  FiX,
  FiChevronDown,
  FiChevronUp,
  FiChevronRight,
  FiUser,
  FiHeart,
  FiSliders,
} from 'react-icons/fi'

import Logo from '../ui/Logo.jsx'
import shopByNeed from '../../data/shopByNeed.json'
import { hasProducts } from '../../utils/hasProducts'
import navigation from '../../data/navigation.json'

const rowClass =
  'flex w-full cursor-pointer items-center gap-3 border-b border-line px-5 py-4 text-left text-lg font-semibold text-content'

function MobileMenu({ open, onClose, onOpenPreferences }) {
  const dialogRef = useRef(null)
  const { pathname } = useLocation()

  const currentNeed = shopByNeed.find((need) => pathname.startsWith(need.link))
  const [expanded, setExpanded] = useState(currentNeed?.id ?? null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])

  // close before the new page renders, otherwise the dialog pulls focus back to Menu
  function closeNow() {
    dialogRef.current.close()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Menu"
      onClose={onClose}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-surface p-0 text-content"
    >
      <div className="flex items-center gap-2 border-b border-line py-2 pr-3 pl-5">
        <Link to="/" onClick={closeNow} className="shrink-0 rounded-md">
          <Logo className="h-auto w-28" />
        </Link>

        <button
          type="button"
          onClick={closeNow}
          aria-label="Close menu"
          className="ml-auto flex h-13 w-14 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg hover:bg-surface-subtle"
        >
          <FiX aria-hidden="true" className="size-6" />
          <span aria-hidden="true" className="text-xs font-medium">
            Close
          </span>
        </button>
      </div>

      <nav aria-label="Main" className="focus-inset py-2">
        <ul>
          {shopByNeed.map((need) => {
            if (!hasProducts(need.id)) {
              return (
                <li
                  key={need.id}
                  className="flex items-center gap-3 border-b border-line px-5 py-4 text-lg font-semibold text-content-muted"
                >
                  <span className="flex-1">{need.label}</span>
                  <span className="text-base font-normal">Coming soon</span>
                </li>
              )
            }

            if (need.tasks.length === 0) {
              return (
                <li key={need.id}>
                  <Link to={need.link} onClick={closeNow} className={rowClass}>
                    <span className="flex-1">{need.label}</span>
                    <FiChevronRight aria-hidden="true" className="size-6" />
                  </Link>
                </li>
              )
            }

            const isOpen = expanded === need.id
            const listId = `menu-${need.id}`

            return (
              <li key={need.id} className={isOpen ? 'border-b border-line bg-surface-subtle' : ''}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={listId}
                  onClick={() => setExpanded(isOpen ? null : need.id)}
                  className={
                    isOpen
                      ? `${rowClass} border-b-0 border-l-4 border-l-action text-action`
                      : rowClass
                  }
                >
                  <span className="flex-1">{need.label}</span>
                  {isOpen ? (
                    <FiChevronUp aria-hidden="true" className="size-6" />
                  ) : (
                    <FiChevronDown aria-hidden="true" className="size-6" />
                  )}
                </button>

                <ul id={listId} hidden={!isOpen} className="pr-5 pb-3 pl-9">
                  {need.tasks.map((task) => (
                    <li key={task.id}>
                      <Link
                        to={`${need.link}?task=${task.id}`}
                        onClick={closeNow}
                        className="block py-3 text-lg text-content"
                      >
                        {task.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      to={need.link}
                      onClick={closeNow}
                      className="inline-flex items-center gap-2 py-3 text-lg font-semibold text-action"
                    >
                      Shop all {need.label}
                      <FiChevronRight aria-hidden="true" className="size-5" />
                    </Link>
                  </li>
                </ul>
              </li>
            )
          })}

          {navigation.primary.map((item) => (
            <li key={item.href}>
              <Link to={item.href} onClick={closeNow} className={rowClass}>
                <span className="flex-1">{item.label}</span>
                <FiChevronRight aria-hidden="true" className="size-6" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <ul className="focus-inset bg-surface-subtle pt-4 pb-2">
        <li>
          <Link
            to="/account"
            onClick={closeNow}
            className="flex items-center gap-3.5 px-5 py-3.5 font-semibold text-content"
          >
            <FiUser aria-hidden="true" className="size-6" />
            Account and sign in
          </Link>
        </li>
        <li>
          <Link
            to="/wishlist"
            onClick={closeNow}
            className="flex items-center gap-3.5 px-5 py-3.5 font-semibold text-content"
          >
            <FiHeart aria-hidden="true" className="size-6" />
            Wishlist
          </Link>
        </li>
        <li>
          <button
            type="button"
            onClick={onOpenPreferences}
            aria-haspopup="dialog"
            className="flex w-full cursor-pointer items-center gap-3.5 px-5 py-3.5 text-left font-semibold text-content"
          >
            <FiSliders aria-hidden="true" className="size-6" />
            Accessibility preferences
          </button>
        </li>
      </ul>

      <div className="flex flex-col gap-3 bg-surface-subtle px-5 pt-6 pb-8">
        <Link
          to="/find-what-fits-you"
          onClick={closeNow}
          className="flex min-h-12 items-center justify-center rounded-lg bg-action px-5 font-semibold text-content-on-action hover:bg-action-hover"
        >
          Find what fits you
        </Link>
        <p>
          Need help? Call <span className="font-semibold">1-800-555-0123</span>
          <span className="block text-sm text-content-muted">Mon to Fri, 9am to 5pm</span>
        </p>
      </div>
    </dialog>
  )
}

export default MobileMenu
