import { useState, useEffect } from 'react';
import './Navbar.css';

const links = [
  { label: 'Home',     href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Process',  href: '#process' },
  { label: 'About',    href: '#about' },
  { label: 'Contact',  href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('#home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href) => {
    setActive(href);
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        {/* Logo */}
        <a href="#home" className="nav__logo" onClick={e => { e.preventDefault(); go('#home'); }} aria-label="Utsavira Events — Home">
          <img
            src="/logo.png"
            alt="Utsavira Events logo"
            className={`nav__logo-img ${scrolled ? 'nav__logo-img--glow' : ''}`}
            width="200" height="64"
          />
        </a>

        {/* Desktop links */}
        <ul className="nav__links" role="list">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`nav__link ${active === l.href ? 'nav__link--active' : ''}`}
                onClick={e => { e.preventDefault(); go(l.href); }}
                aria-current={active === l.href ? 'page' : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile center brand text — visible only on mobile */}
        <div className="nav__brand-center" aria-hidden="true">
          {'Utsavira'.split('').map((char, i) => (
            <span key={i} className="nav__brand-letter" style={{ animationDelay: `${i * 0.08}s` }}>
              {char}
            </span>
          ))}
        </div>

        {/* Right CTA */}
        <a href="#contact" className="nav__cta btn-primary" onClick={e => { e.preventDefault(); go('#contact'); }}>
          📞 Book Now
        </a>

        {/* Hamburger */}
        <button
          className={`nav__burger ${open ? 'nav__burger--open' : ''}`}
          onClick={() => setOpen(v => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          <span /><span /><span />
        </button>
      </nav>

      {/* Mobile overlay */}
      <div className={`nav-overlay ${open ? 'nav-overlay--open' : ''}`} role="dialog" aria-modal="true" aria-label="Mobile menu">
        <ul className="nav-overlay__links" role="list">
          {links.map((l, i) => (
            <li key={l.href} style={{ animationDelay: `${i * 0.07}s` }} className={open ? 'nav-overlay__item--in' : ''}>
              <a
                href={l.href}
                className="nav-overlay__link"
                onClick={e => { e.preventDefault(); go(l.href); }}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn-primary" style={{ marginTop: 32 }}
          onClick={e => { e.preventDefault(); go('#contact'); }}>
          Book Free Consultation
        </a>
        <p className="nav-overlay__tag">✦ Where Dreams Meet Elegance ✦</p>
      </div>
    </>
  );
}
