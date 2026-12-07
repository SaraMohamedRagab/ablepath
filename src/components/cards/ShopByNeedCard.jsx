import { Link } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'
import { hasProducts } from '../../utils/hasProducts'

const cardClass = `flex h-full items-center gap-3.5 overflow-hidden rounded-xl border border-line bg-surface py-2.5 pl-2.5 pr-3.5 shadow-sm
  md:flex-col md:items-stretch md:gap-0 md:rounded-2xl md:p-0`

function ShopByNeedCard({ need }) {
  if (!hasProducts(need.id)) {
    return (
      <div className={cardClass}>
        <CardBody need={need} />
        <p className="shrink-0 text-sm font-semibold text-content-muted md:px-6 md:pb-6">
          Coming soon
        </p>
      </div>
    )
  }

  return (
    <Link to={need.link} className={cardClass}>
      <CardBody need={need} />
      <FiChevronRight className="size-5 shrink-0 md:hidden" aria-hidden="true" />
    </Link>
  )
}

function CardBody({ need }) {
  return (
    <>
      <img
        src={need.image}
        alt={need.alt}
        className="size-20 shrink-0 rounded-lg object-cover md:h-53 md:w-full md:rounded-none"
      />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5 md:gap-2 md:px-6 md:pt-5 md:pb-6">
        <h3 className="font-display text-xl font-bold text-content">{need.label}</h3>
        <p className="text-sm text-content-muted md:text-base">{need.description}</p>
      </div>
    </>
  )
}

export default ShopByNeedCard
