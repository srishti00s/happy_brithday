import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY, PHOTO } from '../config';
import { Fade } from '../components/Reveal.jsx';

const ITEMS = [PHOTO, ...GALLERY].filter(Boolean);
const pad = (n) => String(n + 1).padStart(2, '0');

function Tilt({ children, className = '', ...rest }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--ry', ((e.clientX - r.left) / r.width - 0.5) * 8 + 'deg');
    e.currentTarget.style.setProperty('--rx', (0.5 - (e.clientY - r.top) / r.height) * 8 + 'deg');
  };
  const reset = (e) => { e.currentTarget.style.setProperty('--ry', '0deg'); e.currentTarget.style.setProperty('--rx', '0deg'); };
  return <button className={'card ' + className} onPointerMove={move} onPointerLeave={reset} {...rest}>{children}</button>;
}

function Lightbox({ index, setIndex, close }) {
  const step = useCallback((d) => setIndex((i) => (i + d + ITEMS.length) % ITEMS.length), [setIndex]);
  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); };
    window.addEventListener('keydown', key);
    document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = ''; };
  }, [close, step]);
  return createPortal(
    <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={close}>
      <AnimatePresence mode="wait">
        <motion.img
          key={index} src={ITEMS[index]} alt={'Frame ' + pad(index)} onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.45 }}
          drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.4}
          onDragEnd={(_, i) => { if (i.offset.x < -70) step(1); else if (i.offset.x > 70) step(-1); }}
        />
      </AnimatePresence>
      <p className="lb-cap">{pad(index)} / {pad(ITEMS.length - 1)}</p>
      <button className="lb-btn lb-close" aria-label="Close" onClick={(e) => { e.stopPropagation(); close(); }}><X size={22} /></button>
      <button className="lb-btn lb-prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}><ChevronLeft size={26} /></button>
      <button className="lb-btn lb-next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}><ChevronRight size={26} /></button>
    </motion.div>,
    document.body
  );
}

export default function Memories() {
  const [open, setOpen] = useState(null);
  const close = useCallback(() => setOpen(null), []);
  return (
    <section className="gallery">
      <Fade as="h1" className="page-title" delay={0.2}>Little moments</Fade>
      <Fade className="featured-wrap" delay={0.5}>
        <Tilt className="featured" onClick={() => setOpen(0)} aria-label="Open the featured photograph">
          <img src={ITEMS[0]} alt="Featured portrait of Nive" />
          <span className="cap">Featured</span>
        </Tilt>
      </Fade>
      <div className="grid">
        {ITEMS.slice(1).map((src, i) => (
          <motion.div key={src} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-40px' }} transition={{ duration: 0.8, delay: (i % 2) * 0.12 }}>
            <Tilt onClick={() => setOpen(i + 1)} aria-label={'Open frame ' + pad(i + 1)}>
              <img src={src} alt={'Frame ' + pad(i + 1)} loading="lazy" />
              <span className="cap">{pad(i + 1)}</span>
            </Tilt>
          </motion.div>
        ))}
      </div>
      <AnimatePresence>{open !== null && <Lightbox index={open} setIndex={setOpen} close={close} />}</AnimatePresence>
    </section>
  );
}
