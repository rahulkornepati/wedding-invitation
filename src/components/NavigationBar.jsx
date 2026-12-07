import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Cross } from './Ornaments.jsx';

export default function NavigationBar({ sections, active, onNavigate, musicSlot }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Mobile menu: lock scroll, close on Escape and when returning to desktop width.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 900px)');
    const onMq = () => mq.matches && setOpen(false);
    document.body.classList.add('menu-open');
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      document.body.classList.remove('menu-open');
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    onNavigate(id);
  };

  const links = (variant) =>
    sections.map(({ id, label }, i) => (
      <li key={id} style={{ '--n': i }}>
        <a
          href={`#${id}`}
          className={`${variant}__link ${active === id ? 'is-active' : ''}`}
          aria-current={active === id ? 'true' : undefined}
          onClick={(e) => go(e, id)}
          tabIndex={variant === 'drawer' && !open ? -1 : undefined}
        >
          {variant === 'drawer' && <span className="drawer__num">0{i + 1}</span>}
          {label}
        </a>
      </li>
    ));

  return (
    <>
      <header className={`nav ${scrolled ? 'nav--scrolled' : ''} ${open ? 'nav--open' : ''}`}>
        <div className="nav__inner">
          <a href="#home" className="nav__brand" onClick={(e) => go(e, 'home')} aria-label="Sowmya and Prabhu Prudhvi Raj, back to top">
            <span>S</span>
            <Cross className="nav__brand-cross" size={16} />
            <span>P</span>
          </a>

          <nav aria-label="Primary" className="nav__desktop">
            <ul className="nav__links">{links('nav')}</ul>
          </nav>

          <div className="nav__tools">
            {musicSlot}
            <button
              type="button"
              className="nav__toggle"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={20} strokeWidth={1.25} /> : <Menu size={20} strokeWidth={1.25} />}
            </button>
          </div>
        </div>
      </header>

      <div id="mobile-menu" className={`drawer ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          <ul className="drawer__links">{links('drawer')}</ul>
        </nav>
        <div className="drawer__foot">
          <Cross size={18} />
          <span>16 · 12 · 2026</span>
        </div>
      </div>
    </>
  );
}
