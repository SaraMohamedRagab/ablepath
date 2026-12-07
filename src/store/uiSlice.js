import { createSlice } from '@reduxjs/toolkit'

const uiSlice = createSlice({
  name: 'ui',
  initialState: { preferencesOpen: false },
  reducers: {
    openPreferences(state) {
      state.preferencesOpen = true
    },
    closePreferences(state) {
      state.preferencesOpen = false
    },
  },
})

export const { openPreferences, closePreferences } = uiSlice.actions
export default uiSlice.reducer
