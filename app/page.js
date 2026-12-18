'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import Snow from '@/components/Snow';
import { SCENES, Wordmark } from '@/components/Scenes';
import { ding, startMusic, stopMusic } from '@/components/audio';
import { ICON } from '@/components/logos';

const AUTOPLAY_MS = 11000;
const IDLE_RESET_MS = 90000;
const SPARKS = ['❄️', '✨', '⭐', '🎄', '🎁', '❤️', '🔔'];

function StringLights() {
  const count = 28;
  return (
    <div className="string-lights" aria-hidden>
      <svg className="wire" viewBox="0 0 1000 40" preserveAspectRatio="none">
        <path d="M0 5 Q 35 35 71 5 T 143 5 T 214 5 T 286 5 T 357 5 T 429 5 T 500 5 T 571 5 T 643 5 T 714 5 T 786 5 T 857 5 T 929 5 T 1000 5" />
      </svg>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className={`bulb c${i % 5}`}
          style={{ left: `${(i + 0.5) * (100 / count)}%`, top: `${i % 2 ? 22 : 14}px`, animationDelay: `${(i % 7) * 0.2}s` }}
        />
      ))}
    </div>
  );
}

export default function Home() {
  const [scene, setScene] = useState(0);
  const [music, setMusic] = useState(false);
  const [auto, setAuto] = useState(false);
  const [sparks, setSparks] = useState([]);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [controlsVisible, setControlsVisible] = useState(true);
  const hideTimer = useRef(null);
  const lastInput = useRef(Date.now());
  const total = SCENES.length;

  const go = useCallback(
    (dir) => {
      setScene((s) => (s + dir + total) % total);
      ding();
    },
    [total]
  );

  const toggleMusic = useCallback(() => {
    setMusic((m) => {
      if (m) stopMusic();
      else startMusic();
      return !m;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
    else document.exitFullscreen?.();
  }, []);

  const burst = (x, y) => {
    const id = Date.now() + Math.random();
    const items = Array.from({ length: 12 }, (_, i) => ({
      e: SPARKS[(Math.random() * SPARKS.length) | 0],
      a: (i / 12) * Math.PI * 2,
      d: 60 + Math.random() * 70,
    }));
    setSparks((s) => [...s.slice(-5), { id, x, y, items }]);
    setTimeout(() => setSparks((s) => s.filter((b) => b.id !== id)), 1100);
  };

  const onPointerDown = (e) => {
    lastInput.current = Date.now();
    burst(e.clientX, e.clientY);
  };

  const onClick = () => {
    if (scene === total - 1) return;
    go(1);
  };

  useEffect(() => {
    // F11 browser fullscreen doesn't set fullscreenElement, so also compare window size to the screen.
    const onFs = () =>
      setIsFullscreen(
        !!document.fullscreenElement ||
          (window.innerHeight >= window.screen.height - 2 && window.innerWidth >= window.screen.width - 2)
      );
    onFs();
    document.addEventListener('fullscreenchange', onFs);
    window.addEventListener('resize', onFs);
    return () => {
      document.removeEventListener('fullscreenchange', onFs);
      window.removeEventListener('resize', onFs);
    };
  }, []);

  useEffect(() => {
    const reveal = () => {
      setControlsVisible(true);
      clearTimeout(hideTimer.current);
      if (isFullscreen) hideTimer.current = setTimeout(() => setControlsVisible(false), 3500);
    };
    reveal();
    window.addEventListener('pointermove', reveal);
    window.addEventListener('pointerdown', reveal);
    window.addEventListener('keydown', reveal);
    return () => {
      clearTimeout(hideTimer.current);
      window.removeEventListener('pointermove', reveal);
      window.removeEventListener('pointerdown', reveal);
      window.removeEventListener('keydown', reveal);
    };
  }, [isFullscreen]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const s = parseInt(params.get('scene'), 10);
    if (s >= 0 && s < total) setScene(s);
    if (params.has('autoplay')) setAuto(true);
  }, [total]);

  useEffect(() => {
    const onKey = (e) => {
      lastInput.current = Date.now();
      if (['ArrowRight', ' ', 'Enter', 'PageDown'].includes(e.key)) {
        e.preventDefault();
        go(1);
      } else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(e.key)) go(-1);
      else if (e.key.toLowerCase() === 'm') toggleMusic();
      else if (e.key.toLowerCase() === 'f') toggleFullscreen();
      else if (e.key.toLowerCase() === 'a') setAuto((a) => !a);
      else if (e.key === 'Home') setScene(0);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go, toggleMusic, toggleFullscreen]);

  useEffect(() => {
    if (!auto) return;
    const id = setTimeout(() => setScene((s) => (s + 1) % total), AUTOPLAY_MS);
    return () => clearTimeout(id);
  }, [auto, scene, total]);

  useEffect(() => {
    const id = setInterval(() => {
      if (!auto && Date.now() - lastInput.current > IDLE_RESET_MS) {
        lastInput.current = Date.now();
        setScene(0);
      }
    }, 5000);
    return () => clearInterval(id);
  }, [auto]);

  const Current = SCENES[scene].C;
  const ctrl = (fn) => (e) => {
    e.stopPropagation();
    lastInput.current = Date.now();
    fn();
  };

  return (
    <main className="stage" onPointerDown={onPointerDown} onClick={onClick}>
      <div className="sky" />
      <div className="aurora a1" />
      <div className="aurora a2" />
      <Snow intensity={scene === 6 ? 0.6 : 1} />
      <StringLights />

      <header className="top-brand" onClick={(e) => e.stopPropagation()}>
        <img src={ICON} alt="Newmark" className="brand-icon" />
        <Wordmark className="brand-wordmark" />
        <span className="brand-tag">IT · Christmas 2026</span>
      </header>

      <section className="scene-host" key={scene}>
        <Current />
      </section>

      <svg className="ground" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden>
        <path d="M0 90 Q 240 30 480 80 T 960 70 T 1440 60 L1440 160 L0 160 Z" fill="#dfeaf7" opacity="0.55" />
        <path d="M0 120 Q 300 70 620 110 T 1100 100 T 1440 95 L1440 160 L0 160 Z" fill="#ffffff" />
      </svg>

      {sparks.map((b) => (
        <div key={b.id} className="burst" style={{ left: b.x, top: b.y }}>
          {b.items.map((it, i) => (
            <span
              key={i}
              style={{ '--tx': `${Math.cos(it.a) * it.d}px`, '--ty': `${Math.sin(it.a) * it.d}px` }}
            >
              {it.e}
            </span>
          ))}
        </div>
      ))}

      <nav className={`controls ${controlsVisible ? '' : 'hidden'}`} onPointerDown={(e) => e.stopPropagation()} onClick={(e) => e.stopPropagation()}>
        <button className="ctrl-btn" onClick={ctrl(() => go(-1))} aria-label="Previous">‹</button>
        <div className="dots">
          {SCENES.map((s, i) => (
            <button
              key={s.name}
              className={`dot-btn ${i === scene ? 'active' : ''}`}
              onClick={ctrl(() => setScene(i))}
              title={s.name}
              aria-label={s.name}
            />
          ))}
        </div>
        <button className="next-btn" onClick={ctrl(() => go(1))}>
          {scene === total - 1 ? 'Replay 🔁' : 'Next 🎄'}
        </button>
        <button className={`ctrl-btn ${music ? 'on' : ''}`} onClick={ctrl(toggleMusic)} title="Music (M)">
          {music ? '🔔' : '🔕'}
        </button>
        <button className={`ctrl-btn ${auto ? 'on' : ''}`} onClick={ctrl(() => setAuto((a) => !a))} title="Autoplay (A)">
          {auto ? '⏸' : '▶'}
        </button>
        <button className={`ctrl-btn ${isFullscreen ? 'on' : ''}`} onClick={ctrl(toggleFullscreen)} title="Fullscreen (F)">
          {isFullscreen ? '🗗' : '⛶'}
        </button>
      </nav>
    </main>
  );
}
