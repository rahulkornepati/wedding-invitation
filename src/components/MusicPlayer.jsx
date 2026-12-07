import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { getMusicState, subscribeMusic, toggleMusic } from '../lib/music.js';

// Nav button for the background music, which starts when the guest opens the
// invitation (see lib/music.js). One tap mutes it, another brings it back.
export default function MusicPlayer({ ready = true }) {
  const [music, setMusic] = useState(getMusicState);
  const [hint, setHint] = useState(false);
  const hinted = useRef(false);

  useEffect(() => subscribeMusic(setMusic), []);

  // Once the site is on screen and music is playing, briefly point out the
  // mute button (only the first time).
  useEffect(() => {
    if (!ready || !music.playing || hinted.current) return undefined;
    hinted.current = true;
    setHint(true);
    const t = window.setTimeout(() => setHint(false), 5000);
    return () => window.clearTimeout(t);
  }, [ready, music.playing]);

  if (!music.available) return null;

  const audible = music.playing;
  return (
    <div className={`music ${audible ? 'is-playing' : ''}`}>
      <span className={`music__hint ${hint && audible ? 'is-shown' : ''}`} aria-hidden="true">
        Tap to mute
      </span>
      <button
        type="button"
        className="music__btn"
        onClick={() => {
          setHint(false);
          toggleMusic();
        }}
        aria-pressed={!audible}
        aria-label={audible ? 'Mute music' : 'Turn music on'}
        title={audible ? 'Mute music' : 'Turn music on'}
      >
        {audible ? <Volume2 size={18} strokeWidth={1.3} /> : <VolumeX size={18} strokeWidth={1.3} />}
      </button>
    </div>
  );
}
