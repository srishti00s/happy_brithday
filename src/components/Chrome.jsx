import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Menu, RotateCcw, X } from 'lucide-react';
import { PAGES } from '../config';
import { SoundToggle } from './Sound.jsx';

// Navigation lives in one place: top bar, mobile sheet and the bottom pager/progress.
export default function Chrome() {
  const { pathname } = useLocation();
  const idx = Math.max(0, PAGES.findIndex((p) => p.path === pathname));
  const [open, setOpen] = useState(false);
  useEffect(() => { setOpen(false); }, [pathname]);
  const prev = PAGES[idx - 1];
  const next = PAGES[idx + 1];

  return (
    <>
      <header className="nav">
        <Link to="/" className="brand" aria-label="Back to the introduction">NIVE.</Link>
        <nav className="nav-links" aria-label="Experience pages">
          {PAGES.map((p, i) => (
            <Link key={p.path} to={p.path} className={i === idx ? 'on' : ''} aria-current={i === idx ? 'page' : undefined}>
              {p.label}
            </Link>
          ))}
        </nav>
        <div className="nav-right">
          <SoundToggle />
          <button className="icon-btn burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav className="sheet" aria-label="Menu" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.35 }}>
            {PAGES.map((p, i) => (
              <Link key={p.path} to={p.path} className={i === idx ? 'on' : ''}>
                <small>0{i + 1}</small>{p.label}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>

      <footer className="pager">
        <div className="pager-side">
          {prev && <Link className="pg" to={prev.path}><ArrowLeft size={16} /><span>{prev.label}</span></Link>}
        </div>
        <div className="progress" role="progressbar" aria-label="Progress" aria-valuemin={1} aria-valuemax={PAGES.length} aria-valuenow={idx + 1}>
          {PAGES.map((p, i) => (
            <Link key={p.path} to={p.path} aria-label={p.label} className={'seg' + (i <= idx ? ' fill' : '') + (i === idx ? ' cur' : '')} />
          ))}
          <em>0{idx + 1} / 0{PAGES.length}</em>
        </div>
        <div className="pager-side right">
          {next ? (
            <Link className="pg" to={next.path}><span>{next.label}</span><ArrowRight size={16} /></Link>
          ) : (
            <Link className="pg" to="/"><RotateCcw size={15} /><span>Replay</span></Link>
          )}
        </div>
      </footer>
    </>
  );
}
