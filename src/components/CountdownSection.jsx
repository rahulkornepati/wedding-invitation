import { useLayoutEffect, useRef, useState } from 'react';
import { CalendarPlus, Check } from 'lucide-react';
import SectionHeading from './SectionHeading.jsx';
import { Cross, Divider } from './Ornaments.jsx';
import { useCountdown } from '../hooks/hooks.js';
import { WEDDING_START_UTC } from '../data/wedding.js';
import { downloadWeddingICS } from '../lib/calendar.js';

const pad = (n) => String(n).padStart(2, '0');

// Small text sized so its width exactly matches another element (the name
// above it), recalculated when the screen size changes or fonts finish loading.
function MatchWidth({ targetRef, className, children }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    const target = targetRef.current;
    if (!el || !target) return undefined;
    const BASE = 20;
    const fit = () => {
      el.style.fontSize = BASE + 'px';
      const natural = el.scrollWidth;
      const wanted = target.getBoundingClientRect().width;
      if (natural > 0 && wanted > 0) el.style.fontSize = (BASE * wanted) / natural + 'px';
    };
    fit();
    document.fonts?.ready.then(fit);
    const ro = new ResizeObserver(fit);
    ro.observe(target);
    return () => ro.disconnect();
  }, [targetRef]);
  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}

function Unit({ value, label }) {
  const text = label === 'Days' ? String(value).padStart(2, '0') : pad(value);
  return (
    <div className="count__unit">
      <span className="count__value" key={text}>
        {text}
      </span>
      <span className="count__label">{label}</span>
    </div>
  );
}

export default function CountdownSection() {
  const fatherName = useRef(null);
  const { days, hours, minutes, seconds, done } = useCountdown(WEDDING_START_UTC);
  const [saved, setSaved] = useState(false);

  const addToCalendar = () => {
    downloadWeddingICS();
    setSaved(true);
    window.setTimeout(() => setSaved(false), 3500);
  };

  return (
    <section id="countdown" className="section section--ivory countdown" aria-labelledby="countdown-title">
      <div className="container">
        <SectionHeading eyebrow="Counting the Moments" title="Until We Say “I Do”" id="countdown-title" />

        <div
          className="count"
          data-reveal
          style={{ '--d': '0.15s' }}
          role="timer"
          aria-live="off"
          aria-label={`${days} days, ${hours} hours, ${minutes} minutes and ${seconds} seconds until the wedding`}
        >
          <Unit value={days} label="Days" />
          <Unit value={hours} label="Hours" />
          <Unit value={minutes} label="Minutes" />
          <Unit value={seconds} label="Seconds" />
        </div>

        <p className="count__target" data-reveal style={{ '--d': '0.25s' }}>
          {done ? 'The celebration has begun — God bless the couple' : 'Wednesday, 16 December 2026 · 10:15 AM IST'}
        </p>

        <div className="count__actions" data-reveal style={{ '--d': '0.35s' }}>
          <button type="button" className={`btn ${saved ? 'is-done' : ''}`} onClick={addToCalendar}>
            {saved ? (
              <Check size={15} strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <CalendarPlus size={15} strokeWidth={1.4} aria-hidden="true" />
            )}
            {saved ? 'Event Downloaded' : 'Add Wedding to Calendar'}
          </button>
          <span className="sr-only" aria-live="polite">
            {saved ? 'Calendar event downloaded' : ''}
          </span>
        </div>

        <div className="closing" data-reveal style={{ '--d': '0.1s' }}>
          <Cross className="closing__cross" size={40} />
          <p className="closing__label">Invited by</p>
          <p className="closing__parents">
            <span className="closing__parent">
              Mr.{' '}
              <span className="closing__named">
                <span ref={fatherName}>Yashaiah Kornepati</span>
                <MatchWidth targetRef={fatherName} className="closing__designation">
                  <span className="closing__designation-line">(Superintendent, Industrial Tribunal II,</span>
                  <span className="closing__designation-line">Hyderabad)</span>
                </MatchWidth>
              </span>
            </span>
            <span className="closing__dash"> - </span>
            <span className="closing__parent">Mrs. Aruna Kumari</span>
          </p>
          <Divider className="closing__divider" />
          <p className="closing__compliments">
            <em>With best compliments from : Near &amp; Dear</em>
          </p>
        </div>
      </div>
    </section>
  );
}
