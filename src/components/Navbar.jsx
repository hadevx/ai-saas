import { useState, useEffect } from 'react';
import { Logo, MenuIcon, XIcon } from './icons';

const links = [
  { href: '#features',      label: 'الميزات' },
  { href: '#how',           label: 'كيف يعمل' },
  { href: '#testimonials',  label: 'العملاء' },
  { href: '#contact',       label: 'تواصل معنا' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen]         = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const close = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">

        {/* Logo — right side in RTL */}
        <a href="#hero" className="navbar__logo" onClick={close}>
          <Logo size={30} color="#FF6B00" />
          <span className="navbar__brand">مسار</span>
        </a>

        {/* Desktop links */}
        <nav className="navbar__links">
          {links.map(l => (
            <a key={l.href} href={l.href} className="navbar__link">{l.label}</a>
          ))}
        </nav>

        {/* Desktop CTAs */}
        <div className="navbar__actions">
          <a href="#contact" className="btn btn--ghost">تواصل معنا</a>
          <a href="#contact" className="btn btn--primary">ابدأ مجاناً</a>
        </div>

        {/* Mobile hamburger */}
        <button className="navbar__hamburger" onClick={() => setOpen(o => !o)} aria-label="القائمة">
          {open ? <XIcon /> : <MenuIcon />}
        </button>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile ${open ? 'navbar__mobile--open' : ''}`}>
        {links.map(l => (
          <a key={l.href} href={l.href} className="navbar__mobile-link" onClick={close}>{l.label}</a>
        ))}
        <a href="#contact" className="btn btn--primary" style={{ marginTop: 8 }} onClick={close}>
          ابدأ مجاناً
        </a>
      </div>
    </header>
  );
}
