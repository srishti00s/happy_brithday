import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { Fade } from '../components/Reveal.jsx';

const LINES = [
  'Dear Betu \u2665\uFE0E',
  'Today is your special day, and from the bottom of my heart, I wish you all the happiness, love, and beautiful moments this world has to offer.',
  'May every new chapter of your life bring you countless reasons to smile, unexpected surprises, unforgettable memories, and dreams that turn into reality.',
  'Never stop being the beautiful soul that you are. Never let the world take away your kindness, innocence, or that precious smile of yours.',
  'I want you to know how truly grateful I am to have you in my life. You are not just someone special; you are a blessing I will always cherish. Every little moment, every conversation, every smile, and every memory we share means more to me than words could ever explain.',
  'No matter where life takes you, how far the journey gets, or how difficult the roads may become, always remember that I am always with you, like a shadow.',
  'You may not always see me beside you, but my care, prayers, and support will always be there for you. Whenever you feel alone, remember that someone is silently wishing the best for you, believing in you, and always wanting to see you happy.',
  'I may not be able to make every problem disappear from your life, but I promise that you will always have someone cheering for you, supporting your dreams, celebrating your achievements, and wishing for your happiness.',
  'I hope this birthday marks the beginning of a beautiful year filled with laughter, endless opportunities, peaceful days, exciting adventures, and everything your heart has been waiting for.',
  'Keep smiling, keep believing, keep growing, and most importantly, keep being YOU. Never forget how special you are and how much happiness your existence brings.',
  'Happy Birthday, Suar Baby. \u2665\uFE0E',
  'No matter what happens, no matter how far you go, I will always be there for you, like a shadow. Today, tomorrow, and always. \u2665\uFE0E',
];

export default function Letter() {
  const go = useNavigate();
  const [stage, setStage] = useState('closed'); // closed -> opening -> read
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  const open = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    timer.current = setTimeout(() => setStage('read'), 1500);
  };

  return (
    <section className="scene letter">
      <AnimatePresence mode="wait">
        {stage !== 'read' ? (
          <motion.div key="env" className="env-wrap" exit={{ opacity: 0, y: 30 }} transition={{ duration: 0.6 }}>
            <Fade as="p" className="eyebrow" delay={0.3}>THERE'S SOMETHING I WANT TO TELL YOU.</Fade>
            <Fade delay={0.9} y={30}>
              <button className={'env' + (stage === 'opening' ? ' open' : '')} onClick={open} aria-label="Open the envelope">
                <span className="env-back" />
                <span className="env-card"><i /><i /><i /></span>
                <span className="env-front" />
                <span className="env-flap" />
                <span className="env-seal">N</span>
              </button>
            </Fade>
            <Fade as="p" className="hint" delay={1.8}>Tap the envelope to open it.</Fade>
          </motion.div>
        ) : (
          <motion.div key="paper" className="paper-wrap" initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: [0.2, 0.7, 0.2, 1] }}>
            <article className="paper">
              {LINES.map((t, i) => (
                <motion.p
                  key={i}
                  className={i === 0 ? 'to' : i === LINES.length - 1 ? 'sign' : ''}
                  initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
                  animate={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
                  transition={{ duration: 1.3, delay: 0.8 + i * 1.5, ease: 'easeOut' }}
                >
                  {t}
                </motion.p>
              ))}
            </article>
            <Fade className="letter-actions" delay={0.8 + LINES.length * 1.5}>
              <button className="btn ghost" onClick={() => setStage('closed')}><RotateCcw size={15} /> READ AGAIN</button>
              <button className="btn" onClick={() => go('/memories')}>LITTLE MOMENTS <ArrowRight size={16} /></button>
            </Fade>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
