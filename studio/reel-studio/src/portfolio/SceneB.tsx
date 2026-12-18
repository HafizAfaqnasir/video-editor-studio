// 510-1290: kids, films, websites, automation, the empty card
import React from 'react';
import { AbsoluteFill as AF, Img } from 'remotion';
import { Box, C, clamp, E, Empty, ip, ITEMS, Mono, pf, Seq, shake, sp, Stage, Thumb } from './kit';

// ---------- 510-600 kids ----------
const KC = ['#FF5A5F', '#FFB400', '#2EC4B6', '#3D7BFF', '#A44CE0', '#FF7A2F', '#3BB54A'];
const KIDS = [{ n: 'kids', a: 510 }, { n: 'shapes', a: 540 }, { n: 'fraction', a: 570 }];
export const Kids: React.FC<{ f: number }> = ({ f }) => {
  const k = f >= 570 ? 2 : f >= 540 ? 1 : 0, c = KIDS[k], s = sp(f, c.a, 9, 190, 0.7), W = 980, H = 551, iw = W - 40, ih = H - 40;
  const hop = (i: number) => -Math.sin(Math.PI * ((((f - 510 + i * 5) % 15) + 15) % 15) / 15) * 46;
  const z = k ? 1 : 1 + 0.3 * sp(f, 516, 10, 150), shut = ip(f, 585, 599, 0, 50.5, E.in);
  return (
    <AF style={{ background: 'linear-gradient(#BFE6FF,#FFF4D8 62%,#CDEFC3 62.2%,#A9E19C)', overflow: 'hidden' }}>
      {[0, 1, 2, 3, 4].map((i) => { const r = 760 - i * 78; return <div key={i} style={{ position: 'absolute', left: 540 - r, top: 1190 - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `78px solid ${['#FF8F8F', '#FFC56B', '#FFF08A', '#9BE3B0', '#A9C4FF'][i]}`, boxSizing: 'border-box', transform: `scale(${sp(f, 506 + i * 2, 12, 120)})`, clipPath: 'inset(0 0 50% 0)' }} />; })}
      <div style={{ position: 'absolute', top: 290, width: 1080, display: 'flex', justifyContent: 'center' }}>
        {'KIDS’ SHOWS'.split('').map((ch, i) => <span key={i} style={{ fontFamily: 'Poppins', fontWeight: 900, fontSize: 146, letterSpacing: -5, lineHeight: 1, minWidth: ch === ' ' ? 34 : 0, color: KC[i % 7], WebkitTextStroke: '18px #fff', paintOrder: 'stroke fill', transform: `translateY(${hop(i) * 0.55 + (1 - sp(f, 508 + i * 0.8, 11, 220, 0.5)) * -500}px) rotate(${(i % 2 ? 1 : -1) * 4}deg)` } as React.CSSProperties}>{ch}</span>)}
      </div>
      <Stage p={1500} y={860}>
        <div style={{ position: 'absolute', transformStyle: 'preserve-3d', transform: `scale(${0.35 + 0.65 * s}) rotateY(${(1 - s) * 70 + Math.sin(f / 13) * 6}deg) rotateZ(${k % 2 ? 2.4 : -2.4}deg)` }}>
          {[0, 1, 2, 3].map((i) => <div key={i} style={{ position: 'absolute', left: -W / 2, top: -H / 2, width: W, height: H, borderRadius: 58, background: i === 3 ? '#fff' : KC[(k * 2 + 3) % 7], transform: `translateZ(${-60 + i * 20}px)` }} />)}
          <div style={{ position: 'absolute', left: -iw / 2, top: -ih / 2, width: iw, height: ih, borderRadius: 42, overflow: 'hidden', transform: 'translateZ(2px)' }}>
            <Seq n={c.n} i={f - c.a} style={{ position: 'absolute', width: iw * z, height: ih * z, left: (iw * (1 - z)) / 2, top: ih * (1 - z) * 0.62, maxWidth: 'none' }} /></div>
          {k === 0 && <Seq n="kids_fg" ext="webp" len={45} i={f - 510} style={{ position: 'absolute', transform: 'translateZ(6px)', width: iw * z, height: ih * z, left: (-iw * z) / 2, top: -ih / 2 + ih * (1 - z) * 0.62, maxWidth: 'none' }} />}
        </div>
      </Stage>
      <div style={{ position: 'absolute', left: 76, top: 1195, width: 270, height: 480, borderRadius: 34, overflow: 'hidden', border: '14px solid #fff', boxShadow: '0 34px 60px rgba(40,60,90,.3)', transform: `rotate(-7deg) scale(${sp(f, 525, 10, 200, 0.6)}) translateY(${hop(0) * 0.3}px)` }}><Img src={pf('c_dlhabc.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /></div>
      {['A', 'B', 'C'].map((ch, i) => <div key={ch} style={{ position: 'absolute', left: 420 + i * 200, top: 1330, width: 180, height: 180, borderRadius: 36, background: KC[[0, 3, 1][i]], boxShadow: '0 18px 0 rgba(0,0,0,.18), inset 0 8px 0 rgba(255,255,255,.35)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Poppins', fontWeight: 900, fontSize: 130, color: '#fff', transform: `translateY(${hop(i + 2) * 2.1 + (1 - sp(f, 522 + i * 3, 11, 200)) * 800}px) rotate(${Math.sin((f + i * 8) / 7) * 9}deg)` }}>{ch}</div>)}
      <Mono size={36} style={{ position: 'absolute', left: 420, top: 1590, color: '#24324a', background: '#fff', padding: '12px 22px', borderRadius: 14, opacity: ip(f, 530, 536, 0, 1) }}>Dynamic Learning Hub</Mono>
      {shut > 0 && <><div style={{ position: 'absolute', left: 0, top: 0, width: 1080, height: `${shut}%`, background: '#000' }} /><div style={{ position: 'absolute', left: 0, bottom: 0, width: 1080, height: `${shut}%`, background: '#000' }} /></>}
    </AF>
  );
};

// ---------- 600-810 films: one screen that changes shape ----------
const FILMS: { n: string; a: number; w: number; h: number; t: string; s: string; pop?: number }[] = [
  { n: 'cherat', a: 600, w: 1040, h: 585, t: 'CHERAT', s: 'brand film' }, { n: 'walkin', a: 645, w: 640, h: 1080, t: 'STATELY', s: 'menswear film', pop: 1 },
  { n: 'hiswill', a: 675, w: 700, h: 1080, t: 'HIS WILL', s: 'short film · one face, two roles' }, { n: 'evee', a: 705, w: 620, h: 1100, t: 'EVEE SQUBE', s: 'spec film' },
  { n: 'erased', a: 735, w: 620, h: 1100, t: 'ERASED', s: 'Optimum Vision' }, { n: 'nhis', a: 750, w: 620, h: 1100, t: 'NHIS', s: 'film + logo sting · pitch' },
  { n: 'swapp', a: 765, w: 620, h: 1100, t: 'SWAPP', s: 'test reel' }, { n: 'ehsaan', a: 780, w: 620, h: 1100, t: 'EHSAAN KI ZANJEER', s: 'Urdu short film' }, { n: 'dental', a: 795, w: 620, h: 1100, t: 'THE DENTAL CLINIC', s: 'concept' },
];
export const Films: React.FC<{ f: number }> = ({ f }) => {
  const k = FILMS.reduce((a, d, i) => (f >= d.a ? i : a), 0), c = FILMS[k], p = FILMS[Math.max(0, k - 1)];
  const s = k ? sp(f, c.a - 1, 15, 260, 0.6) : sp(f, 600, 18, 90), w = k ? p.w + (c.w - p.w) * s : 1040, h = k ? p.h + (c.h - p.h) * s : 10 + 575 * s;
  const cover = k >= 4, t = f - c.a;
  const pic = (st: React.CSSProperties) => cover ? <Img src={pf(`c_${c.n}.jpg`)} style={{ display: 'block', objectFit: 'cover', ...st }} /> : <Seq n={c.n} len={c.n === 'cherat' ? 150 : 90} i={c.n === 'cherat' ? t * 2.4 : t} style={{ objectFit: 'cover', ...st }} />;
  const pz = c.pop ? 1 + 0.34 * sp(f, 650, 13, 120) : 1, vh = 1140 * pz, vw = (vh * 9) / 16;
  return (
    <AF style={{ background: '#030303', overflow: 'hidden', transform: shake(f, 600, 26, 16) }}>
      <AF style={{ opacity: 0.75, transform: 'scale(1.5)' }}>{pic({ width: 1080, height: 1920, filter: 'blur(90px) saturate(1.5) brightness(.55)' })}</AF>
      <AF style={{ background: 'radial-gradient(circle at 50% 43%,transparent 30%,rgba(0,0,0,.85) 80%)' }} />
      <Stage p={1500} y={830}>
        <div style={{ position: 'absolute', transformStyle: 'preserve-3d', transform: `translateZ(${t * 1.6}px) rotateY(${(k % 2 ? -1 : 1) * (7 - t * 0.14)}deg) rotateX(2deg)` }}>
          <div style={{ position: 'absolute', left: -w / 2, top: -h / 2, width: w, height: h, overflow: 'hidden', background: '#000', boxShadow: '0 0 150px rgba(255,255,255,.22)' }}>
            {c.pop ? <Seq n="walkin" i={t} style={{ position: 'absolute', width: vw, height: vh, left: (w - vw) / 2, top: (h - vh) / 2 + 60, maxWidth: 'none' }} />
              : pic({ position: 'absolute', left: '50%', top: '50%', width: c.w, height: c.h, maxWidth: 'none', transform: `translate(-50%,-50%) scale(${1.03 + t * (cover ? 0.006 : 0.0014)})` })}
            {t < 3 && k > 0 && <AF style={{ background: '#fff', opacity: 0.5 - t * 0.17 }} />}
          </div>
          {c.pop && <Seq n="walkin_fg" ext="webp" len={66} i={t} style={{ position: 'absolute', width: vw, height: vh, left: -vw / 2, top: -vh / 2 + 60, transform: 'translateZ(4px)', maxWidth: 'none' }} />}
        </div>
      </Stage>
      <svg width={1080} height={460} style={{ position: 'absolute', left: 0, top: 1490 }}>
        {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-40 + i * 132 - (f - 600) * 0.12} y={150} width={120} height={400} rx={44} fill="#0b0b0c" stroke="rgba(255,255,255,.16)" strokeWidth={2} />)}
        {Array.from({ length: 8 }, (_, i) => <rect key={i} x={-90 + i * 172 + (f - 600) * 0.1} y={250} width={158} height={400} rx={54} fill="#020202" stroke="rgba(255,255,255,.1)" strokeWidth={2} />)}
      </svg>
      <div style={{ position: 'absolute', left: 0, top: 1448, width: 1080, textAlign: 'center', transform: `translateY(${ip(f, c.a, c.a + 5, 26, 0)}px)` }}>
        <div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: c.t.length > 12 ? 78 : 104, letterSpacing: -4, lineHeight: 1, color: '#fff', textShadow: '0 6px 40px #000' }}>{c.t}</div>
        <Mono size={36} style={{ color: 'rgba(255,255,255,.8)', marginTop: 14 }}>{c.s}</Mono>
      </div>
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 150, textAlign: 'center', opacity: ip(f, 606, 612, 0, 1) }}><Box size={76}>FILMS</Box></div>
    </AF>
  );
};

// ---------- 810-960 websites ----------
const Browser: React.FC<{ n: string; i: number; url: string; dim?: number }> = ({ n, i, url, dim = 1 }) => { const w = 1010; return (
  <div style={{ position: 'absolute', left: -w / 2, top: -(w * 0.625 + 62) / 2, width: w, borderRadius: 26, overflow: 'hidden', background: '#fff', boxShadow: '0 70px 140px rgba(0,0,0,.5)', filter: dim < 1 ? `brightness(${dim})` : undefined }}>
    <div style={{ height: 62, background: '#ECE9E5', display: 'flex', alignItems: 'center', paddingLeft: 24, gap: 12 }}>
      {['#FF5F57', '#FEBC2E', '#28C840'].map((c) => <div key={c} style={{ width: 20, height: 20, borderRadius: 10, background: c }} />)}
      <Mono size={25} style={{ marginLeft: 24, background: '#fff', color: '#333', padding: '6px 20px', borderRadius: 12 }}>{url}</Mono>
    </div>
    <Seq n={n} len={420} i={i} style={{ width: w, height: w * 0.625 }} />
  </div>
); };
const SITES = [{ n: 'webafaq', url: 'hafiz-afaq-portfolio.vercel.app', bg: C.red, fg: '#fff', t: 'MY PORTFOLIO', s: 'designed + built with AI' }, { n: 'websalman', url: 'salmankhan-services.vercel.app', bg: '#E9E3D5', fg: '#0E7A55', t: 'SALMAN KHAN', s: 'client website · design + build' }];
export const Web: React.FC<{ f: number }> = ({ f }) => {
  const k = f >= 885 ? 1 : 0, t = f - (k ? 885 : 810), c = SITES[k], inn = sp(f, k ? 882 : 808, 15, 110), idx = k ? 10 + t * 1.7 : 30 + t * 1.5, out = ip(f, 873, 885, 0, 1, E.in);
  return (
    <AF style={{ background: c.bg, overflow: 'hidden' }}>
      {[0, 1, 2, 3, 4, 5].map((r) => <div key={r} style={{ position: 'absolute', top: -30 + r * 335, whiteSpace: 'nowrap', fontFamily: 'Poppins', fontWeight: 900, fontSize: 320, letterSpacing: -19, lineHeight: 1, color: c.fg, opacity: 0.13, transform: `translateX(${(r % 2 ? -1 : 1) * t * 6 - 500}px)` }}>{'WEBSITES '.repeat(4)}</div>)}
      <Stage p={1700} y={900}>
        <div style={{ position: 'absolute', transformStyle: 'preserve-3d', transform: `translateY(${(1 - inn) * 1500 - (k ? 0 : out * 2100)}px) translateZ(${t * 1.5}px) rotateX(${14 - t * 0.12 + (1 - inn) * 40}deg) rotateY(${(k ? -1 : 1) * (13 - t * 0.16)}deg) rotateZ(${(k ? 1 : -1) * 5}deg)` }}>
          <div style={{ position: 'absolute', transform: 'translate3d(60px,-700px,-230px)' }}><Browser n={c.n} url={c.url} i={idx + (k ? 150 : 180)} dim={0.72} /></div>
          <div style={{ position: 'absolute', transform: 'translate3d(-60px,700px,-230px)' }}><Browser n={c.n} url={c.url} i={idx + (k ? 70 : 225)} dim={0.72} /></div>
          <div style={{ position: 'absolute', transform: 'translateZ(60px)' }}><Browser n={c.n} url={c.url} i={idx} /></div>
        </div>
      </Stage>
      <div style={{ position: 'absolute', width: 1080, top: 1430, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `rotate(-3deg) scale(${sp(f, k ? 890 : 818, 12, 260, 0.5)})` }}>
        <Box size={112} inv={!!k} style={{ boxShadow: '0 24px 60px rgba(0,0,0,.35)' }}>{c.t}</Box><Mono size={36} style={{ background: C.black, color: '#fff', padding: '12px 22px', marginTop: -6 }}>{c.s}</Mono>
      </div>
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 230, textAlign: 'center', transform: `rotate(-3deg) scale(${sp(f, 814, 12, 260, 0.5)})` }}><Box size={118} inv={!!k}>WEBSITES</Box></div>
    </AF>
  );
};

// ---------- 960-1080 automation ----------
const NODES = [['Brief', 'Claude reads it'], ['Script', 'hook + storyboard'], ['Shots', 'Flow · Kling · HeyGen'], ['Edit', 'Remotion · FFmpeg'], ['Captions', 'WhisperX'], ['QC', 'every frame checked']];
const NX = (i: number) => (i % 2 ? 150 : -150), NY = (i: number) => i * 400;
export const Auto: React.FC<{ f: number }> = ({ f }) => {
  let cy = 0; for (let i = 1; i < 6; i++) cy += 400 * ip(f, 960 + i * 15 - 7, 960 + i * 15 + 5, 0, 1, E.io);
  const pull = ip(f, 1046, 1060, 0, 1, E.io), cyy = cy + (1000 - cy) * pull, sc = 1 - 0.5 * pull, prog = clamp((f - 960) / 15, 0, 5);
  return (
    <AF style={{ background: '#0B0B0C', overflow: 'hidden' }}>
      <AF style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.17) 2.4px,transparent 3px)', backgroundSize: `${64 * sc}px ${64 * sc}px`, backgroundPosition: `540px ${930 - cyy * sc}px` }} />
      <AF style={{ background: `radial-gradient(circle at 50% 50%,rgba(227,20,12,${0.28 + 0.18 * Math.exp(-((f - 960) % 15) / 4)}),transparent 60%)` }} />
      <div style={{ position: 'absolute', left: 540, top: 930, transformOrigin: '0 0', transform: `scale(${sc}) translateY(${-cyy}px)` }}>
        <svg style={{ position: 'absolute', overflow: 'visible' }} width={1} height={1}>
          {[0, 1, 2, 3, 4].map((i) => { const d = `M ${NX(i)} ${NY(i) + 100} C ${NX(i)} ${NY(i) + 250}, ${NX(i + 1)} ${NY(i) + 150}, ${NX(i + 1)} ${NY(i + 1) - 100}`, p = clamp(prog - i, 0, 1);
            return <g key={i}><path d={d} fill="none" stroke="rgba(255,255,255,.2)" strokeWidth={8} />{p > 0 && <path d={d} pathLength={1} fill="none" stroke={C.red} strokeWidth={13} strokeLinecap="round" strokeDasharray={`${p} 2`} />}</g>; })}
        </svg>
        {NODES.map(([a, b], i) => { const on = f >= 960 + i * 15, s = sp(f, 960 + i * 15, 10, 260, 0.6);
          return <div key={a} style={{ position: 'absolute', left: NX(i) - 330, top: NY(i) - 105, width: 660, height: 210, borderRadius: 44, background: on ? '#fff' : '#1b1b1d', border: `3px solid ${on ? '#fff' : '#3a3a3d'}`, boxSizing: 'border-box', boxShadow: on ? '0 30px 90px rgba(227,20,12,.45)' : 'none', transform: `scale(${on ? 0.9 + 0.1 * s : 0.9})`, display: 'flex', alignItems: 'center', padding: '0 34px', gap: 30 }}>
            <div style={{ width: 118, height: 118, borderRadius: 30, background: on ? C.red : '#2b2b2e', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              {on ? <svg width={66} height={66} viewBox="0 0 24 24"><path d="M4 12.5 L10 18 L20 6" fill="none" stroke="#fff" strokeWidth={3.6} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${clamp(s, 0, 1)} 2`} /></svg> : <Mono size={44} style={{ color: '#777' }}>{i + 1}</Mono>}
            </div>
            <div><div style={{ fontFamily: 'Poppins', fontWeight: 800, fontSize: 78, letterSpacing: -3.4, lineHeight: 1, color: on ? C.black : '#77777b' }}>{a}</div><Mono size={31} style={{ color: '#555', marginTop: 12 }}>{b}</Mono></div>
          </div>; })}
      </div>
      {f >= 1049 && <Stage p={1300} y={930}>{[0, 10, 3, 5, 17, 14, 19, 25, 21].map((ix, i) => { const it = ITEMS[ix], w = 250, s = sp(f, 1050 + i * 1.5, 12, 170, 0.6), a = (i / 9) * Math.PI * 2 + 0.35;
        return <div key={i} style={{ position: 'absolute', left: -w / 2, top: -w / it.ar / 2, width: w, height: w / it.ar, borderRadius: 22, overflow: 'hidden', border: '6px solid #fff', boxSizing: 'border-box', boxShadow: '0 30px 80px rgba(0,0,0,.6)', transform: `translate3d(${Math.cos(a) * 385 * s}px, ${(1 - s) * 500 + Math.sin(a) * 500 * s}px, ${100 * s}px) rotate(${(1 - s) * 120 + (i % 2 ? 6 : -6)}deg) scale(${clamp(s, 0.01, 2)})` }}><Thumb it={it} f={f - 1040 + i * 4} /></div>; })}</Stage>}
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 230, textAlign: 'center', transform: `rotate(-3deg) scale(${sp(f, 960, 12, 260, 0.5)})` }}><Box size={100}>AI AUTOMATION</Box></div>
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 1520, textAlign: 'center', transform: `scale(${sp(f, 1052, 12, 260, 0.5)})` }}><Box size={84} inv>BRIEF IN. VIDEO OUT.</Box></div>
    </AF>
  );
};

// ---------- 1080-1140 one empty card ----------
export const Wall: React.FC<{ f: number }> = ({ f }) => {
  const t = f - 1080, rush = ip(f, 1108, 1140, 0, 1, E.in), S = 0.9 + t * 0.003 + rush * 5.2, cw = 250, ch = 420, gx = 280, gy = 450;
  const cells: React.ReactNode[] = []; let n = 0;
  for (let r = -3; r <= 3; r++) for (let c = -3; c <= 3; c++) {
    if (r === 0 && c === 0) continue; const it = ITEMS[(n * 7 + 3) % ITEMS.length]; n++;
    const d = Math.hypot(r, c), lit = ip(f, 1080 + d * 1.6, 1088 + d * 1.6, 1, 0.2, E.lin);
    cells.push(<div key={`${r}_${c}`} style={{ position: 'absolute', left: c * gx - cw / 2, top: r * gy - ch / 2, width: cw, height: ch, borderRadius: 20, overflow: 'hidden' }}><Thumb it={it} f={f > 1092 ? 40 + n : f - 1060 + n} style={{ filter: `grayscale(${1 - lit}) brightness(${lit})` }} /></div>);
  }
  return (
    <AF style={{ background: '#040404', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 540, top: 900, transformOrigin: '0 0', transform: `scale(${S})` }}>{cells}
        <Empty w={cw} h={ch} glow={0.35 + 0.35 * Math.abs(Math.sin(t / 8))}>{f % 16 < 9 && <div style={{ width: 8, height: 86, background: C.red }} />}</Empty></div>
      <div style={{ position: 'absolute', width: 1080, top: 1370, textAlign: 'center', opacity: ip(f, 1086, 1092, 0, 1) * ip(f, 1114, 1122, 1, 0) }}><span style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: 88, letterSpacing: -3.6, color: '#fff', background: '#000', padding: '10px 34px', borderRadius: 20 }}>one card is empty.</span></div>
    </AF>
  );
};

// ---------- 1140-1290 end ----------
export const End: React.FC<{ f: number }> = ({ f }) => {
  const txt = 'comment what goes here', nCh = Math.floor((f - 1164) / 1.2), up = sp(f, 1141, 17, 90), st = (at: number) => sp(f, at, 12, 250, 0.5);
  return (
    <AF style={{ background: C.paper, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 44, borderRadius: 40, border: '7px dashed #C9C3BA' }} />
      <div style={{ position: 'absolute', left: -220, top: 900, width: 1520, height: 1520, borderRadius: '50%', background: C.red, transform: `scale(${up})` }} />
      <div style={{ position: 'absolute', top: 142, width: 1080, textAlign: 'center', transform: `translateY(${(1 - st(1140)) * -60}px)`, fontFamily: 'Poppins', fontWeight: 600, fontSize: 104, letterSpacing: -5, color: C.black, lineHeight: 1 }}>this one’s</div>
      <div style={{ position: 'absolute', top: 248, width: 1080, textAlign: 'center', transform: `scale(${1.5 - 0.5 * st(1144)})`, opacity: ip(f, 1143, 1147, 0, 1) }}><Box size={206} inv>YOURS.</Box></div>
      {f >= 1160 && <div style={{ position: 'absolute', top: 550, left: 110, width: 860, height: 112, borderRadius: 56, background: '#fff', boxShadow: '0 20px 60px rgba(0,0,0,.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, transform: `scale(${st(1160)})` }}>
        <span style={{ fontFamily: 'Poppins', fontWeight: 600, fontSize: 58, letterSpacing: -1.8, color: C.black, whiteSpace: 'pre' }}>{txt.slice(0, Math.max(0, nCh))}</span>{f % 16 < 10 && <div style={{ width: 5, height: 58, background: C.red }} />}
        {nCh > txt.length && <svg width={44} height={56} viewBox="0 0 24 30" style={{ marginLeft: 16, transform: `translateY(${Math.abs(Math.sin(f / 6)) * 12 - 4}px)` }}><path d="M12 3 V25 M4 17 L12 26 L20 17" fill="none" stroke={C.red} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" /></svg>}
      </div>}
      <div style={{ position: 'absolute', left: 0, top: 196 + (1 - up) * 1200, width: 1080, height: 1944, filter: 'contrast(1.07) saturate(1.06) drop-shadow(0 0 40px rgba(60,0,0,.45))' }}><Seq n="me2_fg" ext="webp" len={109} i={8 + (f - 1140) * 0.66} style={{ width: 1080, height: 1944 }} /></div>
      <AF style={{ background: 'linear-gradient(transparent 70%,rgba(0,0,0,.55) 100%)' }} />
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 1440, textAlign: 'center', transform: `rotate(-3deg) scale(${st(1211)})` }}><Box size={132} style={{ boxShadow: '0 24px 70px rgba(0,0,0,.4)' }}>HAFIZ AFAQ</Box></div>
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 1626, textAlign: 'center', transform: `scale(${st(1223)})`, fontFamily: 'Poppins', fontWeight: 600, fontSize: 45, letterSpacing: -1.2, color: '#fff' }}>AI consultant · AI ads · AI automation</div>
      <div style={{ position: 'absolute', left: 0, width: 1080, top: 1706, display: 'flex', justifyContent: 'center', transform: `scale(${st(1259)})` }}><Mono size={36} style={{ background: '#fff', color: C.black, padding: '14px 26px', borderRadius: 14 }}>hafiz-afaq-portfolio.vercel.app</Mono></div>
      {f < 1148 && <AF style={{ background: '#fff', opacity: ip(f, 1140, 1147, 0.9, 0) }} />}
    </AF>
  );
};
