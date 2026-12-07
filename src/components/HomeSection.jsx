import { useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { Cross } from './Ornaments.jsx';
import { prefersReducedMotion } from '../hooks/hooks.js';

export default function HomeSection({ onNavigate }) {
  const archRef = useRef(null);

  // Gentle parallax on the arch frame.
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (archRef.current && y < window.innerHeight * 1.2) {
        archRef.current.style.transform = `translate3d(0, ${y * 0.22}px, 0)`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero__ambient" aria-hidden="true">
        <span className="hero__blob hero__blob--a" />
        <span className="hero__blob hero__blob--b" />
        <span className="hero__blob hero__blob--c" />
      </div>

      <div className="hero__arch" ref={archRef} aria-hidden="true">
        <svg viewBox="0 0 400 600" preserveAspectRatio="none" fill="none">
          <path className="hero__arch-line" pathLength="1" d="M10 598V200C10 95 95 10 200 10s190 85 190 190v398" />
          <path className="hero__arch-line hero__arch-line--inner" pathLength="1" d="M24 598V204C24 107 103 26 200 26s176 81 176 178v394" />
        </svg>
      </div>

      <div className="hero__content">
        <div className="hero-anim" style={{ '--d': '0.1s' }}>
          <Cross className="hero__cross" size={34} />
        </div>

        <h1 id="hero-title" className="hero__names">
          <span className="hero__name hero-anim" style={{ '--d': '0.3s' }}>Kornepati Sowmya</span>
          <span className="hero__weds hero-anim" style={{ '--d': '0.55s' }}>
            <span className="hero__weds-line" />
            <em>Weds</em>
            <span className="hero__weds-line" />
          </span>
          <span className="hero__name hero-anim" style={{ '--d': '0.75s' }}>Makke Prabhu Prudhvi Raj</span>
        </h1>

        <p className="hero__invite hero-anim" style={{ '--d': '1s' }}>
          Together with our families, we invite you to celebrate our wedding.
        </p>

        <div className="hero__when hero-anim" style={{ '--d': '1.2s' }}>
          <span className="hero__date">Wednesday, 16 December 2026</span>
          <span className="hero__when-sep" aria-hidden="true" />
          <span className="hero__time">10:15 AM</span>
        </div>

        <div className="hero__actions hero-anim" style={{ '--d': '1.4s' }}>
          <a href="#invitation" className="btn btn--solid" onClick={(e) => { e.preventDefault(); onNavigate('invitation'); }}>
            View Invitation
          </a>
          <a href="#countdown" className="btn" onClick={(e) => { e.preventDefault(); onNavigate('countdown'); }}>
            Countdown
          </a>
        </div>
      </div>

      <a
        href="#invitation"
        className="hero__scroll hero-anim"
        style={{ '--d': '1.8s' }}
        onClick={(e) => { e.preventDefault(); onNavigate('invitation'); }}
        aria-label="Scroll to the invitation"
      >
        <span className="hero__scroll-line" />
        <ChevronDown size={16} strokeWidth={1.25} />
      </a>
    </section>
  );
}
