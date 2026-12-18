'use client';
import { useEffect, useRef } from 'react';

export default function Snow({ intensity = 1 }) {
  const ref = useRef(null);
  const intensityRef = useRef(intensity);
  intensityRef.current = intensity;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let w, h, raf;
    let flakes = [];
    let t = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const make = (top) => ({
      x: Math.random() * w,
      y: top ? -10 : Math.random() * h,
      r: Math.random() * 2.6 + 0.6,
      vy: Math.random() * 0.8 + 0.4,
      phase: Math.random() * Math.PI * 2,
      o: Math.random() * 0.6 + 0.4,
    });

    resize();
    flakes = Array.from({ length: 260 }, () => make(false));
    window.addEventListener('resize', resize);

    const loop = () => {
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      const target = Math.floor(260 * intensityRef.current);
      while (flakes.length < target) flakes.push(make(true));
      if (flakes.length > target) flakes.length = target;
      const wind = Math.sin(t * 0.7) * 0.6;
      for (const f of flakes) {
        f.y += f.vy * (1 + f.r * 0.3) * Math.max(1, intensityRef.current * 0.8);
        f.x += wind + Math.sin(t * 2 + f.phase) * 0.4;
        if (f.y > h + 10) Object.assign(f, make(true));
        if (f.x > w + 10) f.x = -10;
        if (f.x < -10) f.x = w + 10;
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,255,255,${f.o})`;
        ctx.shadowColor = 'rgba(255,255,255,0.8)';
        ctx.shadowBlur = f.r * 2;
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={ref} className="snow-canvas" aria-hidden />;
}
