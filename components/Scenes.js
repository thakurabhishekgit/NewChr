'use client';
import { useEffect, useMemo, useState } from 'react';
import Fireworks from './Fireworks';
import { ding, hoHoHo } from './audio';
import { ICON, WORDMARK } from './logos';

const stop = (e) => e.stopPropagation();

export function Wordmark({ className = '' }) {
  return <img src={WORDMARK} alt="Newmark" className={`wordmark ${className}`} />;
}

function SantaHat({ className = '' }) {
  return (
    <svg viewBox="0 0 120 100" className={`santa-hat ${className}`} aria-hidden>
      <path d="M10 80 Q40 10 95 20 Q110 25 108 55 L100 58 Q95 35 80 38 Q60 45 45 80 Z" fill="#d62828" />
      <rect x="2" y="74" width="62" height="18" rx="9" fill="#fff" />
      <circle cx="104" cy="60" r="11" fill="#fff" />
    </svg>
  );
}

/* ---------------- 1. Welcome ---------------- */
export function Welcome() {
  return (
    <div className="scene welcome">
      <div className="welcome-badge">
        <div className="ring r1" />
        <div className="ring r2" />
        <div className="ring r3" />
        <img src={ICON} alt="Newmark" className="icon-big" />
        <SantaHat className="hat-on-icon" />
      </div>
      <p className="eyebrow fade-up d1">The Newmark IT Team presents</p>
      <h1 className="festive-title fade-up d2">A Very Newmark Christmas</h1>
      <p className="subtitle fade-up d3">Honourable Judges, a little magic is waiting for you…</p>
      <div className="tap-hint fade-up d4">
        <span className="tap-dot" /> Tap anywhere to unwrap the magic
      </div>
    </div>
  );
}

/* ---------------- 2. Logo reveal ---------------- */
export function LogoReveal() {
  const bulbs = useMemo(() => Array.from({ length: 22 }, (_, i) => i), []);
  return (
    <div className="scene logo-reveal">
      <div className="marquee">
        <div className="marquee-bulbs top">
          {bulbs.map((i) => <span key={i} style={{ animationDelay: `${i * 0.08}s` }} />)}
        </div>
        <div className="wordmark-wrap">
          <Wordmark className="wordmark-xl" />
          <div className="shine" />
          <SantaHat className="hat-on-n" />
        </div>
        <div className="marquee-bulbs bottom">
          {bulbs.map((i) => <span key={i} style={{ animationDelay: `${i * 0.08 + 0.4}s` }} />)}
        </div>
      </div>
      <h2 className="celebrates fade-up d2">celebrates</h2>
      <h1 className="festive-title huge glow-text fade-up d3">Christmas 2026</h1>
      <p className="subtitle fade-up d4">Building spaces. Building futures. Building memories. 🎄</p>
    </div>
  );
}

/* ---------------- 3. Santa flies ---------------- */
export function SantaFly() {
  const stars = useMemo(
    () => Array.from({ length: 60 }, () => ({ l: Math.random() * 100, t: Math.random() * 55, d: Math.random() * 3 })),
    []
  );
  return (
    <div className="scene santa-scene">
      {stars.map((s, i) => (
        <span key={i} className="star" style={{ left: `${s.l}%`, top: `${s.t}%`, animationDelay: `${s.d}s` }} />
      ))}
      <div className="moon" />
      <div className="sleigh-track">
        <div className="sleigh">
          <div className="banner">
            <span>Merry Christmas from</span>
            <img src={WORDMARK} alt="Newmark" />
            <span>IT ✨</span>
          </div>
          <span className="sled">
            <span className="santa-in">🎅</span>
            <span className="sled-emoji">🛷</span>
            <img src={ICON} alt="" className="sled-logo" />
          </span>
          <span className="reins" />
          <span className="deer">🦌</span>
          <span className="deer">🦌</span>
          <span className="deer rudolph">🦌<i className="red-nose" /></span>
        </div>
      </div>
      <div className="gift-drops">
        {['🎁', '🎁', '🎁', '🎁', '🎁'].map((g, i) => (
          <span key={i} style={{ left: `${18 + i * 15}%`, animationDelay: `${2.2 + i * 0.7}s` }}>{g}</span>
        ))}
      </div>
      <div className="city">
        {Array.from({ length: 14 }, (_, i) => (
          <div key={i} className="building" style={{ height: `${40 + ((i * 37) % 90)}px` }}>
            {Array.from({ length: 6 }, (_, j) => <i key={j} style={{ animationDelay: `${(i * j) % 5}s` }} />)}
          </div>
        ))}
      </div>
      <div className="santa-caption">
        <h2 className="festive-title fade-up d3">Santa reviewed every pull request this year…</h2>
        <p className="subtitle fade-up d5">✅ All approved. Newmark was <b>very</b> nice. 🎅</p>
      </div>
    </div>
  );
}

/* ---------------- 4. Tree builds ---------------- */
export function TreeBuild() {
  const ornaments = [
    [100, 95, '#ff3b3b'], [128, 112, '#ffd34d'], [78, 120, '#4fb3ff'],
    [60, 165, '#ffd34d'], [100, 150, '#ff7ad9'], [140, 170, '#3ddc84'], [118, 140, '#ff3b3b'],
    [45, 225, '#4fb3ff'], [80, 210, '#ff3b3b'], [120, 230, '#ffd34d'], [158, 215, '#ff7ad9'], [100, 245, '#3ddc84'],
  ];
  const gifts = [
    { label: '99.99% Uptime', c: '#d62828' },
    { label: 'Zero Bugs', c: '#1a73c4' },
    { label: 'Happy Employees', c: '#2a9d4b' },
  ];
  return (
    <div className="scene tree-scene">
      <h2 className="festive-title fade-up d1">Compiling Christmas…</h2>
      <div className="tree-wrap">
        <svg viewBox="0 0 200 300" className="tree-svg">
          <defs>
            <radialGradient id="starGlow">
              <stop offset="0%" stopColor="#fff6b0" />
              <stop offset="100%" stopColor="#ffd34d" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect x="88" y="258" width="24" height="34" fill="#6b3e1f" className="trunk" />
          <polygon points="100,140 20,265 180,265" fill="#0f6b34" className="layer l3" />
          <polygon points="100,95 35,200 165,200" fill="#148a43" className="layer l2" />
          <polygon points="100,45 50,140 150,140" fill="#1aa851" className="layer l1" />
          <path d="M55 130 Q100 155 145 128" className="garland g1" />
          <path d="M42 190 Q100 220 158 188" className="garland g2" />
          <path d="M30 250 Q100 280 170 248" className="garland g3" />
          {ornaments.map(([x, y, c], i) => (
            <circle key={i} cx={x} cy={y} r="6" fill={c} className="ornament" style={{ animationDelay: `${2 + i * 0.12}s, ${3.5 + i * 0.2}s` }} />
          ))}
          <circle cx="100" cy="40" r="28" fill="url(#starGlow)" className="star-glow" />
          <polygon
            className="tree-star"
            points="100,18 106,34 123,34 109,44 114,60 100,50 86,60 91,44 77,34 94,34"
            fill="#ffd34d"
          />
        </svg>
        <div className="presents">
          {gifts.map((g, i) => (
            <div key={i} className="present" style={{ '--c': g.c, animationDelay: `${3.6 + i * 0.25}s` }}>
              <span className="ribbon-v" />
              <span className="ribbon-h" />
              <span className="present-label">{g.label}</span>
            </div>
          ))}
        </div>
      </div>
      <p className="subtitle fade-up d6">✔ Build succeeded — handcrafted with ❤️ by Newmark IT</p>
    </div>
  );
}

/* ---------------- 5. Terminal ---------------- */
const TERMINAL_LINES = [
  { t: '$ ssh santa@northpole.newmark.com', c: 'cmd' },
  { t: 'Connected. Welcome back, Santa 🎅', c: 'ok' },
  { t: '$ git checkout -b feature/christmas-2026', c: 'cmd' },
  { t: "Switched to a new branch 'feature/christmas-2026'", c: 'dim' },
  { t: '$ npm install joy peace happiness --save', c: 'cmd' },
  { t: 'added 2026 packages, found 0 vulnerabilities 🎁', c: 'ok' },
  { t: '$ sudo systemctl restart holiday-spirit', c: 'cmd' },
  { t: '● holiday-spirit.service — active (running) since forever', c: 'ok' },
  { t: '$ ./deploy.sh --target=judges --region=everywhere', c: 'cmd' },
  { t: 'Deploying cheer to every Newmark office worldwide…', c: 'dim' },
  { t: '[████████████████████████] 100%', c: 'bar' },
  { t: '✅ HTTP 200 JOLLY — Merry Christmas, Judges!', c: 'win' },
];

export function Terminal() {
  const [line, setLine] = useState(0);
  const [ch, setCh] = useState(0);

  useEffect(() => {
    if (line >= TERMINAL_LINES.length) return;
    const cur = TERMINAL_LINES[line];
    const isCmd = cur.c === 'cmd';
    if (ch < cur.t.length) {
      const id = setTimeout(() => setCh(isCmd ? ch + 1 : cur.t.length), isCmd ? 22 : 180);
      return () => clearTimeout(id);
    }
    const id = setTimeout(() => {
      setLine(line + 1);
      setCh(0);
    }, isCmd ? 180 : 320);
    return () => clearTimeout(id);
  }, [line, ch]);

  const done = line >= TERMINAL_LINES.length;
  return (
    <div className="scene terminal-scene">
      <div className="terminal" onPointerDown={stop}>
        <div className="term-bar">
          <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
          <span className="term-title">santa@newmark-it: ~/christmas</span>
        </div>
        <div className="term-body">
          {TERMINAL_LINES.slice(0, line + 1).map((l, i) => (
            <div key={i} className={`term-line ${l.c}`}>
              {i < line ? l.t : l.t.slice(0, ch)}
              {i === line && !done && <span className="cursor">▋</span>}
            </div>
          ))}
          {done && (
            <pre className="ascii-tree">
{`        *
       /.\\
      /..'\\
      /'.'\\
     /.''.'\\
     /.'.'.\\
    /'.''.'.\\
    ^^^[_]^^^`}
            </pre>
          )}
        </div>
      </div>
      <p className="subtitle fade-up d2">Ctrl + Alt + Celebrate 🎉</p>
    </div>
  );
}

/* ---------------- 6. Gift wishes ---------------- */
const WISHES = [
  'May your servers stay up and your stress stay down. 🎄',
  'Wishing you a year of zero downtime and infinite joy. ✨',
  'May your coffee be strong and your tickets be few. ☕',
  'No bugs, only hugs this Christmas! 🤗',
  'From our network to your heart — 100% packet delivery of love. ❤️',
  'May 2027 bring closed deals, open doors and endless smiles. 🏢',
  'Your happiness has been successfully deployed to production. 🚀',
  'May your Wi-Fi be strong and your family time even stronger. 📶',
  'Santa has approved your access request to unlimited joy. 🎅',
  'Here’s to building great spaces and greater memories together. 🌟',
];

function Confetti() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 70 }, () => ({
        x: (Math.random() - 0.5) * 700,
        y: -Math.random() * 500 - 100,
        r: Math.random() * 720,
        c: ['#ff3b3b', '#ffd34d', '#3ddc84', '#4fb3ff', '#ffffff', '#1a73c4'][(Math.random() * 6) | 0],
        d: Math.random() * 0.3,
      })),
    []
  );
  return (
    <div className="confetti">
      {pieces.map((p, i) => (
        <span
          key={i}
          style={{ '--x': `${p.x}px`, '--y': `${p.y}px`, '--r': `${p.r}deg`, background: p.c, animationDelay: `${p.d}s` }}
        />
      ))}
    </div>
  );
}

export function GiftWish() {
  const [opened, setOpened] = useState(null);
  const [wish, setWish] = useState('');
  const colors = ['#d62828', '#1a73c4', '#2a9d4b'];

  const open = (i) => {
    ding();
    setOpened(i);
    setWish(WISHES[(Math.random() * WISHES.length) | 0]);
  };

  return (
    <div className="scene gift-scene">
      <h2 className="festive-title fade-up d1">Pick a gift, Judge! 🎁</h2>
      <p className="subtitle fade-up d2">Each one holds a special wish from the Newmark IT team</p>
      <div className="gift-row">
        {colors.map((c, i) => (
          <button
            key={i}
            className={`gift ${opened === i ? 'open' : ''} ${opened !== null && opened !== i ? 'faded' : ''}`}
            style={{ '--c': c, animationDelay: `${0.4 + i * 0.15}s` }}
            onPointerDown={stop}
            onClick={(e) => {
              e.stopPropagation();
              open(i);
            }}
          >
            <span className="gift-lid"><span className="bow">🎀</span></span>
            <span className="gift-box"><span className="ribbon-v" /></span>
          </button>
        ))}
      </div>
      {opened !== null && (
        <div key={wish} className="wish-card" onPointerDown={stop}>
          <Confetti />
          <img src={ICON} alt="" className="wish-icon" />
          <p>{wish}</p>
          <button
            className="btn-ghost"
            onClick={(e) => {
              e.stopPropagation();
              open(opened);
            }}
          >
            Another wish ✨
          </button>
        </div>
      )}
    </div>
  );
}

/* ---------------- 7. Snow globe + countdown ---------------- */
function useCountdown() {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const year = new Date(now).getFullYear();
  let target = new Date(year, 11, 25).getTime();
  const isChristmas = new Date(now).getMonth() === 11 && new Date(now).getDate() === 25;
  if (now > target && !isChristmas) target = new Date(year + 1, 11, 25).getTime();
  const diff = Math.max(0, target - now);
  return {
    isChristmas,
    d: Math.floor(diff / 864e5),
    h: Math.floor((diff / 36e5) % 24),
    m: Math.floor((diff / 6e4) % 60),
    s: Math.floor((diff / 1e3) % 60),
  };
}

// [emoji, left %, bottom %, size px, z-index]
const GLOBE_ITEMS = [
  ['🎄', 8, 24, 40, 1],
  ['🎄', 17, 30, 30, 1],
  ['🦌', 15, 13, 32, 3],
  ['🎁', 26, 9, 24, 4],
  ['🎁', 33, 6, 18, 4],
  ['🎅', 64, 13, 38, 3],
  ['🎁', 61, 5, 20, 4],
  ['⛄', 76, 15, 34, 3],
  ['🎁', 73, 6, 20, 4],
  ['🎄', 79, 30, 30, 1],
  ['🎄', 86, 22, 38, 1],
  ['🔔', 23, 58, 20, 1],
  ['✨', 72, 62, 20, 1],
];

export function GlobeCountdown() {
  const { isChristmas, d, h, m, s } = useCountdown();
  const [shake, setShake] = useState(0);
  const flakes = useMemo(
    () => Array.from({ length: 40 }, () => ({ l: Math.random() * 100, d: Math.random() * 4, s: 3 + Math.random() * 4 })),
    []
  );

  return (
    <div className="scene globe-scene">
      <div
        key={shake}
        className={`globe ${shake ? 'shaking' : ''}`}
        onPointerDown={stop}
        onClick={(e) => {
          e.stopPropagation();
          ding();
          setShake((n) => n + 1);
        }}
      >
        <div className="glass">
          {flakes.map((f, i) => (
            <span
              key={i}
              className="globe-flake"
              style={{ left: `${f.l}%`, animationDelay: `${f.d}s`, animationDuration: `${shake ? f.s / 3 : f.s}s` }}
            />
          ))}
          <span className="globe-star">⭐</span>
          <div className="globe-sleigh">🦌🦌🛷</div>
          {GLOBE_ITEMS.map(([e, left, bottom, size, z], i) => (
            <span
              key={i}
              className="globe-item"
              style={{ left: `${left}%`, bottom: `${bottom}%`, fontSize: `${size}px`, zIndex: z, animationDelay: `${i * 0.3}s` }}
            >
              {e}
            </span>
          ))}
          <div className="globe-scene-inner">
            <div className="hq">
              <img src={ICON} alt="Newmark" className="hq-icon" />
              <div className="hq-body">
                <img src={WORDMARK} alt="Newmark" className="hq-sign" />
                <div className="hq-windows">
                  {Array.from({ length: 6 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.4}s` }} />)}
                </div>
                <span className="hq-door" />
              </div>
            </div>
          </div>
          <div className="globe-snow-ground" />
        </div>
        <div className="globe-base">NEWMARK · 2026</div>
      </div>
      <p className="tap-small">Tap the globe to shake it ❄️</p>
      {isChristmas ? (
        <h2 className="festive-title glow-text">🎉 It’s Christmas Day! 🎉</h2>
      ) : (
        <div className="countdown">
          {[['Days', d], ['Hours', h], ['Mins', m], ['Secs', s]].map(([label, v]) => (
            <div key={label} className="cd-box">
              <span className="cd-num">{String(v).padStart(2, '0')}</span>
              <span className="cd-label">{label}</span>
            </div>
          ))}
        </div>
      )}
      <p className="subtitle">until Santa lands at Newmark 🛷</p>
    </div>
  );
}

/* ---------------- 8. Finale ---------------- */
export function Finale() {
  const [hos, setHos] = useState([]);
  useEffect(() => {
    const id = setTimeout(() => hoHoHo(), 600);
    return () => clearTimeout(id);
  }, []);

  const addHo = (e) => {
    e.stopPropagation();
    hoHoHo();
    setHos((h) => [...h.slice(-8), { id: Date.now(), x: (Math.random() - 0.5) * 200 }]);
  };

  return (
    <div className="scene finale">
      <Fireworks rate={0.06} />
      <div className="finale-content">
        <Wordmark className="wordmark-lg fade-up d1" />
        <h1 className="festive-title huge glow-text fade-up d2">Merry Christmas</h1>
        <h2 className="festive-title fade-up d3">&amp; a Happy New Year 2027!</h2>
        <p className="subtitle fade-up d4">With love &amp; lots of uptime — <b>The Newmark IT Team</b> 💙</p>
        <button className="santa-wave fade-up d5" onPointerDown={stop} onClick={addHo} aria-label="Ho ho ho">
          🎅
          {hos.map((h) => (
            <span key={h.id} className="ho" style={{ '--x': `${h.x}px` }}>Ho Ho Ho!</span>
          ))}
        </button>
        <p className="tap-small fade-up d6">Tap Santa · Tap the sky for fireworks · → to replay</p>
      </div>
    </div>
  );
}

export const SCENES = [
  { name: 'Welcome', C: Welcome },
  { name: 'Newmark', C: LogoReveal },
  { name: 'Santa', C: SantaFly },
  { name: 'Tree', C: TreeBuild },
  { name: 'Terminal', C: Terminal },
  { name: 'Gifts', C: GiftWish },
  { name: 'Snow Globe', C: GlobeCountdown },
  { name: 'Finale', C: Finale },
];
