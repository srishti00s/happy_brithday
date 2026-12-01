import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { PHOTO } from '../config';

const TAU = Math.PI * 2;

// Real pixel -> dot conversion: the photo is downsampled to a grid, each cell's brightness
// (auto-levelled + sharpened for facial detail) decides how many dots land in it and how big they are.
function buildDots(img, w, h, mobile, reduce) {
  const cell = mobile ? 4.4 : 3.6;
  const fit = Math.min(w / img.width, h / img.height);
  const dw = img.width * fit, dh = img.height * fit;
  const ox = (w - dw) / 2, oy = (h - dh) / 2;
  const cols = Math.max(8, Math.floor(dw / cell)), rows = Math.max(8, Math.floor(dh / cell));

  const off = document.createElement('canvas');
  off.width = cols; off.height = rows;
  const o = off.getContext('2d', { willReadFrequently: true });
  o.imageSmoothingQuality = 'high';
  o.drawImage(img, 0, 0, cols, rows);
  const px = o.getImageData(0, 0, cols, rows).data;

  const L = new Float32Array(cols * rows);
  for (let i = 0; i < L.length; i++) L[i] = (0.2126 * px[i * 4] + 0.7152 * px[i * 4 + 1] + 0.0722 * px[i * 4 + 2]) / 255;
  const sorted = Float32Array.from(L).sort();
  const lo = sorted[Math.floor(sorted.length * 0.05)];
  const hi = sorted[Math.floor(sorted.length * 0.98)];
  const span = Math.max(hi - lo, 0.05);

  const dots = [];
  const cw = dw / cols, ch = dh / rows;
  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      let s = 0, n = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const xx = x + dx, yy = y + dy;
        if (xx >= 0 && yy >= 0 && xx < cols && yy < rows) { s += L[yy * cols + xx]; n++; }
      }
      let v = (L[y * cols + x] - lo) / span;
      const blur = (s / n - lo) / span;
      v = Math.min(1, Math.max(0, v + 0.9 * (v - blur)));
      v = Math.pow(v, 1.15);
      if (v < 0.06) continue;
      const count = Math.floor(v * v * 2.2 + Math.random());
      for (let k = 0; k < count; k++) {
        const tx = ox + (x + Math.random()) * cw;
        const ty = oy + (y + Math.random()) * ch;
        dots.push({
          tx, ty,
          x: reduce ? tx : Math.random() * w,
          y: reduce ? ty : Math.random() * h,
          vx: 0, vy: 0,
          d: reduce ? 0 : (ty / h) * 3.4 + Math.random() * 1.6, // rebuilds from the top down
          on: reduce,
          b: v < 0.4 ? 0 : v < 0.75 ? 1 : 2,
          ghost: Math.random() < 0.03,
        });
      }
    }
  }
  return dots;
}

export default function DotPortrait({ runKey }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const c = ref.current;
    const ctx = c.getContext('2d');
    const mouse = { x: -9999, y: -9999 };
    let img = null, dots = [], w = 0, h = 0, t0 = 0, last = 0, raf = 0, timer = 0, mobile = false;

    const start = () => {
      if (!img) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight;
      if (!w || !h) return;
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      mobile = w < 520;
      dots = buildDots(img, w, h, mobile, reduce);
      t0 = last = performance.now();
    };

    const radii = [0.55, 0.85, 1.2];
    const frame = (now) => {
      const f = Math.min((now - last) / 16.67, 2.5);
      last = now;
      const el = (now - t0) / 1000;
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, w, h);
      const R = mobile ? 55 : 80, R2 = R * R;
      const damp = Math.pow(0.84, f), k = 0.05 * f;
      for (const p of dots) {
        if (!p.on) { if (el >= p.d) p.on = true; else continue; }
        p.vx += (p.tx - p.x) * k;
        p.vy += (p.ty - p.y) * k;
        const ddx = p.x - mouse.x, ddy = p.y - mouse.y, d2 = ddx * ddx + ddy * ddy;
        if (d2 < R2 && d2 > 0.01) {
          const d = Math.sqrt(d2), s = (1 - d / R) ** 2 * 7 * f;
          p.vx += (ddx / d) * s; p.vy += (ddy / d) * s;
        }
        p.vx *= damp; p.vy *= damp;
        p.x += p.vx * f; p.y += p.vy * f;
      }
      // a handful of drifting specks so the canvas is "almost" empty at first
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.beginPath();
      for (const p of dots) if (!p.on && p.ghost) { ctx.moveTo(p.x + 0.8, p.y); ctx.arc(p.x, p.y, 0.8, 0, TAU); }
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.96)';
      for (let b = 0; b < 3; b++) {
        const r = radii[b] * (mobile ? 1.05 : 1);
        ctx.beginPath();
        for (const p of dots) if (p.on && p.b === b) { ctx.moveTo(p.x + r, p.y); ctx.arc(p.x, p.y, r, 0, TAU); }
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };

    const setMouse = (e) => {
      const r = c.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const clearMouse = () => { mouse.x = mouse.y = -9999; };
    c.addEventListener('pointermove', setMouse);
    c.addEventListener('pointerdown', setMouse);
    c.addEventListener('pointerleave', clearMouse);
    c.addEventListener('pointerup', (e) => { if (e.pointerType === 'touch') clearMouse(); });
    c.addEventListener('pointercancel', clearMouse);

    const im = new Image();
    im.onload = () => { img = im; start(); raf = requestAnimationFrame(frame); };
    im.src = PHOTO;

    let lw = 0, lh = 0;
    const ro = new ResizeObserver(() => {
      if (c.clientWidth === lw && c.clientHeight === lh) return;
      lw = c.clientWidth; lh = c.clientHeight;
      clearTimeout(timer);
      timer = setTimeout(start, 180);
    });
    ro.observe(c);
    return () => { cancelAnimationFrame(raf); clearTimeout(timer); ro.disconnect(); };
  }, [runKey, reduce]);

  return <canvas ref={ref} className="dot-canvas" role="img" aria-label="Dot-art portrait of Nive, rebuilt from thousands of white dots" />;
}
