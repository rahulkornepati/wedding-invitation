import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Volume2, VolumeX } from 'lucide-react';
import { AmbientSynth } from '../lib/ambientSynth.js';
import { MUSIC_FILE } from '../data/wedding.js';

// Optional background music. Never autoplays: it starts only when the visitor
// presses play. Uses MUSIC_FILE from /public when configured (falling back to
// the built-in score if the file is missing), otherwise an original ambient
// score synthesised in the browser.
export default function MusicPlayer() {
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [available, setAvailable] = useState(true);
  const engine = useRef(null);

  useEffect(() => {
    if (!MUSIC_FILE && !AmbientSynth.isSupported()) setAvailable(false);
    return () => {
      const e = engine.current;
      if (!e) return;
      if (e.kind === 'file') e.audio.pause();
      else e.synth.ctx?.close();
    };
  }, []);

  const getEngine = () => {
    if (engine.current) return engine.current;
    if (MUSIC_FILE) {
      const audio = new Audio(`${import.meta.env.BASE_URL}${MUSIC_FILE}`);
      audio.loop = true;
      audio.volume = 0.55;
      engine.current = { kind: 'file', audio };
    } else {
      engine.current = { kind: 'synth', synth: new AmbientSynth() };
    }
    return engine.current;
  };

  const toggle = async () => {
    const e = getEngine();
    if (playing) {
      if (e.kind === 'file') e.audio.pause();
      else e.synth.pause();
      setPlaying(false);
      return;
    }
    try {
      if (e.kind === 'file') {
        await e.audio.play();
      } else {
        await e.synth.play();
        e.synth.setMuted(muted);
      }
      setPlaying(true);
    } catch {
      // Missing/blocked audio file: fall back to the built-in score once.
      if (e.kind === 'file' && AmbientSynth.isSupported()) {
        engine.current = { kind: 'synth', synth: new AmbientSynth() };
        await engine.current.synth.play();
        setPlaying(true);
      } else {
        setAvailable(false);
      }
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    const e = engine.current;
    if (!e) return;
    if (e.kind === 'file') e.audio.muted = next;
    else e.synth.setMuted(next);
  };

  if (!available) return null;

  return (
    <div className={`music ${playing ? 'is-playing' : ''}`}>
      {playing && (
        <button
          type="button"
          className="music__btn music__btn--mute"
          onClick={toggleMute}
          aria-pressed={muted}
          aria-label={muted ? 'Unmute music' : 'Mute music'}
          title={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? <VolumeX size={16} strokeWidth={1.3} /> : <Volume2 size={16} strokeWidth={1.3} />}
        </button>
      )}
      <button
        type="button"
        className="music__btn"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Pause background music' : 'Play background music'}
        title={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? (
          <>
            <span className="music__bars" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <Pause className="music__pause" size={14} strokeWidth={1.4} />
          </>
        ) : (
          <Music size={16} strokeWidth={1.3} />
        )}
      </button>
    </div>
  );
}
