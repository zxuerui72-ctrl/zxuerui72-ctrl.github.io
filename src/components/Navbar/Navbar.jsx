import React, { useState, useEffect } from 'react'
import './Navbar.css'

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Works', href: '#works' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => item.href.slice(1))

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { threshold: 0.3 }
    )

    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className="navbar">
      <a href="#home" className="navbar__logo" onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}>
        ZHANGXUERUI
      </a>

      <div className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className={`navbar__link ${activeSection === item.href.slice(1) ? 'navbar__link--active' : ''}`}
            onClick={(e) => { e.preventDefault(); handleNavClick(item.href) }}
          >
            {item.label}
          </a>
        ))}
      </div>

      <button
        className="btn-pill navbar__cta"
        onClick={() => handleNavClick('#contact')}
      >
        Contact Me
      </button>

      <button
        className="navbar__menu-btn"
        aria-label="Toggle menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span className="material-symbols-outlined">
          {menuOpen ? 'close' : 'menu'}
        </span>
      </button>
    </nav>
  )
}

export default Navbar
