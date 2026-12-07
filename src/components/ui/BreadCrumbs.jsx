import { Link } from 'react-router-dom'

function BreadCrumbs({ items }) {
  return (
    <nav aria-label="Breadcrumbs">
      <ol className=" flex flex-row  flex-wrap">
        {items.map((item, index) => {
          const isLastItem = index === items.length - 1

          return (
            <li className="px-2" key={item.label}>
              {isLastItem ? (
                <span className=" text-content-muted text-sm" aria-current="page">
                  {item.label}
                </span>
              ) : (
                <>
                  <Link className="text-action underline underline-offset-4 text-sm" to={item.to}>
                    {item.label}
                  </Link>
                  <span className="px-4" aria-hidden="true">
                    /
                  </span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
export default BreadCrumbs
