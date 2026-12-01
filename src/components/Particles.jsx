import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

// Sparse, slow white dust. Static when the visitor prefers reduced motion.
export default function Particles({ count = 60 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0, h = 0, raf;
    const ps = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), r: Math.random() * 1.3 + 0.3,
      s: Math.random() * 0.00004 + 0.00002, a: Math.random() * 0.5 + 0.15, p: Math.random() * 6.28,
    }));
    const size = () => {
      w = c.clientWidth; h = c.clientHeight;
      c.width = w * dpr; c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = '#fff';
      for (const p of ps) {
        if (!reduce) { p.y -= p.s * 16; if (p.y < -0.02) p.y = 1.02; }
        ctx.globalAlpha = p.a * (0.6 + 0.4 * Math.sin(t * 0.0012 + p.p));
        ctx.beginPath();
        ctx.arc(p.x * w + (reduce ? 0 : Math.sin(t * 0.0003 + p.p) * 12), p.y * h, p.r, 0, 6.283);
        ctx.fill();
      }
      if (!reduce) raf = requestAnimationFrame(draw);
    };
    size();
    raf = requestAnimationFrame(draw);
    const ro = new ResizeObserver(() => { size(); if (reduce) draw(0); });
    ro.observe(c);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [count, reduce]);
  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}
