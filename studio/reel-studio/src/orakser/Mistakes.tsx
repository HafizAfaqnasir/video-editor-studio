// Orakser "3 Mistakes" reel. Idea from the logo: the red runner = mistakes on your heels, the blue runner = Orakser keeping you ahead.
// Every mistake is a case file that gets a red stamp; at the CTA all three flip to HANDLED.
import React from 'react';
import { AbsoluteFill, Easing, Img, interpolate, OffthreadVideo, random, Sequence, staticFile, useCurrentFrame } from 'remotion';
import { SEGS, TOTAL as T, at, seg } from './edl';
import { C, Cap, clamp, Defs, ip, lin, out, Runner, shake, Stamp, useFonts } from './kit';
export const TOTAL = T;
const pub = (n: string) => staticFile('orakser/' + n);

// ---------- shot: graded plate, optional depth layer between hall and presenter ----------
const Shot: React.FC<{ id: string; cam?: (f: number) => { s: number; x?: number; y?: number }; behind?: React.ReactNode; children?: React.ReactNode }> = ({ id, cam, behind, children }) => {
  const f = useCurrentFrame();
  const c = cam ? cam(f) : { s: 1 };
  const tr = `translate(${c.x ?? 0}px, ${c.y ?? 0}px) scale(${c.s})`;
  const v: React.CSSProperties = { position: 'absolute', inset: 0, width: 1080, height: 1920 };
  return (
    <AbsoluteFill style={{ background: C.navy, overflow: 'hidden' }}>
      <AbsoluteFill style={{ transform: tr, transformOrigin: '540px 720px' }}><OffthreadVideo muted src={pub(id + '.mp4')} style={v} /></AbsoluteFill>
      {behind}
      {behind && <AbsoluteFill style={{ transform: tr, transformOrigin: '540px 720px' }}><OffthreadVideo muted transparent src={pub(id + '_fg.mov')} style={v} /></AbsoluteFill>}
      {children}
    </AbsoluteFill>
  );
};
const punch = (f: number, a: number, from: number, to: number, d = 6) => ip(f, a, a + d, from, to);

// ---------- S1 hook ----------
const S1: React.FC = () => {
  const f = useCurrentFrame();
  const W = [at('s1', 0.5), at('s1', 1.38), at('s1', 2.16)];
  const k = f >= W[2] ? 2 : f >= W[1] ? 1 : 0;
  const sh = shake(f - W[k], 20);
  const s = [1.02, 1.1, 1.24][k] * (1 + 0.05 * ip(f, W[k], W[k] + 4, 1, 0)) + Math.max(0, f - W[k]) * 0.0012;
  return (
    <Shot id="s1" cam={() => ({ s, x: sh.x, y: sh.y })} behind={
      <AbsoluteFill>
        {k === 2 && <AbsoluteFill style={{ background: `rgba(237,28,36,${0.42 - 0.2 * lin(f, W[2], W[2] + 8)})`, mixBlendMode: 'multiply' }} />}
        {W.map((w, i) => {
          if (f < w - 1) return null;
          const e = ip(f, w - 1, w + 4), solid = i === k, big = i === 2;
          if (k === 2 && !big && f > W[2] + 2) return null;
          return (
            <div key={i} style={{ position: 'absolute', left: 0, width: 1080, top: big ? 150 : 60 + i * 320, textAlign: 'center', fontFamily: 'Anton', fontSize: big ? 580 : 400, lineHeight: 1, letterSpacing: 4,
              transform: `scale(${1.5 - 0.5 * e}, ${(1.5 - 0.5 * e) * (big ? 1.06 : 0.92)})`, opacity: solid ? 1 : 0.8, color: solid ? (i === 2 ? C.red : C.white) : 'transparent',
              WebkitTextStroke: solid ? undefined : '4px rgba(255,255,255,.75)', filter: solid && i === 2 ? 'drop-shadow(0 0 40px rgba(237,28,36,.8))' : 'drop-shadow(0 8px 24px rgba(0,8,20,.5))' }}>WAIT</div>
          );
        })}
      </AbsoluteFill>}>
    </Shot>
  );
};

// ---------- S2 ----------
const S2: React.FC = () => {
  const f = useCurrentFrame(); const m = at('s2', 6.5);
  const L = 1900;
  return (
    <Shot id="s2" cam={(g) => ({ s: 1.06 + g * 0.0012 + punch(g, m, 0, 0.1) })}>
      <Cap y={1120} end={49} lines={[[{ t: "Don't make", at: at('s2', 5.42) }, { t: 'these', at: at('s2', 5.95) }], [{ t: 'Business', at: at('s2', 6.2), s: 96 }], [{ t: 'Mistakes', at: m, k: 'serif', c: 'red', s: 196 }]]} />
      <svg width="1080" height="420" style={{ position: 'absolute', left: 0, top: 1262, opacity: 1 - lin(f, 48, 51) }} viewBox="0 0 1080 420">
        <path d="M150 215C120 90 420 40 640 52C880 64 1000 130 965 225C930 320 610 350 400 326C230 306 110 240 205 140" fill="none" stroke={C.red} strokeWidth="9" strokeLinecap="round" strokeDasharray={`${L}`} strokeDashoffset={L * (1 - ip(f, m + 4, m + 15, 0, 1, Easing.inOut(Easing.cubic)))} opacity={f > m + 4 ? 0.95 : 0} style={{ filter: 'drop-shadow(0 0 10px rgba(237,28,36,.8))' }} />
      </svg>
    </Shot>
  );
};

// ---------- S3: brand + years of work, then the price ----------
const S3: React.FC = () => {
  const f = useCurrentFrame();
  const sal = at('s3', 2.0), lek = at('s3', 3.72), meh = at('s3', 6.48);
  const yr = Math.min(10, 1 + Math.floor(lin(f, sal, at('s3', 3.3)) * 9.99));
  const d = (i: number) => Math.floor(random(`c${i}-${Math.floor(f / 2)}`) * 9) + 1;
  const cost = `${d(0)}${d(1)},${d(2)}${d(3)},${d(4)}${d(5)}${d(6)}`;
  const on = ip(f, sal, sal + 8), off = ip(f, lek - 4, lek + 4);
  const sh = shake(f - meh, 12);
  return (
    <Shot id="s3" cam={(g) => ({ s: 1.04 + punch(g, lek, 0, 0.07) + punch(g, meh, 0, 0.07), x: sh.x, y: sh.y })} behind={
      <AbsoluteFill>
        <div style={{ position: 'absolute', top: 250, left: 40, width: 1000, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', opacity: on * (1 - off), transform: `translateY(${off * -90}px)` }}>
          <div style={{ fontFamily: 'Anton', fontSize: 200, color: C.white, lineHeight: 1, filter: 'drop-shadow(0 6px 20px rgba(0,8,20,.6))' }}>SAAL</div>
          <div style={{ fontFamily: 'Anton', fontSize: 470, color: C.cyan, lineHeight: 0.95, filter: `drop-shadow(0 0 30px ${C.blue})` }}>{String(yr).padStart(2, '0')}</div>
        </div>
        {f >= lek && <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(237,28,36,${0.42 * ip(f, meh - 8, meh + 4)}), rgba(237,28,36,0) 70%)` }} />}
        {f >= meh - 1 && <div style={{ position: 'absolute', top: 205, left: 0, width: 1080, textAlign: 'center', whiteSpace: 'nowrap', fontFamily: 'Anton', fontSize: 196, color: C.white, transform: `scale(${ip(f, meh - 1, meh + 5, 1.3, 1)})`, filter: 'drop-shadow(0 0 30px rgba(237,28,36,.9))' }}>Rs {cost}</div>}
      </AbsoluteFill>}>
      <Cap y={1150} end={lek - 4} lines={[[{ t: 'Brand', at: at('s3', 1.38), s: 92 }, { t: 'Aapka', at: at('s3', 1.64), k: 'serif', s: 150 }], [{ t: 'Saalon ki', at: at('s3', 2.28) }, { t: 'mehnat aapki', at: at('s3', 2.76) }]]} />
      <Cap y={1150} end={at('s3', 5.72)} lines={[[{ t: 'Lekin business mein', at: lek + 2, s: 66 }], [{ t: 'kuch aisi', at: at('s3', 4.5), s: 66 }], [{ t: 'Mistakes', at: at('s3', 4.9), k: 'serif', c: 'red', s: 160 }]]} />
      <Cap y={1150} end={144} lines={[[{ t: 'jo baad mein aapko bohat', at: at('s3', 5.94), s: 64 }], [{ t: 'Mehngi', at: meh, k: 'serif', c: 'red', s: 190 }], [{ t: 'par sakti hain', at: at('s3', 6.78) }]]} />
    </Shot>
  );
};

// ---------- giant number behind the presenter ----------
const Num: React.FC<{ n: string; until: number }> = ({ n, until }) => {
  const f = useCurrentFrame(); const e = ip(f, 0, 9), o = 1 - ip(f, until, until + 10);
  const g: React.CSSProperties = { position: 'absolute', top: 215, width: 520, textAlign: 'center', fontFamily: 'Anton', fontSize: 760, lineHeight: 1, color: C.red, filter: 'drop-shadow(0 0 34px rgba(237,28,36,.65))' };
  return o <= 0 ? null : (
    <AbsoluteFill style={{ opacity: Math.min(1, e * 2) * o }}>
      <div style={{ ...g, left: 6, transform: `translateX(${(1 - e) * -380}px)` }}>{n[0]}</div>
      <div style={{ ...g, left: 554, transform: `translateX(${(1 - e) * 380}px)` }}>{n[1]}</div>
    </AbsoluteFill>
  );
};

// ---------- case file ----------
const Row: React.FC<{ a: string; b?: string; at: number; bad: number }> = ({ a, b, at: t, bad }) => {
  const f = useCurrentFrame(); const e = ip(f, t - 1, t + 8), x = ip(f, bad, bad + 5);
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 26, opacity: e, transform: `translateX(${(1 - e) * 60}px)` }}>
      <div style={{ width: 64, height: 64, boxSizing: 'border-box', border: `6px solid ${x > 0 ? C.red : '#9fb2c4'}`, borderRadius: 12, flexShrink: 0 }}>
        <svg viewBox="0 0 52 52" width="52" height="52" style={{ display: 'block' }}><path d="M12 12L40 40M40 12L12 40" stroke={C.red} strokeWidth="8" strokeLinecap="round" strokeDasharray="42" strokeDashoffset={42 * (1 - x)} opacity={x > 0 ? 1 : 0} /></svg>
      </div>
      <div style={{ fontFamily: 'Archivo', fontWeight: 800, fontSize: 60, letterSpacing: -1.6, color: C.ink, lineHeight: 1.05, whiteSpace: 'nowrap' }}>{a}{b && <div style={{ fontFamily: 'Bodoni', fontVariationSettings: "'opsz' 11", fontWeight: 800, fontSize: 84, letterSpacing: -2, color: '#0a73b8' }}>{b}</div>}</div>
    </div>
  );
};
const CaseFile: React.FC<{ n: string; at: number; hit: number; end: number; rot?: number; children: React.ReactNode; stamp: React.ReactNode }> = ({ n, at: t, hit, end, rot = -2.2, children, stamp }) => {
  const f = useCurrentFrame(); if (f < t) return null;
  const e = ip(f, t, t + 13), sh = shake(f - hit, 12), o = ip(f, end, end + 7, 0, 1, Easing.in(Easing.cubic));
  return (
    <div style={{ position: 'absolute', left: 90, top: 1062, width: 900, transform: `translate(${sh.x}px, ${(1 - e) * 900 + sh.y + o * 900}px) rotate(${rot + (1 - e) * 9 + lin(f, t, end, 0, 0.8)}deg)` }}>
      <div style={{ position: 'absolute', left: 14, top: -44, height: 70, padding: '8px 40px 0', background: C.blue, borderRadius: '16px 16px 0 0', fontFamily: 'Archivo', fontWeight: 800, fontSize: 32, letterSpacing: 3, color: '#fff' }}>CASE FILE {n} / 03</div>
      <div style={{ position: 'relative', background: `linear-gradient(170deg,#fff, ${C.paper} 60%, #e3ebf2)`, borderRadius: 18, padding: '46px 48px 150px', boxShadow: '0 40px 90px rgba(0,5,16,.65), 0 4px 10px rgba(0,5,16,.3)', display: 'flex', flexDirection: 'column', gap: 28, minHeight: 360 }}>
        {children}
        <div style={{ position: 'absolute', left: 48, right: 48, bottom: 128, borderTop: '3px dashed #b9c8d6' }} />
        <div style={{ position: 'absolute', left: 50, bottom: 46, fontFamily: 'Archivo', fontWeight: 800, fontSize: 40, letterSpacing: 3, color: '#7d92a6' }}>STATUS:</div>
        {stamp}
      </div>
    </div>
  );
};

const S4: React.FC = () => {
  const hit = at('s4', 5.16), card = at('s4', 2.6);
  return (
    <Shot id="s4" cam={(g) => ({ s: 1.06 + g * 0.0008 + punch(g, hit, 0, 0.07), y: ip(g, card, card + 14, 0, -20) })} behind={<Num n="01" until={card + 2} />}>
      <Cap y={1140} end={card - 1} lines={[[{ t: 'First', at: at('s4', 1.78), s: 100 }], [{ t: 'Mistake', at: at('s4', 2.0), k: 'serif', c: 'red', s: 190 }]]} />
      <CaseFile n="01" at={card} hit={hit} end={99} stamp={<Stamp text="IGNORED" at={hit} color={C.red} size={118} rot={-5} style={{ right: 60, bottom: -8 }} />}>
        <Row a="Business ki proper" b="Registration" at={at('s4', 2.72)} bad={hit + 3} />
        <Row a="Documentation" at={at('s4', 4.14)} bad={hit + 6} />
      </CaseFile>
    </Shot>
  );
};

const S5a: React.FC = () => (
  <Shot id="s5a" cam={(g) => ({ s: 1.04 + g * 0.002 })} behind={<Num n="02" until={40} />}>
    <Cap y={1140} end={30} lines={[[{ t: 'Second', at: 3, s: 100 }], [{ t: 'Mistake', at: 10, k: 'serif', c: 'red', s: 190 }]]} />
  </Shot>
);

// ---------- brand sign (used in G2 and S5b) ----------
const Sign: React.FC<{ a: string; b: string; color: string; draw?: number; w?: number; tm?: 'empty' | 'r' | null; pulse?: number }> = ({ a, b, color, draw = 1, w = 800, tm, pulse = 0 }) => (
  <div style={{ position: 'relative', width: w, height: w * 0.42 }}>
    <svg width={w} height={w * 0.42} viewBox="0 0 800 336" style={{ position: 'absolute', overflow: 'visible', filter: `drop-shadow(0 0 14px ${color})` }}>
      <rect x="6" y="6" width="788" height="324" rx="34" fill="rgba(3,14,28,.93)" stroke={color} strokeWidth="9" pathLength={1} strokeDasharray="1" strokeDashoffset={1 - draw} />
      <rect x="28" y="28" width="744" height="280" rx="20" fill="none" stroke={color} strokeWidth="2.5" opacity={0.6 * draw} />
    </svg>
    <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: lin(draw, 0.5, 1) }}>
      <div style={{ fontFamily: 'Archivo', fontWeight: 800, fontSize: w * 0.07, color: '#fff', letterSpacing: 6, lineHeight: 1.1 }}>{a}</div>
      <div style={{ fontFamily: 'Bodoni', fontVariationSettings: "'opsz' 11", fontWeight: 900, fontSize: w * 0.122, color, letterSpacing: -2, lineHeight: 1.1, whiteSpace: 'nowrap', textShadow: `0 0 26px ${color}` }}>{b}</div>
    </div>
    {tm && (
      <div style={{ position: 'absolute', right: -34, top: -46, width: 132, height: 132, boxSizing: 'border-box', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: tm === 'r' ? C.red : '#07182b', border: tm === 'r' ? '6px solid #fff' : `6px dashed ${C.red}`, transform: `scale(${1 + pulse * 0.12})`, boxShadow: `0 0 ${20 + pulse * 40}px rgba(237,28,36,.8)`, fontFamily: 'Archivo', fontWeight: 900, fontSize: tm === 'r' ? 80 : 44, color: tm === 'r' ? '#fff' : '#ff6a6f' }}>{tm === 'r' ? 'R' : 'TM?'}</div>
    )}
  </div>
);

const Grid: React.FC = () => {
  const f = useCurrentFrame();
  return <AbsoluteFill style={{ opacity: 0.16, backgroundImage: `linear-gradient(${C.blue} 1.5px, transparent 1.5px), linear-gradient(90deg, ${C.blue} 1.5px, transparent 1.5px)`, backgroundSize: '108px 108px', backgroundPosition: `0 ${f * 0.8}px`, WebkitMaskImage: 'radial-gradient(70% 50% at 50% 40%, #000, transparent)' }} />;
};

// ---------- G2: full-screen graphic for the trademark line that was not spoken on camera ----------
const G2: React.FC = () => {
  const f = useCurrentFrame();
  const pulse = f > 22 ? Math.abs(Math.sin((f - 22) / 4.4)) : 0;
  const z = 1 + lin(f, 0, 64, 0, 0.06);
  const sh = shake(f - 44, 14);
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(90% 60% at 50% 38%, #0c3154 0%, #061a30 48%, #020913 100%)', overflow: 'hidden' }}>
      <Grid />
      <AbsoluteFill style={{ transform: `translate(${sh.x}px,${sh.y}px) scale(${z})` }}>
        <svg width="1080" height="500" style={{ position: 'absolute', top: 300, filter: `drop-shadow(0 0 8px ${C.cyan})` }}>
          {[330, 750].map((x) => <line key={x} x1={x} x2={x} y1={0} y2={ip(f, 0, 8, 0, 130)} stroke={C.cyan} strokeWidth="6" />)}
        </svg>
        <div style={{ position: 'absolute', left: 140, top: 430, transformOrigin: '50% -130px', transform: `rotate(${Math.sin(f / 7) * 1.6 * Math.exp(-f / 40)}deg)` }}>
          <Sign a="YEH HAI" b="Aapka Brand" color={C.cyan} draw={ip(f, 3, 18, 0, 1, Easing.inOut(Easing.cubic))} tm={f > 20 ? 'empty' : null} pulse={pulse} />
        </div>
        <Cap y={900} end={66} lines={[[{ t: 'Brand name ko', at: 14, s: 76 }], [{ t: 'Trademark', at: 22, k: 'serif', s: 158 }], [{ t: 'ke zariye protect', at: 31, s: 76 }], [{ t: 'na karna', at: 44, k: 'serif', c: 'red', s: 170 }]]} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

// ---------- S5b: the sign flips to someone else ----------
const S5b: React.FC = () => {
  const f = useCurrentFrame();
  const flip = at('s5b', 4.78), hit = at('s5b', 5.72), inn = at('s5b', 4.28);
  const r = ip(f, flip, flip + 14, 0, 180, Easing.inOut(Easing.cubic)), back = r > 90;
  const e = ip(f, inn - 4, inn + 10), sh = shake(f - hit, 14);
  return (
    <Shot id="s5b" cam={(g) => ({ s: 1.03 + punch(g, flip, 0, 0.06, 10) + punch(g, hit, 0, 0.05), x: sh.x, y: sh.y })}>
      <Cap y={1150} end={inn - 4} lines={[[{ t: 'Aapki saalon ki', at: at('s5b', 3.04) }], [{ t: 'Mehnat', at: at('s5b', 3.7), k: 'serif', s: 180 }]]} />
      {f >= inn - 4 && <div style={{ position: 'absolute', left: 130, top: 1080, perspective: 1600, transform: `translateY(${(1 - e) * 700}px)` }}>
        <div style={{ transform: `rotateY(${back ? r - 180 : r}deg)` }}>
          {back ? <Sign a="AB YEH HAI" b="Kisi Aur Ka" color="#ff3b41" w={800} tm={f >= hit ? 'r' : null} pulse={Math.max(0, 1 - (f - hit) / 8) * 3} /> : <Sign a="YEH HAI" b="Aapka Brand" color={C.cyan} w={800} />}
        </div>
      </div>}
      <Cap y={1436} end={86} gap={-10} lines={[[{ t: 'kisi aur ke naam par', at: flip, s: 60 }], [{ t: 'REGISTER', at: hit, c: 'red', s: 80 }, { t: 'ho sakta hai', at: at('s5b', 5.98), s: 60 }]]} />
    </Shot>
  );
};

// ---------- S6: deadline ----------
const Cal: React.FC<{ last: number }> = ({ last }) => {
  const f = useCurrentFrame();
  const t0 = at('s6', 4.06), steps = [t0 + 10, t0 + 24, t0 + 35, t0 + 44, last + 2]; // pages tear faster and faster
  const n = steps.filter((x) => f >= x).length, days = 5 - n;
  const st = n ? steps[n - 1] : -99, tear = lin(f, st, st + 7);
  const page = (d: number, style: React.CSSProperties = {}) => (
    <div style={{ position: 'absolute', inset: 0, background: '#fff', borderRadius: 16, overflow: 'hidden', boxShadow: '0 8px 22px rgba(0,10,30,.25)', ...style }}>
      <div style={{ height: 56, background: C.red, color: '#fff', fontFamily: 'Archivo', fontWeight: 800, fontSize: 28, textAlign: 'center', lineHeight: '56px', letterSpacing: 2 }}>DEADLINE</div>
      <div style={{ fontFamily: 'Anton', fontSize: d ? 150 : 100, color: d > 2 ? C.ink : C.red, textAlign: 'center', lineHeight: d ? '176px' : '220px' }}>{d || 'AAJ!'}</div>
      {d > 0 && <div style={{ position: 'absolute', bottom: 12, width: '100%', textAlign: 'center', fontFamily: 'Archivo', fontWeight: 700, fontSize: 28, color: '#5b7186' }}>din baqi</div>}
    </div>
  );
  return (
    <div style={{ position: 'relative', width: 250, height: 280, flexShrink: 0 }}>
      {page(days)}
      {n > 0 && tear < 1 && page(days + 1, { transform: `translate(${tear * 160}px, ${tear * -260 + tear * tear * 300}px) rotate(${tear * 48}deg)`, opacity: 1 - tear * tear })}
    </div>
  );
};
const LastLine: React.FC<{ at: number }> = ({ at: t }) => {
  const f = useCurrentFrame(); const e = ip(f, t - 1, t + 7);
  return <div style={{ opacity: e, transform: `translateX(${(1 - e) * 50}px)`, fontFamily: 'Bodoni', fontVariationSettings: "'opsz' 11", fontWeight: 800, fontSize: 56, color: C.red, letterSpacing: -2, whiteSpace: 'nowrap', lineHeight: 1 }}>last moment tak…</div>;
};
const S6: React.FC = () => {
  const card = at('s6', 3.82), last = at('s6', 6.1), hit = at('s6', 7.04);
  return (
    <Shot id="s6" cam={(g) => ({ s: 1.04 + g * 0.0006 + punch(g, last, 0, 0.05) + punch(g, hit, 0, 0.06), y: ip(g, card, card + 14, 0, -14) })} behind={<Num n="03" until={card + 2} />}>
      <Cap y={1140} end={card - 1} lines={[[{ t: 'Third', at: at('s6', 2.95), s: 100 }], [{ t: 'Mistake', at: at('s6', 3.34), k: 'serif', c: 'red', s: 190 }]]} />
      <CaseFile n="03" at={card} hit={hit} end={118} rot={1.8} stamp={<Stamp text="TOO LATE" at={hit} color={C.red} size={118} rot={-5} style={{ right: 40, bottom: -8 }} />}>
        <div style={{ display: 'flex', gap: 40, alignItems: 'center' }}>
          <Cal last={last} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
            <Row a="Tax filing" at={at('s6', 4.08)} bad={hit + 3} />
            <Row a="Compliance" at={at('s6', 5.2)} bad={hit + 6} />
            <LastLine at={last} />
          </div>
        </div>
      </CaseFile>
    </Shot>
  );
};

// ---------- S7: small mistakes grow into one giant problem ----------
const S7: React.FC = () => {
  const f = useCurrentFrame(); const pr = at('s7', 2.32);
  const R = [{ s: 130, x: 60, y: 640, t: 1 }, { s: 190, x: 170, y: 430, t: 8 }, { s: 290, x: 700, y: 470, t: 15 }];
  const g = ip(f, pr, pr + 12), sh = shake(f - pr, 16);
  return (
    <Shot id="s7" cam={(k) => ({ s: 1.05 + k * 0.0008 + punch(k, pr, 0, 0.1), x: sh.x, y: sh.y })} behind={
      <AbsoluteFill>
        <AbsoluteFill style={{ background: `linear-gradient(180deg, rgba(237,28,36,${0.36 * g}), rgba(120,0,10,${0.15 * g}))` }} />
        {R.map((r, i) => {
          const e = ip(f, r.t, r.t + 10), o = 1 - ip(f, pr - 3, pr + 3);
          return <div key={i} style={{ position: 'absolute', left: r.x - (1 - e) * 500 + lin(f, 0, 60, 0, 46), top: r.y, opacity: Math.min(1, e * 2) * o }}><Runner size={r.s} color={C.red} run={f * 0.62 + i} glow={14} /></div>;
        })}
        {g > 0 && <div style={{ position: 'absolute', left: -60 + (1 - g) * -500 + lin(f, pr, 87, 0, 40), top: 130, opacity: g }}><Runner size={1180} color={C.red} run={lin(f, pr, 87, 0, 5)} glow={34} /></div>}
      </AbsoluteFill>}>
      <Cap y={1150} end={at('s7', 1.1)} lines={[[{ t: 'Yeh choti choti', at: 1, s: 74 }], [{ t: 'Galtiyan', at: at('s7', 0.56), k: 'serif', c: 'red', s: 170 }]]} />
      <Cap y={1150} end={84} lines={[[{ t: 'future mein business ke liye', at: at('s7', 1.36), s: 62 }], [{ t: 'Problems', at: pr, k: 'serif', c: 'red', s: 176 }], [{ t: 'create kar sakti hain', at: at('s7', 2.82), s: 68 }]]} />
    </Shot>
  );
};

// ---------- S8: solution. three files flip to handled ----------
const MiniFile: React.FC<{ i: number; t: string; bad: string; flip: number; outAt: number }> = ({ i, t, bad, flip, outAt }) => {
  const f = useCurrentFrame(); const e = ip(f, 2 + i * 3, 13 + i * 3), o = ip(f, outAt + i * 2, outAt + 9 + i * 2, 0, 1, Easing.in(Easing.cubic));
  const r = ip(f, flip, flip + 11, 0, 180, Easing.inOut(Easing.cubic)), ok = r > 90;
  return (
    <div style={{ width: 282, perspective: 1200, transform: `translateY(${(1 - e) * 700 + o * 800}px) rotate(${(i - 1) * 2.5}deg)` }}>
      <div style={{ height: 258, borderRadius: 20, transform: `rotateY(${ok ? r - 180 : r}deg)`, background: ok ? 'linear-gradient(160deg,#25b4f2,#0a7ec4)' : 'linear-gradient(170deg,#fff,#e6edf3)', boxShadow: ok ? '0 0 44px rgba(0,180,255,.55), 0 20px 50px rgba(0,5,16,.5)' : '0 20px 50px rgba(0,5,16,.55)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: ok ? 8 : 18 }}>
        <div style={{ fontFamily: 'Archivo', fontWeight: 800, fontSize: 38, letterSpacing: -1, color: ok ? '#fff' : C.ink, whiteSpace: 'nowrap' }}>{t}</div>
        {ok ? (
          <svg width="92" height="92" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="#fff" /><path d="M28 52L44 68L74 35" fill="none" stroke="#0a7ec4" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="72" strokeDashoffset={72 * (1 - ip(f, flip + 7, flip + 15))} /></svg>
        ) : <div style={{ border: `5px solid ${C.red}`, color: C.red, borderRadius: 10, fontFamily: 'Anton', fontSize: 50, padding: '2px 16px', transform: 'rotate(-8deg)', filter: 'url(#rough)' }}>{bad}</div>}
        {ok && <div style={{ fontFamily: 'Anton', fontSize: 36, color: '#fff', letterSpacing: 3, lineHeight: 1.2 }}>HANDLED</div>}
      </div>
    </div>
  );
};
const S8: React.FC = () => {
  const p = at('s8', 1.52), go = at('s8', 3.36);
  return (
    <Shot id="s8" cam={(g) => ({ s: 1.02 + g * 0.0005 + punch(g, go, 0, 0.07, 10) })}>
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(4,16,31,.94) 0%, rgba(4,16,31,.86) 11%, rgba(4,16,31,0) 21%)' }} />
      <Cap y={1072} end={go - 2} lines={[[{ t: 'Agar aap bhi apna business', at: at('s8', 0.5), s: 62 }], [{ t: 'Properly Establish', at: p, k: 'serif', s: 88 }], [{ t: 'karna chahte hain', at: at('s8', 2.46), s: 56 }]]} />
      <div style={{ position: 'absolute', left: 90, top: 1346, width: 900, display: 'flex', justifyContent: 'space-between' }}>
        <MiniFile i={0} t="Registration" bad="IGNORED" flip={p} outAt={go - 6} />
        <MiniFile i={1} t="Trademark" bad="TAKEN" flip={p + 8} outAt={go - 6} />
        <MiniFile i={2} t="Tax Filing" bad="LATE" flip={p + 16} outAt={go - 6} />
      </div>
      <Cap y={1130} end={132} lines={[[{ t: 'Toh aaj hi', at: at('s8', 3.42), s: 68 }], [{ t: 'Orakser', at: at('s8', 3.88), k: 'serif', s: 200 }], [{ t: 'ki professional team', at: at('s8', 4.3), s: 68 }], [{ t: 'se guidance lein', at: at('s8', 5.02), s: 68 }]]} />
    </Shot>
  );
};

// ---------- end card: the two runners race in and lock into the logo ----------
const Speed: React.FC<{ on: number; color: string }> = ({ on, color }) => on > -8 ? null : (
  <>{[40, 85, 130].map((y, i) => <div key={i} style={{ position: 'absolute', right: '85%', top: y, height: 7, width: Math.min(420, -on * (0.7 - i * 0.14)), borderRadius: 4, background: `linear-gradient(90deg, transparent, ${color})` }} />)}</>
);
const End: React.FC = () => {
  const f = useCurrentFrame();
  const bl = ip(f, 2, 22, -900, 0, Easing.out(Easing.cubic)), rd = ip(f, 5, 28, -1200, 0, Easing.out(Easing.cubic));
  const run = (a: number) => lin(f, a - 9, a, 1, 0) * f * 0.75;
  const lock = f >= 30, w = ip(f, 24, 40), num = ip(f, 46, 58), tag = ip(f, 37, 50);
  // runners.png is 2107 px wide for the 1494 units my paths use
  const W = 430, k = W / 1494, size = 810 * k;
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(80% 50% at 50% 42%, #fff 0%, #f3f8fc 60%, #dfeaf3 100%)' }}>
      <div style={{ position: 'absolute', left: (1080 - W) / 2, top: 430, width: W, height: 712 * k }}>
        {lock ? <Img src={pub('runners.png')} style={{ width: W, position: 'absolute', left: 0, top: 0 }} /> : <>
          <div style={{ position: 'absolute', left: -10 * k + rd, top: -9 * k }}><Speed on={rd} color={C.red} /><Runner size={size} color={C.red} run={run(28)} /></div>
          <div style={{ position: 'absolute', left: 694 * k + bl, top: -9 * k }}><Speed on={bl} color={C.cyan} /><Runner size={size} color={C.cyan} run={run(22)} /></div>
        </>}
      </div>
      <div style={{ position: 'absolute', left: 130, top: 655, width: 820, clipPath: `inset(-5% ${100 - 105 * w}% -5% -5%)`, transform: `scale(${1.04 - 0.04 * w})` }}><Img src={pub('wordmark.png')} style={{ width: 820 }} /></div>
      <div style={{ position: 'absolute', top: 1095, width: 1080, textAlign: 'center', opacity: tag, transform: `translateY(${(1 - tag) * 24}px)`, fontFamily: 'Bodoni', fontVariationSettings: "'opsz' 11", fontWeight: 700, fontSize: 50, letterSpacing: -1, color: C.ink }}>Let us handle your business headaches!</div>
      <div style={{ position: 'absolute', top: 1215, width: 1080, display: 'flex', justifyContent: 'center', opacity: Math.min(1, num * 1.5), transform: `scale(${0.86 + 0.14 * num})` }}>
        <div style={{ background: C.red, borderRadius: 70, padding: '20px 48px 20px 30px', display: 'flex', alignItems: 'center', gap: 24, boxShadow: '0 18px 44px rgba(237,28,36,.35)' }}>
          <svg width="74" height="74" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#fff" /><path transform="translate(5 5) scale(.585)" fill={C.red} d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.02-.24c1.12.37 2.33.57 3.57.57a1 1 0 011 1V20a1 1 0 01-1 1C10.61 21 3 13.39 3 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.57a1 1 0 01-.25 1.02l-2.2 2.2z" /></svg>
          <span style={{ fontFamily: 'Archivo', fontWeight: 800, fontSize: 78, letterSpacing: -1, color: '#fff', lineHeight: 1 }}>0300-0091881</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- brand transition: runner dashes through the cut ----------
const Dash: React.FC<{ color: string }> = ({ color }) => {
  const f = useCurrentFrame(); const x = interpolate(f, [0, 11], [-1500, 1500], clamp);
  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: x - 1150, top: -100, width: 1700, height: 2120, background: `linear-gradient(90deg, transparent, ${color} 45%, ${color} 92%, #fff 97%, transparent)`, transform: 'skewX(-14deg)' }} />
      <div style={{ position: 'absolute', left: x + 130, top: 470, filter: 'blur(3px)' }}><Runner size={1000} color="#fff" run={f * 0.9} /></div>
    </AbsoluteFill>
  );
};

// ---------- corner brand bug; the red runner closes in with every mistake, blue pulls away at the solution ----------
const Bug: React.FC = () => {
  const f = useCurrentFrame(); const e = ip(f, 58, 72);
  if (f < 58 || f >= seg('end').from) return null;
  const k = [[58, 118], [seg('s4').from, 118], [seg('s4').from + 10, 96], [seg('s5a').from, 96], [seg('s5a').from + 10, 74], [seg('s6').from, 74], [seg('s6').from + 10, 52], [seg('s8').from + 30, 52], [seg('s8').from + 48, 150]];
  const gap = interpolate(f, k.map((a) => a[0]), k.map((a) => a[1]), { ...clamp, easing: out });
  return (
    <AbsoluteFill style={{ opacity: e }}>
      <Img src={pub('wordmark.png')} style={{ position: 'absolute', left: 56, top: 96, width: 250, transform: `translateY(${(1 - e) * -30}px)` }} />
      <div style={{ position: 'absolute', left: 924, top: 112 }}><Runner size={94} color={C.cyan} run={f * 0.5} /></div>
      <div style={{ position: 'absolute', left: 924 - gap, top: 112 }}><Runner size={94} color={C.red} run={f * 0.5 + 1.5} /></div>
      <div style={{ position: 'absolute', left: 770, top: 202, width: 254, height: 4, borderRadius: 2, background: 'linear-gradient(90deg, transparent, rgba(255,255,255,.55))' }} />
    </AbsoluteFill>
  );
};
const Flash: React.FC<{ at: number }> = ({ at: t }) => { const f = useCurrentFrame(); return f < t || f > t + 4 ? null : <AbsoluteFill style={{ background: '#fff', opacity: 0.55 * (1 - lin(f, t, t + 4)) }} />; };

const MAP: Record<string, React.FC> = { s1: S1, s2: S2, s3: S3, s4: S4, s5a: S5a, g2: G2, s5b: S5b, s6: S6, s7: S7, s8: S8, end: End };
export const Mistakes: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: C.navy }}>
      <Defs />
      {SEGS.map((s) => { const X = MAP[s.id]; return <Sequence key={s.id} from={s.from} durationInFrames={s.n}><X /></Sequence>; })}
      <Bug />
      {[['s4', C.red], ['s5a', C.red], ['s6', C.red], ['s8', C.blue], ['end', C.blue]].map(([id, c]) => <Sequence key={id} from={seg(id).from - 6} durationInFrames={12}><Dash color={c} /></Sequence>)}
      {['s2', 's3'].map((id) => <Flash key={id} at={seg(id).from} />)}
    </AbsoluteFill>
  );
};
