import { useCallback, useEffect, useMemo, useState } from 'react';
import EnvelopeIntro from './components/EnvelopeIntro.jsx';
import NavigationBar from './components/NavigationBar.jsx';
import HomeSection from './components/HomeSection.jsx';
import OurStorySection from './components/OurStorySection.jsx';
import InvitationSection from './components/InvitationSection.jsx';
import WeddingSection from './components/WeddingSection.jsx';
import ReceptionSection from './components/ReceptionSection.jsx';
import CountdownSection from './components/CountdownSection.jsx';
import Footer from './components/Footer.jsx';
import MusicPlayer from './components/MusicPlayer.jsx';
import { SECTIONS } from './data/wedding.js';
import { prefersReducedMotion, useActiveSection, useReveal } from './hooks/hooks.js';
import { startMusic } from './lib/music.js';

const SECTION_IDS = SECTIONS.map((s) => s.id);

// A link such as .../#wedding opens straight onto that section (no envelope).
const initialHash = typeof window !== 'undefined' ? window.location.hash.slice(1) : '';
const deepLink = SECTION_IDS.includes(initialHash) ? initialHash : null;

export default function App() {
  const [introDone, setIntroDone] = useState(Boolean(deepLink));
  const [entered, setEntered] = useState(Boolean(deepLink));
  const ids = useMemo(() => SECTION_IDS, []);
  const [active, setActive] = useActiveSection(ids, entered);

  useReveal(entered);

  // Lock page scroll while the envelope is on screen.
  useEffect(() => {
    document.documentElement.classList.toggle('intro-active', !introDone);
    if (introDone && !deepLink) window.scrollTo(0, 0);
  }, [introDone]);

  useEffect(() => {
    if (deepLink) {
      requestAnimationFrame(() => document.getElementById(deepLink)?.scrollIntoView());
    }
  }, []);

  // Visitors who arrive on a section link skip the envelope, so start the music
  // on their first tap or key press instead (browsers need an interaction first).
  useEffect(() => {
    if (!deepLink) return undefined;
    const events = ['pointerdown', 'keydown', 'touchend'];
    const start = (e) => {
      // Let a tap on the music button itself decide (it toggles music on).
      if (e.target instanceof Element && e.target.closest('.music')) return;
      startMusic();
      events.forEach((ev) => window.removeEventListener(ev, start, true));
    };
    events.forEach((ev) => window.addEventListener(ev, start, true));
    return () => events.forEach((ev) => window.removeEventListener(ev, start, true));
  }, []);

  const navigate = useCallback(
    (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      setActive(id);
      // Move focus for keyboard / screen-reader users without a second jump.
      el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    },
    [setActive]
  );

  return (
    <>
      {!introDone && (
        <EnvelopeIntro
          onOpen={startMusic}
          onReveal={() => setEntered(true)}
          onComplete={() => setIntroDone(true)}
        />
      )}

      <div className={`site ${entered ? 'is-entered' : ''}`} inert={!entered}>
        <a className="skip-link" href="#invitation" onClick={(e) => { e.preventDefault(); navigate('invitation'); }}>
          Skip to invitation
        </a>
        <NavigationBar
          sections={SECTIONS}
          active={active}
          onNavigate={navigate}
          musicSlot={<MusicPlayer ready={introDone} />}
        />
        <main>
          <HomeSection onNavigate={navigate} />
          <OurStorySection />
          <InvitationSection />
          <WeddingSection />
          <ReceptionSection />
          <CountdownSection />
        </main>
        <Footer onNavigate={navigate} />
      </div>
    </>
  );
}
