import { createSlice } from '@reduxjs/toolkit'

// no backend yet, this only keeps the user in localStorage
const accountSlice = createSlice({
  name: 'account',
  // lets the homepage show the signed out message once
  initialState: { user: null, justSignedOut: false },
  reducers: {
    signIn(state, action) {
      state.user = action.payload // { name, email }
      state.justSignedOut = false
    },
    updateUser(state, action) {
      state.user = { ...state.user, ...action.payload }
    },
    signOut(state) {
      state.user = null
      state.justSignedOut = true
    },
    signOutNoticeShown(state) {
      state.justSignedOut = false
    },
  },
})

export const { signIn, updateUser, signOut, signOutNoticeShown } = accountSlice.actions
export default accountSlice.reducer
