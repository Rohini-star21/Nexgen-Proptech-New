// The ORIGINAL NexGen Proptech logo image (same file in light and dark theme).
// Only the plate behind it changes in dark theme - see .logo in styles.css
import logo from '../assets/logo.png'

export default function Logo() {
  return <img className="logo" src={logo} alt="NexGen Proptech" />
}
