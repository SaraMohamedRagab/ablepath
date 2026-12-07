import logoLight from '../../assets/logos/logo-light.png'
import logoDark from '../../assets/logos/logo-dark.png'

// only one of the two shows, depending on the theme (see index.css)
function Logo({ className = '' }) {
  return (
    <>
      <img src={logoLight} alt="AblePath home" className={`logo-light ${className}`} />
      <img src={logoDark} alt="AblePath home" className={`logo-dark ${className}`} />
    </>
  )
}

export default Logo
