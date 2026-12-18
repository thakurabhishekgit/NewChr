'use client';
import { useEffect, useRef } from 'react';

const COLORS = ['#ff3b3b', '#ffd34d', '#3ddc84', '#4fb3ff', '#ffffff', '#ff7ad9', '#1a73c4'];

export default function Fireworks({ rate = 0.04 }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    let w, h, raf;
    const rockets = [];
    const sparks = [];

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const launch = (x) => {
      rockets.push({
        x: x ?? w * (0.15 + Math.random() * 0.7),
        y: h,
        vy: -(h / 70 + Math.random() * 4),
        targetY: h * (0.12 + Math.random() * 0.35),
        color: COLORS[(Math.random() * COLORS.length) | 0],
      });
    };

    const explode = (r) => {
      const n = 70 + ((Math.random() * 50) | 0);
      const heart = Math.random() < 0.2;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        let vx, vy;
        if (heart) {
          vx = 16 * Math.pow(Math.sin(a), 3) * 0.32;
          vy = -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)) * 0.32;
        } else {
          const s = Math.random() * 5 + 1.5;
          vx = Math.cos(a) * s;
          vy = Math.sin(a) * s;
        }
        sparks.push({ x: r.x, y: r.y, vx, vy, life: 1, color: Math.random() < 0.15 ? '#fff' : r.color });
      }
    };

    const onClick = (e) => launch(e.clientX);
    window.addEventListener('pointerdown', onClick);

    const loop = () => {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      if (Math.random() < rate) launch();

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.y += r.vy;
        ctx.fillStyle = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.5, 0, Math.PI * 2);
        ctx.fill();
        if (r.y <= r.targetY) {
          explode(r);
          rockets.splice(i, 1);
        }
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= 0.98;
        s.vy = s.vy * 0.98 + 0.05;
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.012;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointerdown', onClick);
    };
  }, [rate]);

  return <canvas ref={ref} className="fireworks-canvas" aria-hidden />;
}
