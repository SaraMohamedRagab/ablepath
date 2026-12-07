import { createSlice } from '@reduxjs/toolkit'

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [],
    isOpen: false,
  },
  reducers: {
    addItems: (state, action) => {
      const existingItem = state.items.find((item) => item.id === action.payload.id)
      if (existingItem) {
        existingItem.quantity++
      } else {
        state.items.push({ ...action.payload, quantity: 1 })
      }
    },
    removeItems: (state, action) => {
      const removedItem = state.items.find((item) => item.id === action.payload.id)
      if (!removedItem) return

      if (removedItem.quantity <= 1) {
        state.items = state.items.filter((item) => item.id !== action.payload.id)
      } else {
        removedItem.quantity--
      }
    },
    clearCart: (state) => {
      state.items = []
    },

    openDrawer: (state) => {
      state.isOpen = true
    },

    closeDrawer: (state) => {
      state.isOpen = false
    },

    toggleDrawer: (state) => {
      state.isOpen = !state.isOpen
    },
  },
})

export const { addItems, removeItems, toggleDrawer, openDrawer, closeDrawer, clearCart } =
  cartSlice.actions
export default cartSlice.reducer
