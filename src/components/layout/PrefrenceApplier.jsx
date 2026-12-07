import { useSelector } from 'react-redux'
import { useEffect } from 'react'

function PrefrenceApplier() {
  const prefs = useSelector((state) => state.accessibility)

  useEffect(() => {
    const html = document.documentElement

    html.classList.toggle('underline-links', prefs.underlineLinks)
    html.classList.toggle('easy-read', prefs.easyReadFont)
    html.classList.toggle('pause-animations', prefs.pauseAnimations)

    html.dataset.theme = prefs.theme
    html.dataset.textSize = prefs.textSize
    html.dataset.lineSpacing = prefs.lineSpacing
  }, [prefs])

  return null
}

export default PrefrenceApplier
