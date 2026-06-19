import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

const links: { label: string; path: string }[] = [
  { label: 'Home', path: '/' },
  { label: 'Features', path: '/features' },
  { label: 'Docs', path: '/docs' },
  { label: 'Pricing', path: '' },
  { label: 'Find Edge', path: '/edge' },
  { label: 'Tools', path: '/tools' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const handlePricing = () => {
    if (location.pathname === '/') {
      scrollTo('pricing')
    } else {
      navigate('/?scrollTo=pricing')
    }
  }

  return (
    <nav className={scrolled ? 'scrolled' : ''} role="navigation" aria-label="Main navigation">
      <div className="nav-logo" onClick={() => navigate('/')}>
        <img src="/mainlogo.png" alt="" style={{ height: 34, display: 'block', filter: 'brightness(0.35) sepia(1) hue-rotate(35deg) saturate(2)' }} />
        <span>NOYRIS</span>
      </div>
      <div className="nav-links">
        {links.map((l) => (
          <a
            key={l.label}
            onClick={() => {
              if (l.label === 'Pricing') {
                handlePricing()
              } else if (l.path === '/' && location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' })
              } else {
                navigate(l.path)
                window.scrollTo(0, 0)
              }
            }}
            style={{
              color: location.pathname === l.path ? '#1a1a18' : undefined,
              fontWeight: location.pathname === l.path ? 500 : undefined,
              cursor: 'pointer',
            }}
          >
            {l.label}
          </a>
        ))}
      </div>
      <div className="nav-btns">
        <button className="btn-solid" onClick={handlePricing} aria-label="Get NOYRIS for $249">
          Get NOYRIS — $249
        </button>
      </div>
    </nav>
  )
}
