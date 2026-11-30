import logoBlack from '../assets/Sparta Black.png'
import InternalLink from './InternalLink'

export default function Logo() {
  return <InternalLink href="/" className="logo-lockup"><span className="logo-mark"><img src={logoBlack} alt="Sparta emblem" /></span><span>SPΛRTΛ</span></InternalLink>
}
