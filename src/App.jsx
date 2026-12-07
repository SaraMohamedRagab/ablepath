import { Provider } from 'react-redux'
import { Routes, Route } from 'react-router-dom'
import { store } from './store'

import NavBar from './components/layout/NavBar.jsx'
import Footer from './components/layout/Footer.jsx'
import PageChange from './components/layout/PageChange.jsx'
import PrefrenceApplier from './components/layout/PrefrenceApplier.jsx'

import Homepage from './pages/Homepage.jsx'
import ProductDetailPage from './pages/ProductDetailPage.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import FinderPage from './pages/FinderPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import SignInPage from './pages/account/SignInPage.jsx'
import CreateAccountPage from './pages/account/CreateAccountPage.jsx'
import AccountPage from './pages/account/AccountPage.jsx'
import OrdersPage from './pages/account/OrdersPage.jsx'
import DetailsPage from './pages/account/DetailsPage.jsx'
import AddressesPage from './pages/account/AddressesPage.jsx'
import SignedInOnly from './components/layout/SignedInOnly.jsx'
import GuidesPage from './pages/GuidesPage.jsx'
import GuidePage from './pages/GuidePage.jsx'
import WishlistPage from './pages/WishlistPage.jsx'
import StoriesPage from './pages/StoriesPage.jsx'
import WriteReviewPage from './pages/WriteReviewPage.jsx'
import SupportPage from './pages/info/SupportPage.jsx'
import TrackOrderPage from './pages/info/TrackOrderPage.jsx'
import InfoPage from './pages/info/InfoPage.jsx'
import SearchPage from './pages/SearchPage.jsx'
import CheckoutPage from './pages/CheckoutPage.jsx'

function App() {
  return (
    <Provider store={store}>
      <PageChange />
      <PrefrenceApplier />
      <NavBar />

      <main id="main-content" tabIndex={-1} className="focus:outline-none">
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/products/:slug/review" element={<WriteReviewPage />} />
          <Route path="/find-what-fits-you" element={<FinderPage />} />
          <Route path="/account" element={<AccountPage />} />
          <Route path="/account/sign-in" element={<SignInPage />} />
          <Route path="/account/create" element={<CreateAccountPage />} />
          <Route
            path="/account/orders"
            element={
              <SignedInOnly>
                <OrdersPage />
              </SignedInOnly>
            }
          />
          <Route
            path="/account/details"
            element={
              <SignedInOnly>
                <DetailsPage />
              </SignedInOnly>
            }
          />
          <Route
            path="/account/addresses"
            element={
              <SignedInOnly>
                <AddressesPage />
              </SignedInOnly>
            }
          />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/guides" element={<GuidesPage />} />
          <Route path="/guides/:guideId" element={<GuidePage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route path="/stories" element={<StoriesPage />} />
          <Route path="/support" element={<SupportPage />} />
          <Route path="/track-order" element={<TrackOrderPage />} />
          <Route path="/about" element={<InfoPage key="about" pageId="about" />} />
          <Route
            path="/how-we-choose"
            element={<InfoPage key="how-we-choose" pageId="how-we-choose" />}
          />
          <Route path="/delivery" element={<InfoPage key="delivery" pageId="delivery" />} />
          <Route
            path="/accessibility"
            element={<InfoPage key="accessibility" pageId="accessibility" />}
          />
          <Route path="/privacy" element={<InfoPage key="privacy" pageId="privacy" />} />
          <Route path="/:needId" element={<CategoryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </Provider>
  )
}

export default App
