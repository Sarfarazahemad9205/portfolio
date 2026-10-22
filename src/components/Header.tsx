import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['Contact', '#contact']]

export function Header() {
  const [open, setOpen] = useState(false)
  return <header className="site-header">
    <a className="wordmark" href="#home" aria-label="Sarfaraz home">S<span>.</span></a>
    <nav className={open ? 'nav nav--open' : 'nav'} aria-label="Main navigation">
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let&apos;s connect <span>↗</span></a>
    </nav>
    <button className="menu-toggle" aria-label={open ? 'Close navigation' : 'Open navigation'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
  </header>
}
