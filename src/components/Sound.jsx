import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { SONG } from '../config';

const Ctx = createContext({ on: false, toggle: () => {} });

// Audio only ever starts from a click on the toggle - never autoplays.
export function SoundProvider({ children }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!SONG) return;
    const a = new Audio(SONG);
    a.loop = true;
    a.volume = 0.45;
    ref.current = a;
    return () => a.pause();
  }, []);
  const toggle = async () => {
    const a = ref.current;
    if (!a) return;
    if (on) { a.pause(); setOn(false); return; }
    try { await a.play(); setOn(true); } catch { setOn(false); }
  };
  return <Ctx.Provider value={{ on, toggle }}>{children}</Ctx.Provider>;
}

export const useSound = () => useContext(Ctx);

export function SoundToggle() {
  const { on, toggle } = useSound();
  return (
    <button className="icon-btn" onClick={toggle} aria-pressed={on} aria-label={on ? 'Turn music off' : 'Turn music on'}>
      {on ? <Volume2 size={18} /> : <VolumeX size={18} />}
      <span className="icon-label">{on ? 'Music on' : 'Music off'}</span>
    </button>
  );
}
