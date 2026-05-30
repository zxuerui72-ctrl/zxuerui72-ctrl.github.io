import React from 'react'
import './Footer.css'

const FOOTER_LINKS = [
  { label: 'LinkedIn', href: '#' },
  { label: 'GitHub', href: '#' },
  { label: 'Layers', href: '#' },
  { label: 'Email', href: 'mailto:hello@zhangxuerui.com' },
]

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <button className="footer__logo" onClick={scrollToTop}>
          ZHANGXUERUI
        </button>

        <div className="footer__links">
          {FOOTER_LINKS.map((link) => (
            <a key={link.label} href={link.href} className="footer__link">
              {link.label}
            </a>
          ))}
        </div>

        <p className="footer__copyright">
          &copy; 2026 ZHANGXUERUI. All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
