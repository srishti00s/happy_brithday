import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { SoundProvider } from './components/Sound.jsx';
import Chrome from './components/Chrome.jsx';
import Grain from './components/Grain.jsx';
import Intro from './pages/Intro.jsx';
import Birthday from './pages/Birthday.jsx';
import Portrait from './pages/Portrait.jsx';
import Letter from './pages/Letter.jsx';
import Memories from './pages/Memories.jsx';
import Final from './pages/Final.jsx';

function AnimatedRoutes() {
  const loc = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [loc.pathname]);
  return (
    <>
      <AnimatePresence mode="wait">
        <motion.main
          key={loc.pathname}
          className="page"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        >
          <Routes location={loc}>
            <Route path="/" element={<Intro />} />
            <Route path="/birthday" element={<Birthday />} />
            <Route path="/portrait" element={<Portrait />} />
            <Route path="/letter" element={<Letter />} />
            <Route path="/memories" element={<Memories />} />
            <Route path="/final" element={<Final />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </motion.main>
      </AnimatePresence>
      {/* a thin line of light sweeps across the screen on every route change */}
      <motion.div
        key={'sweep' + loc.pathname}
        className="sweep"
        aria-hidden="true"
        initial={{ scaleX: 0, opacity: 1 }}
        animate={{ scaleX: [0, 1, 1], opacity: [1, 1, 0] }}
        transition={{ duration: 1.2, times: [0, 0.5, 1], ease: 'easeInOut' }}
      />
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SoundProvider>
        <Grain />
        <Chrome />
        <AnimatedRoutes />
      </SoundProvider>
    </MotionConfig>
  );
}
