import { useEffect, useState } from 'react'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.getElementById(href.substring(1))
    if (target) {
      const pos = target.getBoundingClientRect().top + window.pageYOffset - 80
      window.scrollTo({ top: pos, behavior: 'smooth' })
    }
  }

  const links = [
    { href: '#home', label: 'Início' },
    { href: '#sobre', label: 'Sobre' },
    { href: '#habilidades', label: 'Habilidades' },
    { href: '#projetos', label: 'Projetos' },
    { href: '#contato', label: 'Contato' },
  ]

  return (
    <header className={`header${scrolled ? ' scrolled' : ''}`} id="header">
      <div className="container">
        <div className="logo">
          <h1>O<span>.</span>Leal</h1>
        </div>
        <nav className="nav">
          <button
            className={`nav-toggle${menuOpen ? ' active' : ''}`}
            aria-label="Toggle navigation"
            onClick={() => setMenuOpen(v => !v)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
          <ul className={`nav-menu${menuOpen ? ' active' : ''}`}>
            {links.map(l => (
              <li key={l.href}>
                <a href={l.href} className="nav-link" onClick={(e) => handleLinkClick(e, l.href)}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
