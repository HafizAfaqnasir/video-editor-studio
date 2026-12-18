import React, { useState } from 'react';
import { continueRender, delayRender, Easing, Img, interpolate, spring, staticFile } from 'remotion';
export const C = { black: '#0A0A0A', red: '#E3140C', deep: '#7A0A06', paper: '#F7F5F2' };
export const pf = (n: string) => staticFile('pf/' + n);
export const E = { out: Easing.bezier(0.16, 1, 0.3, 1), io: Easing.bezier(0.76, 0, 0.24, 1), in: Easing.bezier(0.7, 0, 0.84, 0), lin: (x: number) => x };
export const ip = (f: number, a: number, b: number, x: number, y: number, e: (n: number) => number = E.out) =>
  interpolate(f, [a, b], [x, y], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: e });
export const sp = (f: number, at: number, damping = 13, stiffness = 170, mass = 0.7) => (f < at ? 0 : spring({ frame: f - at, fps: 30, config: { damping, stiffness, mass } }));
export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  useState(() => {
    const mk = (fam: string, file: string, weight: string) => new FontFace(fam, `url(${pf('font/' + file)})`, { weight });
    Promise.all([mk('Poppins', 'Poppins-400.ttf', '400'), mk('Poppins', 'Poppins-600.ttf', '600'), mk('Poppins', 'Poppins-800.ttf', '800'), mk('Poppins', 'Poppins-900.ttf', '900'), mk('Mono', 'JetBrainsMono-500.ttf', '500')]
      .map((x) => x.load().then((y) => (document as any).fonts.add(y)))).then(() => continueRender(h));
  });
};
// image sequence: n = folder, i = 0-based frame
export const Seq: React.FC<{ n: string; i: number; len?: number; ext?: string; style?: React.CSSProperties }> = ({ n, i, len = 90, ext = 'jpg', style }) => (
  <Img src={pf(`${n}/${String(clamp(Math.floor(i), 0, len - 1) + 1).padStart(3, '0')}.${ext}`)} style={{ display: 'block', ...style }} />
);
export type Item = { n: string; ar: number; cover?: boolean };
const P = 9 / 16, W = 16 / 9;
export const ITEMS: Item[] = [
  { n: 'ultra', ar: P }, { n: 'cherat', ar: W }, { n: 'ggpod', ar: P }, { n: 'albumin', ar: P }, { n: 'kids', ar: W }, { n: 'swifter', ar: P }, { n: 'webafaq', ar: 1.6 }, { n: 'sansdirty', ar: P },
  { n: 'erased', ar: P, cover: true }, { n: 'walkin', ar: P }, { n: 'orakser3', ar: P }, { n: 'bunn', ar: P }, { n: 'shapes', ar: W }, { n: 'nhis', ar: P, cover: true }, { n: 'eviseren', ar: P }, { n: 'websalman', ar: 1.6 },
  { n: 'stately', ar: P }, { n: 'ocean', ar: P }, { n: 'swapp', ar: P, cover: true }, { n: 'evee', ar: P }, { n: 'fraction', ar: W }, { n: 'trd', ar: P }, { n: 'hiswill', ar: P }, { n: 'ehsaan', ar: P, cover: true },
  { n: 'marcus', ar: P }, { n: 'toolboy', ar: P }, { n: 'sans', ar: P }, { n: 'dlhabc', ar: P, cover: true }, { n: 'vertex', ar: P }, { n: 'bunnmug', ar: P }, { n: 'dental', ar: P, cover: true }, { n: 'paycheck', ar: P }, { n: 'swifterb', ar: P }, { n: 'orakser', ar: 1 },
];
export const Thumb: React.FC<{ it: Item; f: number; style?: React.CSSProperties }> = ({ it, f, style }) => {
  const s: React.CSSProperties = { width: '100%', height: '100%', objectFit: 'cover', ...style };
  if (it.cover) return <Img src={pf(`c_${it.n}.jpg`)} style={{ display: 'block', ...s }} />;
  const len = it.ar === 1.6 || it.n === 'cherat' ? 75 : 45, k = Math.floor(Math.max(0, f) / 2) % (2 * len - 2);
  return <Seq n={'t_' + it.n} len={len} i={k < len ? k : 2 * len - 2 - k} style={s} />;
};
export const Box: React.FC<{ children: React.ReactNode; size?: number; inv?: boolean; style?: React.CSSProperties }> = ({ children, size = 80, inv, style }) => (
  <div style={{ display: 'inline-block', background: inv ? C.red : '#fff', color: inv ? '#fff' : C.red, fontFamily: 'Poppins', fontWeight: 900, fontSize: size, letterSpacing: -size * 0.045, wordSpacing: size * 0.09, lineHeight: 1, padding: `${size * 0.2}px ${size * 0.26}px ${size * 0.16}px`, whiteSpace: 'nowrap', ...style }}>{children}</div>
);
export const Mono: React.FC<{ children: React.ReactNode; size?: number; style?: React.CSSProperties }> = ({ children, size = 30, style }) => (
  <div style={{ fontFamily: 'Mono', fontWeight: 500, fontSize: size, letterSpacing: 0.5, whiteSpace: 'nowrap', ...style }}>{children}</div>
);
export const Cursor: React.FC<{ size?: number }> = ({ size = 120 }) => (
  <svg width={size} height={size * 1.2} viewBox="0 0 100 120" style={{ overflow: 'visible', filter: 'drop-shadow(0 26px 22px rgba(0,0,0,.55))' }}>
    <path d="M13 9 L13 96 L36 75 L52 111 L70 103 L54 68 L86 66 Z" fill="#8d8d8d" strokeLinejoin="round" stroke="#8d8d8d" strokeWidth="8" />
    <path d="M8 4 L8 91 L31 70 L47 106 L65 98 L49 63 L81 61 Z" fill="#fff" stroke="#fff" strokeWidth="8" strokeLinejoin="round" />
  </svg>
);
// phone with real thickness: stacked rounded slabs
export const PW = 620, PH = 1240;
export const Phone: React.FC<{ children?: React.ReactNode; over?: React.ReactNode; layers?: number }> = ({ children, over, layers = 13 }) => {
  const w = PW, h = PH, r = w * 0.135, D = 58, b = w * 0.02;
  const abs: React.CSSProperties = { position: 'absolute', left: -w / 2, top: -h / 2, width: w, height: h, borderRadius: r };
  return (
    <div style={{ position: 'absolute', transformStyle: 'preserve-3d' }}>
      {Array.from({ length: layers }, (_, i) => (
        <div key={i} style={{ ...abs, transform: `translateZ(${-D / 2 + (D * i) / (layers - 1)}px)`, background: i === 0 || i === layers - 1 ? '#1b1b1d' : i % 4 === 2 ? '#5d5d62' : '#8c8c92' }} />
      ))}
      <div style={{ ...abs, transform: `translateZ(${-D / 2 - 1}px) rotateY(180deg)`, backfaceVisibility: 'hidden', background: 'linear-gradient(150deg,#2a2a2d,#0c0c0d 60%)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Box size={w * 0.17}>AI GUY</Box>
        <div style={{ position: 'absolute', left: w * 0.07, top: w * 0.07, width: w * 0.3, height: w * 0.3, borderRadius: w * 0.09, background: '#161617', border: '2px solid #3a3a3e' }}>
          {[[0.28, 0.28], [0.72, 0.28], [0.28, 0.72]].map(([x, y], i) => <div key={i} style={{ position: 'absolute', left: `${x * 100}%`, top: `${y * 100}%`, width: w * 0.105, height: w * 0.105, margin: -w * 0.0525, borderRadius: '50%', background: 'radial-gradient(circle at 35% 30%,#4a5a78,#05060a 60%)', border: '4px solid #3d3d42', boxSizing: 'border-box' }} />)}
        </div>
      </div>
      <div style={{ ...abs, transform: `translateZ(${D / 2 + 1}px)`, background: '#050505', backfaceVisibility: 'hidden', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: b, borderRadius: r - b, overflow: 'hidden', background: '#111' }}>
          {children}
          <div style={{ position: 'absolute', left: '50%', top: w * 0.028, width: w * 0.27, height: w * 0.075, marginLeft: -w * 0.135, borderRadius: 99, background: '#000' }} />
        </div>
      </div>
      {over && <div style={{ ...abs, transform: `translateZ(${D / 2 + 3}px)`, borderRadius: 0, backfaceVisibility: 'hidden' }}>{over}</div>}
    </div>
  );
};
export const Stage: React.FC<{ p?: number; y?: number; children: React.ReactNode }> = ({ p = 1700, y = 960, children }) => (
  <div style={{ position: 'absolute', inset: 0, perspective: p, perspectiveOrigin: `540px ${y}px`, overflow: 'hidden' }}>
    <div style={{ position: 'absolute', left: 540, top: y, transformStyle: 'preserve-3d' }}>{children}</div>
  </div>
);
export const shake = (f: number, at: number, amp: number, d = 14) => {
  const t = f - at; if (t < 0 || t > d) return 'none';
  const k = amp * (1 - t / d) ** 2; return `translate(${Math.sin(t * 2.9) * k}px, ${Math.cos(t * 3.7) * k}px) scale(${1 + k * 0.0012})`;
};
export const meIdx = (f: number) => (f < 82 ? f : 82 + 13 * (1 - Math.exp(-(f - 82) / 26)));
export const Me: React.FC<{ f: number; fg?: boolean }> = ({ f, fg }) => <Seq n={fg ? 'me_fg' : 'me'} ext={fg ? 'webp' : 'jpg'} len={96} i={meIdx(f)} style={{ position: 'absolute', left: 0, top: -12, width: 1080, height: 1944 }} />;
export const Empty: React.FC<{ w: number; h: number; glow?: number; children?: React.ReactNode }> = ({ w, h, glow = 1, children }) => (
  <div style={{ position: 'absolute', left: -w / 2, top: -h / 2, width: w, height: h, borderRadius: 26, background: 'rgba(247,245,242,.97)', boxShadow: `0 0 ${110 * glow}px ${34 * glow}px rgba(255,255,255,.5)`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <div style={{ position: 'absolute', inset: 16, borderRadius: 14, border: '5px dashed #b9b4ad' }} />{children}
  </div>
);
