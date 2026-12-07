import { useState } from 'react'
import {
  FiShoppingBag,
  FiSearch,
  FiHeart,
  FiUser,
  FiMenu,
  FiShoppingCart,
  FiSliders,
} from 'react-icons/fi'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'

import Logo from '../ui/Logo.jsx'
import CartDrawer from './CartDrawer.jsx'
import MobileMenu from './MobileMenu.jsx'
import MegaMenu from './MegaMenu.jsx'

import { useDispatch, useSelector } from 'react-redux'
import { openDrawer, closeDrawer } from '../../store/cartSlice.js'
import { openPreferences, closePreferences } from '../../store/uiSlice.js'
import AcessibilityLayout from '../layout/AcessibilityLayout.jsx'

function CartBadge({ count }) {
  if (count === 0) return null
  return (
    <span
      aria-hidden="true"
      className="absolute -top-2 -right-2.5 flex min-w-4.5 items-center justify-center rounded-full bg-action px-1 text-xs leading-4.5 font-bold text-content-on-action"
    >
      {count}
    </span>
  )
}

const headerButton =
  'flex h-13 w-14 shrink-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-lg text-xs font-medium text-content hover:bg-surface-subtle'

function NavBar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const cartOpen = useSelector((state) => state.cart.isOpen)
  const preferencesOpen = useSelector((state) => state.ui.preferencesOpen)
  const cartItems = useSelector((state) => state.cart.items)
  const itemCount = cartItems.reduce((total, item) => total + item.quantity, 0)
  const itemLabel = `${itemCount} ${itemCount === 1 ? 'item' : 'items'}`

  const dispatch = useDispatch()

  function handleCartOpen() {
    dispatch(openDrawer())
  }

  function handleCartClose() {
    dispatch(closeDrawer())
  }

  function handleSearchSubmit(event) {
    event.preventDefault()
    const query = new FormData(event.currentTarget).get('search').trim()
    navigate(`/search?q=${encodeURIComponent(query)}`)
  }

  return (
    <header className="relative z-40 bg-surface">
      <a
        href="#main-content"
        className={`
          sr-only
          focus:not-sr-only
          focus:fixed
          focus:left-4
          focus:top-4
          focus:z-50
          rounded-md
          bg-action
          px-4
          py-2
          text-content-on-action

        `}
      >
        Skip to main content
      </a>

      {/* Announcement strip */}
      <div className="focus-inverse bg-content px-4 py-2.5 text-center text-sm text-surface">
        <span className="md:hidden">Free shipping over $75 · </span>
        <span className="hidden md:inline">Free shipping on orders over $75 · Questions? </span>
        <span className="font-semibold">Call 1-800-555-0123</span>
        <span className="hidden md:inline">, Mon–Fri 9am–5pm</span>
      </div>

      {/* Mobile and tablet header */}
      <div className="lg:hidden">
        <div className="flex items-center gap-1 border-b border-line py-2 pr-3 pl-5">
          <Link to="/" className="shrink-0 rounded-md">
            <Logo className="h-auto w-28" />
          </Link>

          <button
            type="button"
            onClick={() => dispatch(openPreferences())}
            aria-haspopup="dialog"
            aria-expanded={preferencesOpen}
            aria-label="Settings: accessibility preferences"
            className={`${headerButton} ml-auto`}
          >
            <FiSliders aria-hidden="true" className="size-6" />
            <span aria-hidden="true">Settings</span>
          </button>

          <button
            type="button"
            onClick={handleCartOpen}
            aria-haspopup="dialog"
            aria-expanded={cartOpen}
            aria-controls="cart-drawer"
            className={headerButton}
          >
            <span className="relative">
              <FiShoppingCart aria-hidden="true" className="size-6" />
              <CartBadge count={itemCount} />
            </span>
            <span>
              Cart<span className="sr-only">, {itemLabel}</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            className={headerButton}
          >
            <FiMenu aria-hidden="true" className="size-6" />
            Menu
          </button>
        </div>

        <form
          role="search"
          aria-label="Site search"
          onSubmit={handleSearchSubmit}
          className="px-5 py-3"
        >
          <label htmlFor="mobile-site-search" className="sr-only">
            Search products
          </label>
          <div className="relative">
            <FiSearch
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-content-muted"
            />
            <input
              id="mobile-site-search"
              name="search"
              type="search"
              placeholder="Search products"
              className="h-12 w-full rounded-lg border-[1.5px] border-line-strong bg-surface pr-3.5 pl-11 text-content placeholder:text-content-muted"
            />
          </div>
        </form>
      </div>

      <MobileMenu
        key={pathname}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onOpenPreferences={() => dispatch(openPreferences())}
      />

      {/* Desktop header */}
      <div className="hidden lg:block">
        {/* Desktop top row */}
        <div className="border-y-2 border-line">
          <div className="mx-auto flex min-h-20 w-full items-center justify-between gap-4 px-5 xl:gap-6 xl:px-[max(2rem,calc(50%-37.5rem))]">
            {/* Desktop logo */}
            <Link to="/" className="shrink-0 rounded-md">
              <Logo className="h-auto w-32 xl:w-36" />
            </Link>

            {/* Desktop search */}
            <form
              role="search"
              aria-label="Site search"
              onSubmit={handleSearchSubmit}
              className="flex min-w-0 flex-1 items-center justify-center gap-2"
            >
              <div className="relative w-full max-w-xs xl:max-w-sm">
                <label htmlFor="desktop-site-search" className="sr-only">
                  Search accessibility products
                </label>

                <FiSearch
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-content-muted"
                />

                <input
                  id="desktop-site-search"
                  name="search"
                  type="search"
                  placeholder="Search accessibility products"
                  className={`
                    min-h-11
                    w-full
                    rounded-xl
                    border
                    border-line-strong
                    py-2
                    pl-10
                    pr-3
                    font-display

                  `}
                />
              </div>

              <button
                type="submit"
                className={`
                  min-h-11
                  shrink-0
                  rounded-md
                  border
                  border-line-strong
                  bg-surface
                  px-3
                  py-2
                  text-action
                  hover:bg-surface-subtle
                  xl:px-4

                `}
              >
                Search
              </button>
            </form>

            {/* Desktop utility navigation */}
            <nav aria-label="Account and shopping navigation" className="shrink-0">
              <ul className="flex items-center gap-1">
                <li>
                  <NavLink
                    to="/account"
                    className={`
                      flex
                      min-h-11
                      items-center
                      gap-2
                      rounded-md
                      px-2
                      py-2
                      hover:bg-surface-subtle
                      xl:px-3
                      aria-[current=page]:font-semibold
                      aria-[current=page]:text-action
                      aria-[current=page]:underline
                      aria-[current=page]:decoration-3
                      aria-[current=page]:underline-offset-8

                    `}
                  >
                    <FiUser aria-hidden="true" />
                    <span className="sr-only xl:not-sr-only">Account</span>
                  </NavLink>
                </li>

                <li>
                  <Link
                    to="/wishlist"
                    className={`
                      flex
                      min-h-11
                      items-center
                      gap-2
                      rounded-md
                      px-2
                      py-2
                      hover:bg-surface-subtle
                      xl:px-3

                    `}
                  >
                    <FiHeart aria-hidden="true" />
                    <span className="sr-only xl:not-sr-only">Wishlist</span>
                  </Link>
                </li>

                <li>
                  <button
                    type="button"
                    aria-expanded={cartOpen}
                    aria-controls="cart-drawer"
                    aria-haspopup="dialog"
                    onClick={handleCartOpen}
                    className={`
                      flex
                      min-h-11
                      items-center
                      gap-2
                      rounded-md
                      px-2
                      py-2
                      hover:bg-surface-subtle
                      xl:px-3

                    `}
                  >
                    <span className="relative xl:mr-2">
                      <FiShoppingBag aria-hidden="true" />
                      <CartBadge count={itemCount} />
                    </span>
                    <span className="sr-only xl:not-sr-only">Cart</span>
                    <span className="sr-only">, {itemLabel}</span>
                  </button>
                </li>
              </ul>
            </nav>

            {/* .............Accessibility Button Desktop ............ */}
            <button
              type="button"
              onClick={() => dispatch(openPreferences())}
              aria-haspopup="dialog"
              aria-expanded={preferencesOpen}
              className={`
                min-h-11
                shrink-0
                rounded-xl
                bg-action
                px-3
                cursor-pointer
                py-2
                text-content-on-action
                hover:bg-action-hover
                xl:px-4

              `}
            >
              <span className="xl:hidden">Preferences</span>
              <span className="hidden xl:inline">Accessibility preferences</span>
            </button>
          </div>
        </div>

        {/* Desktop navigation */}
        <MegaMenu key={pathname} />
      </div>

      {cartOpen && <CartDrawer isOpen={cartOpen} onClose={handleCartClose} />}

      {<AcessibilityLayout open={preferencesOpen} onClose={() => dispatch(closePreferences())} />}
    </header>
  )
}

export default NavBar
