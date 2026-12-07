import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// focus the h1 on every route change so screen readers announce the new page
function PageChange() {
  const { pathname, search, hash } = useLocation()
  const page = pathname + search
  const lastPage = useRef(page)

  useEffect(() => {
    // not on first load
    if (lastPage.current === page) return
    lastPage.current = page

    const target = hash && document.getElementById(hash.slice(1))
    if (target) {
      target.scrollIntoView()
      target.focus()
      return
    }

    window.scrollTo(0, 0)

    const heading = document.querySelector('main h1')
    if (heading) {
      heading.setAttribute('tabindex', '-1')
      heading.focus({ preventScroll: true })
    } else {
      document.getElementById('main-content')?.focus({ preventScroll: true })
    }
  }, [page, hash])

  return null
}

export default PageChange
