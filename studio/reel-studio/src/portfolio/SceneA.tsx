// 0-510: hook, burst, menu, ads on the phone
import React from 'react';
import { AbsoluteFill as AF, random } from 'remotion';
import { Box, C, clamp, Cursor, E, Empty, ip, ITEMS, Me, Mono, Phone, PH, PW, Seq, shake, sp, Stage, Thumb } from './kit';

// ---------- 0-120 hook: the post refuses to be scrolled ----------
export const Hook: React.FC<{ f: number }> = ({ f }) => {
  const away = ip(f, 46, 57, 0, 1, E.io), drift = ip(f, 57, 62, 0, 0.035, E.lin), back = f < 62 ? 0 : sp(f, 62, 11, 260, 0.6);
  const y = Math.min(0, -1920 * (away * 0.66 + drift) * (1 - back));
  const dark = ip(f, 88, 119, 0, 1, (x) => x * x), zoom = 1 + 0.0007 * f + ip(f, 88, 120, 0, 0.1, E.in), t2 = f >= 66;
  const big: React.CSSProperties = { position: 'absolute', width: 1080, textAlign: 'center', fontFamily: 'Poppins', fontWeight: 900, lineHeight: 1, whiteSpace: 'nowrap' };
  return (
    <AF style={{ background: '#000', transform: shake(f, 66, 16, 10) }}>
      <AF style={{ transform: `translateY(${y}px)` }}>
        <AF style={{ overflow: 'hidden' }}>
          <AF style={{ transform: `scale(${zoom})`, transformOrigin: '540px 1000px' }}>
            <AF style={{ filter: `brightness(${0.97 - dark * 0.91}) contrast(1.06) saturate(1.05)` }}><Me f={f} /></AF>
            {dark > 0 && <AF style={{ opacity: dark, background: `radial-gradient(circle at 540px 900px, ${C.red} 0%, ${C.deep} 26%, #120303 58%, #050505 80%)` }} />}
            {!t2 && <div style={{ ...big, top: 452, fontSize: 262, letterSpacing: -16, color: C.red, transform: `translateY(${(1 - sp(f + 5, 0, 14, 150)) * 190}px)` }}>AI GUY?</div>}
            {t2 && <div style={{ ...big, top: 462, fontSize: 246, letterSpacing: -14, color: dark > 0.3 ? '#fff' : C.red, transform: `scale(${1.08 - 0.08 * sp(f, 66, 12, 300, 0.5)})` }}>SCROLL.</div>}
            <AF style={{ filter: `contrast(1.07) saturate(1.06) brightness(${1.03 - dark * 0.22})` }}><Me f={f} fg /></AF>
          </AF>
          {!t2 && <div style={{ position: 'absolute', top: 330, width: 1080, display: 'flex', justifyContent: 'center', gap: 17, fontFamily: 'Poppins', fontWeight: 600, fontSize: 68, letterSpacing: -3, color: C.black }}>
            {'what happens if you hire an'.split(' ').map((w, i) => { const s = sp(f + 8, i * 1.6, 15, 220, 0.5); return <span key={i} style={{ transform: `translateY(${(1 - s) * 40}px)`, opacity: clamp(s * 1.6, 0, 1) }}>{w}</span>; })}
          </div>}
          {t2 && <div style={{ position: 'absolute', top: 318, width: 1080, textAlign: 'center', opacity: ip(f, 66, 69, 0, 1), fontFamily: 'Poppins', fontWeight: 600, fontSize: 96, letterSpacing: -4, color: dark > 0.3 ? '#fff' : C.black }}>wait. don’t</div>}
        </AF>
        <AF style={{ top: 1920, overflow: 'hidden' }}><Seq n="ultra" i={f - 44} style={{ width: 1080, height: 1920, objectFit: 'cover' }} /></AF>
      </AF>
    </AF>
  );
};

// ---------- 120-210 burst ----------
export const CARDS = ITEMS.map((it, i) => {
  const a = i * 2.39996 + 0.6, r = (430 + 420 * random('r' + i)) * (1 + i * 0.045), w = it.ar > 1 ? 560 : it.ar === 1 ? 400 : 330;
  return { it, w, h: w / it.ar, x: Math.cos(a) * r * 0.92, y: Math.sin(a) * r * 1.35, z: 120 - i * 112, ry: (random('y' + i) - 0.5) * 44, rx: (random('x' + i) - 0.5) * 26, rz: (random('z' + i) - 0.5) * 16 };
});
export const Burst: React.FC<{ f: number }> = ({ f }) => {
  const t = f - 120, cam = t * 10 + ip(f, 176, 211, 0, 4100, E.in), roll = t * 0.06 + ip(f, 180, 211, 0, 16, E.in);
  const meS = ip(f, 124, 146, 1.1, 3.4, E.in), meO = ip(f, 136, 146, 1, 0, E.lin), L = (i: number) => sp(f, 138 + i * 15, 12, 260, 0.5);
  return (
    <AF style={{ background: 'radial-gradient(circle at 540px 900px,#5d0805 0%,#1d0403 38%,#060606 75%)', transform: shake(f, 120, 34, 18) }}>
      <Stage p={1250} y={930}>
        <div style={{ position: 'absolute', transformStyle: 'preserve-3d', transform: `rotateZ(${roll}deg) translateZ(${cam}px)` }}>
          {CARDS.map((c, i) => {
            const s = sp(f, 119 + i * 0.42, 17, 95, 0.8), z = -3000 + (c.z + 3000) * s, dist = z + cam;
            if (dist > 1150) return null;
            const bl = clamp((Math.abs(dist + 900) - 1150) / 210, 0, 9);
            return (
              <div key={i} style={{ position: 'absolute', left: -c.w / 2, top: -c.h / 2, width: c.w, height: c.h, transform: `translate3d(${c.x * s}px, ${c.y * s}px, ${z}px) rotateX(${c.rx + (1 - s) * 90}deg) rotateY(${c.ry + Math.sin((f + i * 9) / 24) * 7}deg) rotateZ(${c.rz + (1 - s) * 160}deg)`, borderRadius: 22, overflow: 'hidden', opacity: clamp(s * 4, 0, 1) * ip(dist, 800, 1150, 1, 0, E.lin) }}>
                <Thumb it={c.it} f={f - 110 + i * 5} style={{ filter: `${bl > 0.6 ? `blur(${bl.toFixed(1)}px) ` : ''}brightness(${clamp(1.08 + dist / 5200, 0.42, 1.08)})` }} />
              </div>
            );
          })}
          <div style={{ position: 'absolute', transform: `translate3d(0px,-60px,-3900px) rotateY(${Math.sin(f / 18) * 10}deg)`, opacity: ip(f, 130, 142, 0, 1) }}><Empty w={900} h={1560} glow={1.6} /></div>
        </div>
      </Stage>
      {meO > 0 && <AF style={{ opacity: meO, transform: `scale(${meS})`, transformOrigin: '540px 900px', filter: `blur(${ip(f, 128, 146, 0, 16, E.in)}px) brightness(.86) contrast(1.1)` }}><Me f={f} fg /></AF>}
      {f >= 138 && <AF style={{ opacity: ip(f, 190, 198, 1, 0), transform: `scale(${1 + ip(f, 184, 200, 0, 0.8, E.in)})` }}>
        <div style={{ position: 'absolute', left: 80, top: 1320, transform: `rotate(-4deg) scale(${L(0)})`, transformOrigin: '0 50%' }}><Box size={128}>ALL THIS.</Box></div>
        <div style={{ position: 'absolute', right: 80, top: 1490, transform: `rotate(-4deg) scale(${L(1)})`, transformOrigin: '100% 50%' }}><Box size={128} inv>ONE GUY.</Box></div>
      </AF>}
      {f >= 203 && <AF style={{ background: C.paper, opacity: ip(f, 203, 210, 0, 1, E.lin) }} />}
    </AF>
  );
};

// ---------- 210-300 menu ----------
const ROWS = [['Ads', 'ultra'], ['Kids’ shows', 'kids'], ['Films', 'cherat'], ['Websites', 'websalman'], ['Automation', '']] as const;
const HOV = [[221, 0], [236, 1], [251, 2], [266, 3], [281, 4], [292, 0]];
const rowY = (i: number) => -300 + i * 172;
export const Menu: React.FC<{ f: number }> = ({ f }) => {
  let y = -520, x = 420, cur = -1;
  HOV.forEach(([at, r], k) => { const s = ip(f, at - 8, at, 0, 1, E.io); y += (rowY(r) - y) * s; x += ((k === 5 ? 60 : 300 - 20 * r) - x) * s; if (f >= at - 2) cur = r; });
  const inn = sp(f, 209, 16, 120), press = ip(f, 296, 299, 0, 1) - ip(f, 299, 303, 0, 1);
  return (
    <AF style={{ background: 'radial-gradient(circle at 50% 40%,#3a0604,#0b0303 55%,#050505)' }}>
      <Stage p={1500} y={940}>
        {CARDS.slice(0, 13).map((c, i) => (
          <div key={i} style={{ position: 'absolute', left: -c.w / 2, top: -c.h / 2, width: c.w, height: c.h, borderRadius: 24, overflow: 'hidden', transform: `translate3d(${c.x * 1.15}px, ${c.y * 1.1 + Math.sin((f + i * 20) / 30) * 24}px, ${-500 - i * 60 + (f - 210) * 2}px) rotateY(${c.ry}deg) rotateZ(${c.rz}deg)` }}><Thumb it={c.it} f={f + i * 7} style={{ filter: 'blur(9px) brightness(.5)' }} /></div>
        ))}
        <div style={{ position: 'absolute', transformStyle: 'preserve-3d', transform: `translateY(${(1 - inn) * 900}px) rotateX(${(1 - inn) * -50 + 4 - y * 0.006}deg) rotateY(${-9 + ip(f, 210, 300, 0, 14, E.lin)}deg) scale(${1 + ip(f, 210, 300, 0, 0.07, E.lin) - press * 0.03})` }}>
          <div style={{ position: 'absolute', left: -450, top: -600, width: 900, height: 1200, borderRadius: 64, background: 'linear-gradient(155deg,rgba(62,58,58,.93),rgba(14,12,12,.95) 60%)', border: '2px solid rgba(255,255,255,.22)', boxShadow: '0 90px 160px rgba(0,0,0,.7), inset 0 2px 0 rgba(255,255,255,.25)' }} />
          <div style={{ position: 'absolute', left: -390, top: -535, transform: 'translateZ(30px)', fontFamily: 'Poppins', fontWeight: 600, fontSize: 64, letterSpacing: -2.4, color: 'rgba(255,255,255,.92)', whiteSpace: 'nowrap' }}>what do you need?</div>
          {cur >= 0 && <div style={{ position: 'absolute', left: -415, top: clamp(y, -300, 400) - 78, width: 830, height: 156, borderRadius: 36, background: C.red, transform: 'translateZ(20px)', boxShadow: '0 30px 70px rgba(227,20,12,.5)' }} />}
          {ROWS.map(([l, n], i) => {
            const on = cur === i, s = sp(f, 212 + i * 2, 14, 200);
            return (
              <div key={l} style={{ position: 'absolute', left: -370, top: rowY(i) - 78, width: 760, height: 156, transform: `translateZ(${on ? 60 : 24}px) translateX(${(1 - s) * 200}px)`, opacity: clamp(s * 1.5, 0, 1), display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 88, letterSpacing: -4, color: on ? '#fff' : 'rgba(255,255,255,.55)', whiteSpace: 'nowrap' }}>{l}</span>
                {on && n && <div style={{ width: 190, height: 112, marginRight: 30, borderRadius: 18, overflow: 'hidden', border: '4px solid #fff' }}><Thumb it={{ n, ar: n === 'websalman' ? 1.6 : 1.77 }} f={f - 210} style={{ objectPosition: '50% 25%' }} /></div>}
              </div>
            );
          })}
          <div style={{ position: 'absolute', left: x, top: y + 10, transform: `translateZ(${150 - press * 70}px) rotate(-6deg) scale(${1 - press * 0.16})`, transformOrigin: '0 0' }}><Cursor size={150} /></div>
        </div>
      </Stage>
    </AF>
  );
};

// ---------- 300-510 ads on a phone ----------
type Ad = { n: string; a: number; t: string; s: string; bg: string; fg: string; pop?: string; popLen?: number };
const ADS: Ad[] = [
  { n: 'ultra', a: 300, t: 'ULTRA', s: 'AI character ad', bg: C.red, fg: '#fff', pop: 'ultra_fg', popLen: 66 },
  { n: 'ggpod', a: 360, t: 'GG POD', s: 'AI founder ad', bg: '#12343B', fg: '#8FE3DC' },
  { n: 'sansdirty', a: 390, t: 'SANS', s: 'product recreated with AI', bg: '#F1E4D0', fg: '#B4552D' },
  { n: 'swifter', a: 420, t: 'SWIFTER', s: 'AI fashion film', bg: '#3A3F47', fg: '#fff', pop: 'swifter_fg', popLen: 45 },
  { n: 'bunn', a: 450, t: 'BUNN', s: 'AI product film', bg: '#B5560F', fg: '#FFE3BE' },
  { n: 'albumin', a: 465, t: 'SUPER ALBUMIN', s: 'talking product ad', bg: '#1C3FC4', fg: '#CFE0FF' },
];
const MANY = ['eviseren', 'marcus', 'toolboy', 'ocean', 'orakser3', 'trd', 'paycheck'];
export const Ads: React.FC<{ f: number }> = ({ f }) => {
  const k = ADS.reduce((a, d, i) => (f >= d.a ? i : a), 0), ad = ADS[k];
  const many = f >= 478, inn = sp(f, 300, 15, 85, 0.9), sw = (at: number) => ip(f, at - 5, at + 5, 0, 1, E.io);
  const pos = ADS.slice(1).reduce((s, d) => s + sw(d.a), 0), bgP = k === 0 ? 1 : ip(f, ad.a, ad.a + 7, 0, 1);
  const beat = 1 + 0.022 * Math.exp((-((f - 300) % 15) / 15) * 6), pull = ip(f, 476, 496, 0, 1, E.io);
  const popK = (d: Ad) => (d.n === 'ultra' ? 1 + 0.5 * sp(f, 318, 13, 110) * (1 - sw(360)) : d.n === 'swifter' ? 1 + 0.42 * sp(f, 424, 12, 160) * (1 - sw(450)) : 1);
  const vidH = PH - 25, vidW = (vidH * 9) / 16, dyOf = (d: Ad) => (d.n === 'swifter' ? 430 : 270);
  return (
    <AF style={{ background: k ? ADS[k - 1].bg : C.red, overflow: 'hidden' }}>
      <AF style={{ background: ad.bg, clipPath: `circle(${bgP * 125}% at 50% 50%)` }} />
      {Array.from({ length: 6 }, (_, r) => (
        <div key={r} style={{ position: 'absolute', top: -40 + r * 340, left: 0, whiteSpace: 'nowrap', fontFamily: 'Poppins', fontWeight: 900, fontSize: 330, letterSpacing: -20, lineHeight: 1, color: ad.fg, opacity: many ? 0.08 : 0.15, transform: `translateX(${(r % 2 ? -1 : 1) * (f - ad.a) * 7 - 700 - r * 60}px)` }}>{`${ad.t} `.repeat(6)}</div>
      ))}
      <Stage p={1900} y={905}>
        <div style={{ position: 'absolute', transformStyle: 'preserve-3d', transform: `translateZ(${-1500 * pull + (f - 300) * 0.5}px) rotateY(${pull * -16 + ip(f, 494, 510, 0, 30, E.in)}deg) scale(${beat})` }}>
          {many && MANY.map((n, i) => {
            const s = sp(f, 480 + i * 3 - 2, 13, 190, 0.6), [cx, cy] = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, 1], [1, -1]][i];
            return <div key={n} style={{ position: 'absolute', transformStyle: 'preserve-3d', transform: `translate3d(${cx * 660 * s}px, ${(cy * 1300 + cx * 170) * s}px, ${-260 * (1 - s)}px) rotateY(${-cx * 8 + (1 - s) * 180}deg) scale(${0.97 * clamp(s, 0.01, 2)})` }}>
              <Phone layers={5}><Seq n={n} i={f - 470} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></Phone></div>;
          })}
          <div style={{ position: 'absolute', transformStyle: 'preserve-3d', transform: `translateY(${(1 - inn) * 1500}px) rotateY(${(1 - inn) * -420 + Math.sin((f - 300) / 26) * 9}deg) rotateX(${Math.cos((f - 300) / 21) * 4}deg) rotateZ(${(1 - inn) * 24 - 2.5 + Math.sin((f - 300) / 33) * 2.5}deg)` }}>
            <Phone over={<>{ADS.map((d, i) => {
              const z = popK(d); if (!d.pop || Math.abs(i - pos) > 0.02 || z < 1.01) return null;
              return <Seq key={d.n} n={d.pop} ext="webp" len={d.popLen} i={f - d.a + (i ? 4 : 0)} style={{ position: 'absolute', left: (PW - vidW * z) / 2, top: (PH - vidH * z) / 2 + dyOf(d) * (z - 1), width: vidW * z, height: vidH * z }} />;
            })}</>}>
              {ADS.map((d, i) => { const rel = i - pos; if (Math.abs(rel) >= 1) return null; const z = popK(d);
                return <div key={d.n} style={{ position: 'absolute', inset: 0, transform: `translateY(${rel * 100}%)`, overflow: 'hidden' }}><Seq n={d.n} i={f - d.a + (i ? 4 : 0)} style={{ position: 'absolute', left: (PW - 24.8 - vidW * z) / 2, top: (PH - 24.8 - vidH * z) / 2 + dyOf(d) * (z - 1), width: vidW * z, height: vidH * z, maxWidth: 'none' }} /></div>; })}
            </Phone>
          </div>
        </div>
      </Stage>
      {!many && f > 308 && <div style={{ position: 'absolute', left: 0, width: 1080, top: 1465, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `rotate(-3deg) scale(${sp(f, k ? ad.a + 1 : 309, 12, 280, 0.5)})` }}>
        <Box size={ad.t.length > 9 ? 100 : 132} style={{ boxShadow: '0 24px 60px rgba(0,0,0,.35)' }}>{ad.t}</Box>
        <Mono size={36} style={{ background: C.black, color: '#fff', padding: '12px 22px', marginTop: -6 }}>{ad.s}</Mono>
      </div>}
      {many && <div style={{ position: 'absolute', width: 1080, top: 1215, textAlign: 'center', transform: `rotate(-3deg) scale(${sp(f, 484, 12, 280, 0.5)})` }}><Box size={190} style={{ boxShadow: '0 30px 80px rgba(0,0,0,.45)' }}>AI ADS</Box></div>}
      {f < 309 && <AF style={{ background: '#fff', opacity: ip(f, 300, 306, 0.75, 0) }} />}
    </AF>
  );
};
