import { Link, Navigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  FiTruck,
  FiPackage,
  FiHeart,
  FiSliders,
  FiUser,
  FiHome,
  FiPhone,
  FiChevronRight,
} from 'react-icons/fi'
import BreadCrumbs from '../../components/ui/BreadCrumbs'
import products from '../../data/product.json'
import orders from '../../data/orders.json'
import { signOut } from '../../store/accountSlice'
import { addItems, openDrawer } from '../../store/cartSlice'
import { openPreferences } from '../../store/uiSlice'
import { productSlug } from '../../utils/productSlug'

// sample data for now
const latestOrder = {
  ...orders[0],
  product: products.find((p) => p.id === orders[0].productId),
}

const tasks = [
  {
    title: 'Your orders',
    text: 'Track, return or buy again.',
    icon: FiPackage,
    to: '/account/orders',
  },
  { title: 'Saved for later', icon: FiHeart, to: '/wishlist' },
  {
    title: 'Accessibility preferences',
    text: 'Text size, contrast and motion. Saved to your account, so they work on any device.',
    icon: FiSliders,
    opensPreferences: true,
  },
  {
    title: 'Personal details',
    text: 'Name, email, phone and password.',
    icon: FiUser,
    to: '/account/details',
  },
  {
    title: 'Addresses and payment',
    text: 'Where we deliver and how you pay.',
    icon: FiHome,
    to: '/account/addresses',
  },
  {
    title: 'Help and contact',
    text: 'Call 1-800-555-0123, Mon to Fri, 9am to 5pm.',
    icon: FiPhone,
    to: '/support',
  },
]

const secondaryButton =
  'inline-flex min-h-12 cursor-pointer items-center justify-center rounded-lg border-[1.5px] border-action bg-surface px-5 font-semibold text-action hover:bg-action-subtle'

function AccountPage() {
  const { user, justSignedOut } = useSelector((state) => state.account)
  const savedCount = useSelector((state) => state.wishlist.ids.length)
  const dispatch = useDispatch()

  if (!user) return <Navigate to={justSignedOut ? '/' : '/account/sign-in'} replace />

  const firstName = user.name.split(' ')[0]
  const { product } = latestOrder

  function handleSignOut() {
    dispatch(signOut())
  }

  function buyAgain() {
    dispatch(addItems(product))
    dispatch(openDrawer())
  }

  return (
    <div className="bg-surface-subtle px-5 pt-8 pb-16 md:pb-24">
      <title>Your account – AblePath</title>
      <div className="mx-auto flex max-w-250 flex-col gap-8">
        <BreadCrumbs items={[{ label: 'Home', to: '/' }, { label: 'Your account' }]} />

        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-display text-4xl font-bold text-content">Hello, {firstName}</h1>
            <p className="mt-1 text-content-muted">Signed in as {user.email}</p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            className={`${secondaryButton} self-start sm:self-auto`}
          >
            Sign out
          </button>
        </div>

        <section
          aria-labelledby="latest-order"
          className="flex flex-col gap-4 rounded-2xl border border-line bg-surface p-5 md:p-7"
        >
          <h2 id="latest-order" className="font-display text-2xl font-bold text-content">
            Your latest order
          </h2>
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:gap-6">
            <div className="flex flex-1 items-center gap-5">
              <img
                src={product.image}
                alt=""
                className="size-24 shrink-0 rounded-lg bg-surface-subtle object-cover"
              />
              <div className="flex flex-col gap-1.5">
                <h3 className="font-display text-xl font-bold text-content">
                  <Link to={`/products/${productSlug(product)}`} className="hover:underline">
                    {product.name}
                  </Link>
                </h3>
                <p className="text-sm text-content-muted">
                  Order {latestOrder.number} · Placed {latestOrder.placed}
                </p>
                <p className="flex items-start gap-2 font-semibold text-success">
                  <FiTruck aria-hidden="true" className="mt-1 size-5 shrink-0" />
                  {latestOrder.status}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button type="button" onClick={buyAgain} className={secondaryButton}>
                Buy again<span className="sr-only">, order {latestOrder.number}</span>
              </button>
              <Link
                to="/account/orders"
                className="inline-flex min-h-12 items-center justify-center rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
              >
                Track order<span className="sr-only"> {latestOrder.number}</span>
              </Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="account-tasks" className="flex flex-col gap-6">
          <h2 id="account-tasks" className="font-display text-2xl font-bold text-content">
            What would you like to do?
          </h2>
          <ul className="grid gap-4 md:grid-cols-2">
            {tasks.map((task) => (
              <li key={task.title}>
                <TaskCard
                  task={task.to === '/wishlist' ? { ...task, text: savedText(savedCount) } : task}
                  onOpenPreferences={() => dispatch(openPreferences())}
                />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

function savedText(count) {
  if (count === 0) return 'Nothing saved yet.'
  return `${count} ${count === 1 ? 'item' : 'items'} in your wishlist.`
}

function TaskCard({ task, onOpenPreferences }) {
  const Icon = task.icon
  const cardClass =
    'flex h-full w-full cursor-pointer items-center gap-4 rounded-xl border border-line bg-surface p-6 text-left hover:border-action'

  const content = (
    <>
      <span
        aria-hidden="true"
        className="grid size-12 shrink-0 place-items-center rounded-full bg-action-subtle text-action"
      >
        <Icon className="size-6" />
      </span>
      <span className="flex flex-1 flex-col gap-1">
        <span className="font-display text-xl font-bold text-content">{task.title}</span>
        <span className="text-content-muted">{task.text}</span>
      </span>
      <FiChevronRight aria-hidden="true" className="size-6 shrink-0 text-content" />
    </>
  )

  if (task.opensPreferences) {
    return (
      <button
        type="button"
        onClick={onOpenPreferences}
        aria-haspopup="dialog"
        className={cardClass}
      >
        {content}
      </button>
    )
  }

  return (
    <Link to={task.to} className={cardClass}>
      {content}
    </Link>
  )
}

export default AccountPage
