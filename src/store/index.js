import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'
import accessibilityReducer, { initialState as defaultPrefs } from './acessibilitySlice'
import accountReducer from './accountSlice'
import uiReducer from './uiSlice'
import wishlistReducer from './wishlistSlice'
import products from '../data/product.json'

const PREFS_KEY = 'ablepath-preferences'
const ACCOUNT_KEY = 'ablepath-account'
const WISHLIST_KEY = 'ablepath-wishlist'
const CART_KEY = 'ablepath-cart'

function loadPrefs() {
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS_KEY))
    // ignore keys from older saves
    return { ...defaultPrefs, ...pickKnown(saved) }
  } catch {
    return defaultPrefs
  }
}

function loadUser() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNT_KEY))
  } catch {
    return null
  }
}

function loadWishlist() {
  try {
    const ids = JSON.parse(localStorage.getItem(WISHLIST_KEY))
    return Array.isArray(ids) ? ids : []
  } catch {
    return []
  }
}

// only ids are saved, prices come from product.json
function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY))
    if (!Array.isArray(saved)) return []
    return saved
      .map(({ id, quantity }) => {
        const product = products.find((item) => item.id === id)
        return product && quantity > 0 ? { ...product, quantity } : null
      })
      .filter(Boolean)
  } catch {
    return []
  }
}

function pickKnown(saved) {
  if (!saved || typeof saved !== 'object') return {}
  return Object.fromEntries(Object.entries(saved).filter(([key]) => key in defaultPrefs))
}

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    accessibility: accessibilityReducer,
    account: accountReducer,
    ui: uiReducer,
    wishlist: wishlistReducer,
  },
  preloadedState: {
    accessibility: loadPrefs(),
    account: { user: loadUser(), justSignedOut: false },
    wishlist: { ids: loadWishlist() },
    cart: { items: loadCart(), isOpen: false },
  },
})

let lastSaved = store.getState().accessibility
let lastUser = store.getState().account.user
let lastWishlist = store.getState().wishlist.ids
let lastCart = store.getState().cart.items

store.subscribe(() => {
  const cart = store.getState().cart.items
  if (cart !== lastCart) {
    lastCart = cart
    try {
      const saved = cart.map(({ id, quantity }) => ({ id, quantity }))
      localStorage.setItem(CART_KEY, JSON.stringify(saved))
    } catch {
      // ignore
    }
  }

  const wishlist = store.getState().wishlist.ids
  if (wishlist !== lastWishlist) {
    lastWishlist = wishlist
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist))
    } catch {
      // ignore
    }
  }

  const user = store.getState().account.user
  if (user !== lastUser) {
    lastUser = user
    try {
      if (user) localStorage.setItem(ACCOUNT_KEY, JSON.stringify(user))
      else localStorage.removeItem(ACCOUNT_KEY)
    } catch {
      // ignore
    }
  }

  const prefs = store.getState().accessibility
  if (prefs === lastSaved) return
  lastSaved = prefs
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(prefs))
  } catch {
    // ignore
  }
})
