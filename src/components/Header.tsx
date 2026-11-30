import { useState } from 'react'
import Arrow from './Arrow'
import InternalLink from './InternalLink'
import Logo from './Logo'

export default function Header({ current }: { current: string }) {
  const [open, setOpen] = useState(false)
  const active = current === 'about' ? '/about' : current === 'brand' ? '/brand' : '/'
  return <header className="site-header"><Logo /><button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setOpen(!open)}><span /><span /></button><nav className={open ? 'main-nav is-open' : 'main-nav'}><InternalLink href="/" className={active === '/' ? 'active' : ''}>Home</InternalLink><InternalLink href="/about" className={active === '/about' ? 'active' : ''}>About &amp; Contact</InternalLink><InternalLink href="/brand" className={active === '/brand' ? 'active' : ''}>Brand Lab</InternalLink><InternalLink href="/contact" className="nav-cta">Get Started <Arrow /></InternalLink></nav></header>
}
