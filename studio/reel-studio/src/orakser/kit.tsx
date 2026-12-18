import React, { useState } from 'react';
import { AbsoluteFill, continueRender, delayRender, Easing, interpolate, random, staticFile, useCurrentFrame } from 'remotion';

export const C = { red: '#ED1C24', blue: '#26A9E0', cyan: '#00C0F3', navy: '#04101F', ink: '#0B1B2E', paper: '#F5F8FB', white: '#FFFFFF' };
export const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
export const out = Easing.bezier(0.16, 1, 0.3, 1);
export const ip = (f: number, a: number, b: number, x = 0, y = 1, e = out) => interpolate(f, [a, b], [x, y], { ...clamp, easing: e });
export const lin = (f: number, a: number, b: number, x = 0, y = 1) => interpolate(f, [a, b], [x, y], clamp);

let p: Promise<unknown> | null = null;
export const useFonts = () => {
  const [h] = useState(() => delayRender('fonts'));
  if (!p) {
    const u = (n: string) => `url(${staticFile('orakser/' + n)})`;
    p = Promise.all([
      new FontFace('Anton', u('Anton-Regular.ttf')),
      new FontFace('Archivo', u('Archivo-Variable.ttf'), { weight: '100 900', stretch: '62% 125%' }),
      new FontFace('Bodoni', u('BodoniModa-Italic-Variable.ttf'), { weight: '400 900' }),
    ].map((f) => f.load().then((x) => (document as any).fonts.add(x))));
  }
  p.then(() => continueRender(h));
};

// ---------- brand runner, rebuilt as three joints from the Orakser mark ----------
export const Runner: React.FC<{ size: number; color: string; run?: number; glow?: number; style?: React.CSSProperties; outline?: boolean }> =
({ size, color, run = 0, glow = 0, style, outline }) => {
  // run = phase in radians; 0 = exact logo pose
  const a = Math.sin(run), b = 1 - Math.cos(run);
  const pr = outline ? { fill: 'none', stroke: color, strokeWidth: 16 } : { fill: color };
  return (
    <svg width={size} height={size * 0.9} viewBox="170 530 810 730" style={{ overflow: 'visible', filter: glow ? `drop-shadow(0 0 ${glow}px ${color})` : undefined, ...style }}>
      <g transform={`translate(0 ${-18 * b}) rotate(${a * 2} 620 850)`}>
        <circle cx="843" cy="642" r="103" {...pr} />
        <g transform={`rotate(${a * 16} 700 830)`}><path {...pr} d="M797 791L838 834L914 785C935 770 955 775 966 800C974 820 965 835 950 846L851 911C833 922 812 920 797 903L750 845C770 825 788 807 797 791Z" /></g>
        <path {...pr} d="M565 588C585 570 605 572 621 589L777 772L656 889L749 945C765 965 767 990 743 1013L659 1134L683 1200L671 1223L552 1156L656 999L516 920C487 895 482 870 505 849L638 725L587 667L535 714C510 730 485 728 473 702C463 685 472 665 497 645Z" />
        <g transform={`rotate(${-a * 18} 505 915)`}><path {...pr} d="M469 894C472 925 500 945 532 953L287 1195L316 1224L317 1250L257 1250L180 1181Z" /></g>
      </g>
    </svg>
  );
};

// ---------- kinetic captions ----------
export type Word = { t: string; at: number; k?: 'sans' | 'serif'; c?: 'white' | 'cyan' | 'red'; s?: number; out?: number };
const GRAD = { white: 'linear-gradient(180deg,#fff 30%,#c9dbea 100%)', cyan: 'linear-gradient(180deg,#d8fbff 5%,#2fd2ff 55%,#0b93d6 100%)', red: 'linear-gradient(180deg,#ffd2d0 0%,#ff4a4f 45%,#e0121c 100%)' };
const GLOW = { white: 'drop-shadow(0 3px 10px rgba(0,6,18,.75))', cyan: 'drop-shadow(0 0 16px rgba(0,180,255,.65)) drop-shadow(0 3px 8px rgba(0,6,18,.7))', red: 'drop-shadow(0 0 18px rgba(255,30,40,.65)) drop-shadow(0 3px 8px rgba(10,0,5,.7))' };
export const Cap: React.FC<{ lines: Word[][]; y: number; end: number; x?: number; align?: 'center' | 'flex-start'; gap?: number }> = ({ lines, y, end, x = 0, align = 'center', gap = -4 }) => {
  const f = useCurrentFrame();
  const first = lines[0][0].at;
  if (f < first - 1 || f > end + 5) return null;
  const o = 1 - ip(f, end, end + 5, 0, 1, Easing.in(Easing.quad));
  return (
    <div style={{ position: 'absolute', left: 0, width: 1080, top: y, transform: `translate(${x}px, ${(1 - o) * -26}px) scale(${lin(f, first, end + 5, 1, 1.035)})`, opacity: o, filter: o < 1 ? `blur(${(1 - o) * 12}px)` : undefined, display: 'flex', flexDirection: 'column', alignItems: align, gap }}>
      {lines.map((l, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 20 }}>
          {l.map((w, j) => {
            const serif = w.k === 'serif', c = w.c ?? (serif ? 'cyan' : 'white');
            const e = ip(f, w.at - 1, w.at + 8), bl = (1 - ip(f, w.at - 1, w.at + 5)) * 16;
            return (
              <span key={j} style={{ filter: GLOW[c], display: 'inline-block' }}>
                <span style={{
                  display: 'inline-block', opacity: ip(f, w.at - 1, w.at + 3), transform: serif ? `translateX(${(1 - e) * -50}px) skewX(${(1 - e) * -16}deg)` : `translateY(${(1 - e) * 46}px) scale(${1.14 - 0.14 * e})`,
                  filter: bl > 0.3 ? `blur(${bl}px)` : undefined,
                  fontFamily: serif ? 'Bodoni' : 'Archivo', fontWeight: 800, fontVariationSettings: serif ? "'opsz' 11" : undefined, fontStretch: serif ? undefined : '104%', fontSize: w.s ?? (serif ? 142 : 72), letterSpacing: serif ? -3 : -2.2, lineHeight: serif ? 1.08 : 1.12,
                  backgroundImage: GRAD[c], WebkitBackgroundClip: 'text', color: 'transparent', padding: serif ? '0 16px 14px 10px' : '0 2px 6px', whiteSpace: 'nowrap',
                }}>{w.t}</span>
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// ---------- rubber stamp ----------
export const Stamp: React.FC<{ text: string; at: number; color: string; size?: number; rot?: number; style?: React.CSSProperties; blend?: boolean }> = ({ text, at, color, size = 96, rot = -9, style, blend = true }) => {
  const f = useCurrentFrame();
  if (f < at - 3) return null;
  const s = f < at ? lin(f, at - 3, at, 2.5, 0.94) : ip(f, at, at + 5, 0.94, 1);
  return (
    <div style={{ position: 'absolute', transform: `rotate(${rot}deg) scale(${s})`, opacity: lin(f, at - 3, at - 1), mixBlendMode: blend ? 'multiply' : undefined, ...style }}>
      <div style={{ border: `${size * 0.085}px solid ${color}`, borderRadius: size * 0.16, padding: 5, filter: 'url(#rough)' }}>
        <div style={{ border: `${size * 0.03}px solid ${color}`, borderRadius: size * 0.1, padding: `${size * 0.02}px ${size * 0.26}px`, fontFamily: 'Anton', fontSize: size, letterSpacing: size * 0.04, color, lineHeight: 1.22, whiteSpace: 'nowrap' }}>{text}</div>
      </div>
    </div>
  );
};
export const Defs: React.FC = () => (
  <svg width="0" height="0" style={{ position: 'absolute' }}>
    <filter id="rough" x="-5%" y="-5%" width="110%" height="110%">
      <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="4" result="n" />
      <feDisplacementMap in="SourceGraphic" in2="n" scale="5" result="d" />
      <feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="2" seed="9" result="g" />
      <feColorMatrix in="g" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -7 4.9" result="m" />
      <feComposite in="d" in2="m" operator="in" />
    </filter>
  </svg>
);

// hit shake, f relative to the impact
export const shake = (f: number, amp = 14) => {
  if (f < 0 || f > 9) return { x: 0, y: 0 };
  const d = amp * Math.exp(-f / 2.6);
  return { x: (random('x' + f) - 0.5) * 2 * d, y: (random('y' + f) - 0.5) * 2 * d };
};
export const Fill = AbsoluteFill;
