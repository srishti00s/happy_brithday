import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import Particles from '../components/Particles.jsx';
import { Letters } from '../components/Reveal.jsx';

const ease = [0.2, 0.7, 0.2, 1];
const MSG = ['May your smile never fade,', 'may your dreams always find their way,', 'and may happiness follow you everywhere.'];
const TIMES = [1500, 5200, 10200, 17500]; // when each scene begins (ms), after a black opening

export default function Final() {
  const go = useNavigate();
  const reduce = useReducedMotion();
  const [scene, setScene] = useState(0);
  useEffect(() => {
    const ids = TIMES.map((t, i) => setTimeout(() => setScene(i + 1), reduce ? i * 600 : t));
    return () => ids.forEach(clearTimeout);
  }, [reduce]);

  const sc = { initial: { opacity: 0 }, animate: { opacity: 1 }, exit: { opacity: 0 }, transition: { duration: 1.2 } };
  return (
    <section className="scene final">
      <Particles count={35} />
      <AnimatePresence mode="wait">
        {scene === 1 && (
          <motion.p key="s1" className="final-small" {...sc}>AND BEFORE YOU GO...</motion.p>
        )}
        {scene === 2 && (
          <motion.h1 key="s2" className="final-big" {...sc}>
            <Letters text="ONCE AGAIN," delay={0.3} stagger={0.06} /><br />
            <Letters text="HAPPY BIRTHDAY MY FAVOURITE PERSON." delay={1.3} stagger={0.06} />
          </motion.h1>
        )}
        {scene === 3 && (
          <motion.div key="s3" className="final-msg" {...sc}>
            {MSG.map((t, i) => (
              <motion.p key={i} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.4, delay: 0.4 + i * 1.8, ease }}>{t}</motion.p>
            ))}
          </motion.div>
        )}
        {scene === 4 && (
          <motion.div key="s4" className="final-end" {...sc}>
            <p className="final-sign">MADE WITH LOVE. JUST FOR YOU.</p>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2, delay: 2.2 }}>
              <button className="btn" onClick={() => go('/')}><RotateCcw size={15} /> REPLAY THE EXPERIENCE</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
