import { createSlice } from '@reduxjs/toolkit'

export const THEMES = ['system', 'light', 'dark', 'high-contrast']
export const TEXT_SIZES = ['default', 'large', 'largest']
export const LINE_SPACINGS = ['default', 'wider', 'widest']

export const initialState = {
  theme: 'system', // "Match my device"
  textSize: 'default', // 100% | 112.5% | 125% of the user's own font size
  lineSpacing: 'default', // 1.5 | 1.8 | 2.0
  easyReadFont: false, // Atkinson Hyperlegible for all text
  pauseAnimations: false, // the device's reduce-motion setting is also respected in CSS
  underlineLinks: false,
}

const pick = (value, allowed, fallback) => (allowed.includes(value) ? value : fallback)

const accessibilitySlice = createSlice({
  name: 'accessibility',
  initialState,
  reducers: {
    setTheme(state, action) {
      state.theme = pick(action.payload, THEMES, state.theme)
    },
    setTextSize(state, action) {
      state.textSize = pick(action.payload, TEXT_SIZES, state.textSize)
    },
    setLineSpacing(state, action) {
      state.lineSpacing = pick(action.payload, LINE_SPACINGS, state.lineSpacing)
    },
    toggleEasyReadFont(state) {
      state.easyReadFont = !state.easyReadFont
    },
    togglePauseAnimations(state) {
      state.pauseAnimations = !state.pauseAnimations
    },
    toggleUnderlineLinks(state) {
      state.underlineLinks = !state.underlineLinks
    },
    resetAll() {
      return initialState
    },
  },
})

export const {
  setTheme,
  setTextSize,
  setLineSpacing,
  toggleEasyReadFont,
  togglePauseAnimations,
  toggleUnderlineLinks,
  resetAll,
} = accessibilitySlice.actions

export default accessibilitySlice.reducer
