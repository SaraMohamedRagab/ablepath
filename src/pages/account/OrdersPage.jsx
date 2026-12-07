import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { FiTruck, FiCheckCircle } from 'react-icons/fi'
import PageShell from '../../components/layout/PageShell'
import orders from '../../data/orders.json'
import products from '../../data/product.json'
import { addItems, openDrawer } from '../../store/cartSlice'
import { productSlug } from '../../utils/productSlug'

const accountCrumbs = [
  { label: 'Home', to: '/' },
  { label: 'Your account', to: '/account' },
  { label: 'Your orders' },
]

function OrdersPage() {
  const dispatch = useDispatch()

  function buyAgain(product) {
    dispatch(addItems(product))
    dispatch(openDrawer())
  }

  return (
    <PageShell title="Your orders" intro="Track, return or buy again." crumbs={accountCrumbs}>
      <ul className="flex flex-col gap-4">
        {orders.map((order) => {
          const product = products.find((p) => p.id === order.productId)
          const Icon = order.delivered ? FiCheckCircle : FiTruck

          return (
            <li key={order.number}>
              <article
                aria-labelledby={`order-${order.number}`}
                className="flex flex-col gap-5 rounded-2xl border border-line bg-surface p-5 md:flex-row md:items-center md:p-7"
              >
                <img
                  src={product.image}
                  alt=""
                  className="size-24 shrink-0 rounded-lg object-cover"
                />
                <div className="flex flex-1 flex-col gap-1.5">
                  <h2
                    id={`order-${order.number}`}
                    className="font-display text-xl font-bold text-content"
                  >
                    Order {order.number}
                  </h2>
                  <p className="text-content">
                    <Link
                      to={`/products/${productSlug(product)}`}
                      className="text-action underline"
                    >
                      {product.name}
                    </Link>
                    <span className="text-content-muted"> · Placed {order.placed}</span>
                  </p>
                  <p className="flex items-start gap-2 font-semibold text-success">
                    <Icon aria-hidden="true" className="mt-1 size-5 shrink-0" />
                    {order.status}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => buyAgain(product)}
                    className="min-h-12 cursor-pointer rounded-lg border-[1.5px] border-action bg-surface px-5 font-semibold text-action hover:bg-action-subtle"
                  >
                    Buy again<span className="sr-only">, order {order.number}</span>
                  </button>
                  {order.delivered ? (
                    <Link
                      to="/delivery"
                      className="flex min-h-12 items-center rounded-lg border-[1.5px] border-action bg-surface px-5 font-semibold text-action hover:bg-action-subtle"
                    >
                      Return an item<span className="sr-only"> from order {order.number}</span>
                    </Link>
                  ) : (
                    <Link
                      to="/track-order"
                      className="flex min-h-12 items-center rounded-lg bg-action px-6 font-semibold text-content-on-action hover:bg-action-hover"
                    >
                      Track order<span className="sr-only"> {order.number}</span>
                    </Link>
                  )}
                </div>
              </article>
            </li>
          )
        })}
      </ul>
    </PageShell>
  )
}

export default OrdersPage
