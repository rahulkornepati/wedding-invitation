import { useCallback, useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../hooks/hooks.js';
import { Cross } from './Ornaments.jsx';
import '../styles/envelope.css';

/*
 * Cinematic envelope opening.
 *
 * Before the click (about 2 s): the envelope fades and drifts into place, the
 * light blooms and the wax seal catches a golden glint.
 *
 * After the click (about 8.3 s in total):
 *   0.0 s  seal   - the wax seal cracks into two halves and falls away
 *   0.7 s  flap   - the flap rotates back in 3D, revealing the lining
 *   2.3 s  rise   - the invitation card glides up out of the envelope
 *   4.5 s  present- the envelope sinks away; the card settles centre stage
 *   6.6 s  expand - the card blooms outward as the website is revealed
 *   8.3 s  done   - the intro unmounts
 */
const ORDER = ['idle', 'seal', 'flap', 'rise', 'present', 'expand', 'done'];
const TIMELINE = [
  ['seal', 0],
  ['flap', 700],
  ['rise', 2300],
  ['present', 4500],
  ['expand', 6600],
  ['done', 8300],
];

// Deterministic, slightly irregular wax-seal outline.
const SEAL_PATH = (() => {
  const pts = [];
  const n = 96;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 45 + 2.1 * Math.sin(a * 9) + 1.2 * Math.sin(a * 23 + 1.3) + 0.8 * Math.cos(a * 5);
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`);
  }
  return `M${pts.join('L')}Z`;
})();

function WaxSeal() {
  return (
    <svg viewBox="0 0 100 100" className="seal-svg" aria-hidden="true">
      <defs>
        <radialGradient id="waxFill" cx="38%" cy="32%" r="75%">
          <stop offset="0%" stopColor="#A9455F" />
          <stop offset="45%" stopColor="#7E273D" />
          <stop offset="100%" stopColor="#521526" />
        </radialGradient>
        <radialGradient id="waxInner" cx="50%" cy="50%" r="50%">
          <stop offset="70%" stopColor="#6E1F34" stopOpacity="0" />
          <stop offset="100%" stopColor="#3E0F1C" stopOpacity="0.55" />
        </radialGradient>
      </defs>
      <path d={SEAL_PATH} fill="url(#waxFill)" />
      <circle cx="50" cy="50" r="33" fill="url(#waxInner)" />
      <circle cx="50" cy="50" r="32.5" fill="none" stroke="#F3C9B8" strokeOpacity="0.32" strokeWidth="0.9" />
      <circle cx="50" cy="50" r="29.5" fill="none" stroke="#3E0F1C" strokeOpacity="0.35" strokeWidth="0.6" />
      {/* Embossed cross: shadow, then highlight */}
      <path d="M47.6 31h4.8v11h11v4.8h-11V69h-4.8V46.8h-11V42h11z" fill="#3E0F1C" opacity="0.5" transform="translate(0.7 0.9)" />
      <path d="M47.6 31h4.8v11h11v4.8h-11V69h-4.8V46.8h-11V42h11z" fill="#9C3B55" stroke="#F6D3C4" strokeOpacity="0.45" strokeWidth="0.5" />
      <ellipse cx="36" cy="30" rx="10" ry="5" fill="#fff" opacity="0.13" transform="rotate(-28 36 30)" />
    </svg>
  );
}

export default function EnvelopeIntro({ onOpen, onReveal, onComplete }) {
  const [phase, setPhase] = useState('idle');
  const [ready, setReady] = useState(false);
  const started = useRef(false);
  const timers = useRef([]);
  const buttonRef = useRef(null);
  const callbacks = useRef({ onOpen, onReveal, onComplete });
  callbacks.current = { onOpen, onReveal, onComplete };

  const schedule = (fn, ms) => timers.current.push(window.setTimeout(fn, ms));

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 1900);
    buttonRef.current?.focus({ preventScroll: true });
    return () => {
      window.clearTimeout(t);
      timers.current.forEach(window.clearTimeout);
    };
  }, []);

  const open = useCallback(() => {
    if (started.current) return; // guard against repeated clicks / taps
    started.current = true;
    callbacks.current.onOpen?.(); // inside the tap, so browsers allow music to start

    if (prefersReducedMotion()) {
      // Calm cross-fade instead of the cinematic sequence.
      setPhase('present');
      schedule(() => {
        setPhase('expand');
        callbacks.current.onReveal();
      }, 1400);
      schedule(() => {
        setPhase('done');
        callbacks.current.onComplete();
      }, 2400);
      return;
    }

    TIMELINE.forEach(([p, ms]) =>
      schedule(() => {
        setPhase(p);
        if (p === 'expand') callbacks.current.onReveal();
        if (p === 'done') callbacks.current.onComplete();
      }, ms)
    );
  }, []);

  const skip = useCallback(() => {
    callbacks.current.onOpen?.();
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
    started.current = true;
    setPhase('skip');
    callbacks.current.onReveal();
    schedule(() => callbacks.current.onComplete(), 750);
  }, []);

  const idx = ORDER.indexOf(phase);
  const phaseClasses =
    phase === 'skip' ? 'is-skip' : ORDER.slice(1, idx + 1).map((p) => `is-${p}`).join(' ');

  return (
    <div className={`intro ${phaseClasses} ${ready ? 'is-ready' : ''}`} role="dialog" aria-label="Wedding invitation envelope">
      <div className="intro-bg" aria-hidden="true">
        <span className="intro-bloom" />
        {Array.from({ length: 14 }, (_, i) => (
          <span key={i} className="intro-mote" style={{ '--i': i }} />
        ))}
      </div>

      <div className="env-scene">
        <p className="intro-title">
          <span className="intro-title__rule" />
          A Special Invitation
          <span className="intro-title__rule" />
        </p>

        <button
          ref={buttonRef}
          type="button"
          className="env-stage"
          onClick={open}
          disabled={phase !== 'idle'}
          aria-label="Open the wedding invitation"
        >
          <span className="env-float">
            <span className="env-shadow" />
            <span className="env-glow" />
            <span className="env-back" />

            <span className="env-card">
              <span className="env-card__frame">
                <Cross className="env-card__cross" size={22} />
                <span className="env-card__names">
                  <span>Sowmya</span>
                  <span className="env-card__amp">&amp;</span>
                  <span>Prabhu Prudhvi Raj</span>
                </span>
                <span className="env-card__rule" />
                <span className="env-card__date">16 · 12 · 2026</span>
              </span>
            </span>

            <span className="env-pocket">
              <svg viewBox="0 0 600 384" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="pocketSide" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0" stopColor="#F2E0D2" />
                    <stop offset="1" stopColor="#F7E9DE" />
                  </linearGradient>
                  <linearGradient id="pocketSideR" x1="1" y1="0" x2="0" y2="0">
                    <stop offset="0" stopColor="#F2E0D2" />
                    <stop offset="1" stopColor="#F7E9DE" />
                  </linearGradient>
                  <linearGradient id="pocketBottom" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#FBF1E8" />
                    <stop offset="1" stopColor="#F6E6D9" />
                  </linearGradient>
                </defs>
                <path d="M0 0L300 200L600 0V384H0Z" fill="#F4E4D7" />
                <path d="M0 0L300 200L0 384Z" fill="url(#pocketSide)" />
                <path d="M600 0L300 200L600 384Z" fill="url(#pocketSideR)" />
                <path d="M0 384L300 214L600 384Z" fill="url(#pocketBottom)" />
                <path d="M2 382L300 214L598 382" fill="none" stroke="#B99A75" strokeOpacity="0.55" strokeWidth="1" />
                <path d="M22 372L300 230L578 372" fill="none" stroke="#B99A75" strokeOpacity="0.35" strokeWidth="0.6" />
                <path d="M1 1L300 200L599 1" fill="none" stroke="#C9AE8E" strokeOpacity="0.5" strokeWidth="0.8" />
              </svg>
            </span>

            <span className="env-flap">
              <svg viewBox="0 0 600 230" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="flapFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#F8EBE0" />
                    <stop offset="1" stopColor="#F1DCCC" />
                  </linearGradient>
                  <pattern id="liner" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                    <rect width="14" height="14" fill="#E7C9B5" />
                    <path d="M0 7h14" stroke="#B99A75" strokeOpacity="0.35" strokeWidth="0.8" />
                  </pattern>
                </defs>
                <path className="flap-paper" d="M0 0H600L322 212Q300 228 278 212Z" fill="url(#flapFill)" />
                <path className="flap-liner" d="M0 0H600L322 212Q300 228 278 212Z" fill="url(#liner)" />
                <path className="flap-line" d="M30 8H570L312 204Q300 213 288 204Z" fill="none" stroke="#B99A75" strokeOpacity="0.6" strokeWidth="1" />
              </svg>
            </span>

            <span className="env-seal">
              <span className="seal-half seal-half--l"><WaxSeal /></span>
              <span className="seal-half seal-half--r"><WaxSeal /></span>
              <span className="seal-glint" />
            </span>
          </span>
        </button>

        <p className="intro-hint" aria-hidden="true">Tap the seal to open</p>
      </div>

      <button type="button" className="intro-skip" onClick={skip}>
        Skip intro
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
