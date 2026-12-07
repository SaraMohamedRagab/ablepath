import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { signOutNoticeShown } from '../store/accountSlice'
import HelpSection from '../components/sections/HelpSection.jsx'
import ExpertBuying from '../components/sections/ExpertBuying.jsx'
import UserStories from '../components/sections/UserStories.jsx'
import NewsLetter from '../components/sections/NewsLetter.jsx'
import Hero from '../components/sections/Hero.jsx'
import ProductList from '../components/sections/ProductList.jsx'
import ShopByNeed from '../components/sections/ShopByNeed.jsx'

function Homepage() {
  const justSignedOut = useSelector((state) => state.account.justSignedOut)
  const dispatch = useDispatch()
  const [message, setMessage] = useState('')

  // short delay so the live region picks up the message
  useEffect(() => {
    if (!justSignedOut) return
    const timer = setTimeout(() => {
      setMessage('You are signed out. See you soon.')
      dispatch(signOutNoticeShown())
    }, 300)
    return () => clearTimeout(timer)
  }, [justSignedOut, dispatch])

  return (
    <>
      <title>AblePath – accessible products for everyday life</title>

      <p
        role="status"
        className="bg-action-subtle px-5 py-3 text-center font-semibold text-content empty:hidden"
      >
        {message}
      </p>

      <Hero />
      <ShopByNeed />
      <ProductList />
      <HelpSection />
      <ExpertBuying />
      <UserStories />
      <NewsLetter />
    </>
  )
}

export default Homepage
