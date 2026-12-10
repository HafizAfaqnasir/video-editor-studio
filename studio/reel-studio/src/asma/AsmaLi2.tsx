import React, { useMemo } from 'react';
import { AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';
import { loadFont as loadAmiri } from '@remotion/google-fonts/Amiri';
import { loadFont as loadNastaliq } from '@remotion/google-fonts/NotoNastaliqUrdu';
import { loadFont as loadCinzel } from '@remotion/google-fonts/Cinzel';
import { loadFont as loadCormorant } from '@remotion/google-fonts/CormorantGaramond';
import { NAMES, MOOD } from './names';
import { LI_T, LI_INTRO_WORDS, LI_OUTRO_T, LI_DURATION } from './timesLi';
import { FACE } from './faceLi';

const VID_H = 1080 * (1356 / 768); // bg.mp4 drawn full width
const faceAt = (vt: number): [number, number, number] => {
  const x = Math.max(0, Math.min(FACE.length - 1.001, vt * 6));
  const i = Math.floor(x), f = x - i;
  const a = FACE[i], b = FACE[Math.min(FACE.length - 1, i + 1)];
  return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)];
};

const { fontFamily: AMIRI } = loadAmiri('normal', { weights: ['700'] });
const { fontFamily: NASTALIQ } = loadNastaliq('normal', { weights: ['400', '700'] });
const { fontFamily: CINZEL } = loadCinzel('normal', { weights: ['400', '600'] });
const { fontFamily: CORM } = loadCormorant('italic', { weights: ['500'] });

export const HOOK = 3.0; // seconds of hook before the recitation
export const TOTAL = HOOK + LI_DURATION;
const W = 1080, H = 1350;
const AX = 170, AY = 92, AW = 740, AH = 860; // act 1 mihrab
const CX = 540, CY = 480, CR = 330; // act 3 circle portrait
const T_A2 = HOOK + LI_T[33]; // name 34 -> act 2
const T_A3 = 91.75; // music drop -> act 3 (name 65/66 area)
const T_OUT = HOOK + LI_OUTRO_T;
const GOLD = 'linear-gradient(180deg,#FFF6D2 0%,#F4C870 36%,#C88A2C 68%,#FFE3A0 100%)';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const inOut = Easing.bezier(0.65, 0, 0.35, 1);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

type P = [number, number];
function archPts(x: number, y: number, w: number, h: number): P[][] {
  const sh = w * 0.42;
  return [
    [[x, y + h], [x, y + sh]],
    [[x, y + sh], [x, y + sh * 0.35], [x + w * 0.3, y + sh * 0.12], [x + w / 2, y]],
    [[x + w / 2, y], [x + w * 0.7, y + sh * 0.12], [x + w, y + sh * 0.35], [x + w, y + sh]],
    [[x + w, y + sh], [x + w, y + h]],
  ];
}
function archPath(x: number, y: number, w: number, h: number) {
  const [, c1, c2] = archPts(x, y, w, h);
  const sh = w * 0.42;
  return `M ${x} ${y + h} L ${x} ${y + sh} C ${c1[1].join(' ')} ${c1[2].join(' ')} ${c1[3].join(' ')} C ${c2[1].join(' ')} ${c2[2].join(' ')} ${c2[3].join(' ')} L ${x + w} ${y + h} Z`;
}
function sampleOutline(x: number, y: number, w: number, h: number, n: number): P[] {
  const dense: P[] = [];
  const bez = (p: P[], t: number): P => {
    const u = 1 - t;
    return [u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0],
      u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1]];
  };
  for (const s of archPts(x, y, w, h)) for (let i = 0; i <= 200; i++) {
    const t = i / 200;
    dense.push(s.length === 2 ? [s[0][0] + (s[1][0] - s[0][0]) * t, s[0][1] + (s[1][1] - s[0][1]) * t] : bez(s, t));
  }
  const len = [0];
  for (let i = 1; i < dense.length; i++) len.push(len[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  const out: P[] = []; let j = 0;
  for (let k = 0; k < n; k++) {
    const target = (len[len.length - 1] * (k + 0.5)) / n;
    while (j < len.length - 1 && len[j + 1] < target) j++;
    out.push(dense[j]);
  }
  return out;
}

const rnd = (i: number, n: number) => { const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); };

const Dust: React.FC<{ t: number; boost: number }> = ({ t, boost }) => {
  const parts = useMemo(() => Array.from({ length: 80 }, (_, i) => ({ x: rnd(i, 1) * W, y: rnd(i, 2) * H, s: 0.8 + rnd(i, 3) * 2.6, v: 6 + rnd(i, 4) * 22, ph: rnd(i, 5) * 6.28 })), []);
  return (
    <svg width={W} height={H} style={{ position: 'absolute' }}>
      {parts.map((p, i) => {
        const y = (p.y - t * p.v * (1 + boost * 3) + H * 20) % H;
        const a = (0.22 + 0.35 * Math.sin(t * 1.3 + p.ph)) * (1 + boost);
        return <circle key={i} cx={p.x + Math.sin(t * 0.5 + p.ph) * 14} cy={y} r={p.s} fill="#FFD98A" opacity={Math.max(0, Math.min(1, a))} />;
      })}
    </svg>
  );
};

const StarPattern: React.FC<{ t: number; o: number }> = ({ t, o }) => (
  <svg width={W} height={H} style={{ position: 'absolute', opacity: o }}>
    <defs>
      <pattern id="star2" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform={`translate(${(t * 4) % 120} ${(t * 2) % 120})`}>
        <g fill="none" stroke="#F2C66A" strokeWidth="1.2" transform="translate(60 60)">
          <rect x="-30" y="-30" width="60" height="60" /><rect x="-30" y="-30" width="60" height="60" transform="rotate(45)" /><circle r="12" />
        </g>
      </pattern>
    </defs>
    <rect width={W} height={H} fill="url(#star2)" />
  </svg>
);

const goldText = (size: number, font = AMIRI): React.CSSProperties => ({
  fontFamily: font, fontSize: size, lineHeight: 1.35, background: GOLD, WebkitBackgroundClip: 'text',
  backgroundClip: 'text', color: 'transparent', direction: 'rtl', whiteSpace: 'nowrap',
});
const toArabicDigits = (n: number) => String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d]);

// ---------------- HOOK ----------------
const MONTAGE = [0, 18, 46, 61, 92, 98]; // name indices flashed in the hook
const Hook: React.FC<{ t: number }> = ({ t }) => {
  const k99 = interpolate(t, [0.15, 0.5], [0, 1], { ...clamp, easing: ease });
  const s99 = interpolate(t, [0.15, 0.5, 2.2], [1.9, 1.0, 0.92], { ...clamp, easing: ease });
  const q = interpolate(t, [1.2, 1.55], [0, 1], { ...clamp, easing: ease });
  const qOut = interpolate(t, [2.15, 2.3], [1, 0], clamp);
  const mi = Math.floor((t - 2.3) / 0.115);
  const mName = t >= 2.3 && mi >= 0 && mi < MONTAGE.length ? NAMES[MONTAGE[mi]] : null;
  return (
    <AbsoluteFill style={{ alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ position: 'absolute', top: 300, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: k99 * qOut }}>
        <div style={{ ...goldText(380), direction: 'ltr', transform: `scale(${s99})`, filter: `drop-shadow(0 0 ${40 * k99}px rgba(255,190,90,0.6))`, lineHeight: 1.1 }}>٩٩</div>
        <div style={{ fontFamily: NASTALIQ, fontSize: 64, color: '#F7EEDB', direction: 'rtl', marginTop: 10, opacity: interpolate(t, [0.5, 0.8], [0, 1], clamp), lineHeight: 2 }}>اللہ کے نام</div>
        <div style={{ fontFamily: NASTALIQ, fontSize: 46, color: '#F2C66A', direction: 'rtl', opacity: q, transform: `translateY(${(1 - q) * 20}px)`, lineHeight: 2 }}>
          کتنے ناموں کا مطلب آپ جانتے ہیں؟
        </div>
        <div style={{ fontFamily: CORM, fontStyle: 'italic', fontSize: 34, color: 'rgba(247,238,219,0.8)', opacity: q }}>How many of their meanings do you know?</div>
      </div>
      {mName && (
        <div style={{ position: 'absolute', top: 520, transform: `scale(${1.25 - ((t - 2.3) % 0.115) * 2})`, filter: 'drop-shadow(0 0 30px rgba(255,190,90,0.7))' }}>
          <span style={goldText(200)}>{mName.ar}</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------- NAME BLOCK ----------------
const NameBlock: React.FC<{ t: number; idx: number; act: number; size: number }> = ({ t, idx, act, size }) => {
  const cur = NAMES[idx];
  const mood = MOOD[cur.m];
  const local = t - (HOOK + LI_T[idx]);
  const reveal = interpolate(local, [0, 0.36], [100, 0], { ...clamp, easing: ease });
  const sc = interpolate(local, [0, 0.45], [1.14, 1], { ...clamp, easing: ease });
  const bl = interpolate(local, [0, 0.28], [9, 0], clamp);
  const sub = interpolate(local, [0.1, 0.4], [0, 1], { ...clamp, easing: ease });
  const flash = interpolate(local, [0, 0.08, 0.7], [0, 1, 0], clamp);
  const prev = idx > 0 && local < 0.22 ? NAMES[idx - 1] : null;
  const pk = interpolate(local, [0, 0.22], [1, 0], clamp);
  const ns = (ar: string) => size * (ar.length > 18 ? 0.6 : ar.length > 12 ? 0.78 : 1);
  return (
    <div style={{ position: 'relative', width: W, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <div style={{ position: 'absolute', top: -10, fontFamily: CINZEL, fontSize: 300, fontWeight: 600, color: 'transparent',
        WebkitTextStroke: `2px ${mood.main}`, opacity: 0.11 * sub, letterSpacing: -6 }}>{String(cur.n).padStart(2, '0')}</div>
      <div style={{ fontFamily: CINZEL, fontSize: 20, letterSpacing: 7, color: mood.main, opacity: 0.9, marginBottom: 14 }}>
        {String(cur.n).padStart(2, '0')} · {mood.label}
      </div>
      {prev && (
        <div style={{ position: 'absolute', top: 24, opacity: pk, transform: `translateY(${-(1 - pk) * 50}px) scale(${1 + (1 - pk) * 0.15})`, filter: `blur(${(1 - pk) * 12}px)` }}>
          <span style={goldText(ns(prev.ar))}>{prev.ar}</span>
        </div>
      )}
      <div style={{ clipPath: `inset(-25% -6% -25% ${reveal}%)`, transform: `scale(${sc})`, filter: `blur(${bl}px) drop-shadow(0 0 ${14 + flash * 30}px ${mood.glow}bb)` }}>
        <span style={goldText(ns(cur.ar))}>{cur.ar}</span>
      </div>
      <div style={{ fontFamily: CINZEL, fontSize: 22, letterSpacing: 8, color: mood.main, opacity: sub, marginTop: -8 }}>{cur.tr.toUpperCase()}</div>
      <div style={{ width: 140 * sub, height: 1.5, background: `linear-gradient(90deg, transparent, ${mood.main}, transparent)`, margin: '12px 0 4px' }} />
      <div style={{ fontFamily: NASTALIQ, fontSize: act === 2 ? 46 : 42, color: '#F7EEDB', direction: 'rtl', opacity: sub, transform: `translateY(${(1 - sub) * 18}px)`, lineHeight: 1.9, textShadow: '0 2px 18px rgba(0,0,0,0.9)' }}>{cur.ur}</div>
      <div style={{ fontFamily: CORM, fontStyle: 'italic', fontSize: 32, color: 'rgba(247,238,219,0.8)', opacity: sub, transform: `translateY(${(1 - sub) * 12}px)`, marginTop: -6, textShadow: '0 2px 14px rgba(0,0,0,0.9)' }}>{cur.en}</div>
    </div>
  );
};

// ---------------- MAIN ----------------
export const AsmaLi2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const r = t - HOOK; // recitation time

  let idx = -1;
  for (let i = 0; i < LI_T.length; i++) if (r >= LI_T[i]) idx = i;
  const inHook = t < HOOK;
  const inOutro = t >= T_OUT;
  const cur = idx >= 0 && !inOutro ? NAMES[idx] : null;
  const mood = cur ? MOOD[cur.m] : MOOD.noor;
  const lit = inOutro ? 99 : idx + 1;
  const nameLocal = idx >= 0 ? r - LI_T[idx] : 9;
  const nameFlash = cur ? interpolate(nameLocal, [0, 0.08, 0.7], [0, 1, 0], clamp) : 0;

  // act blend: k12 0->1 across T_A2, k23 0->1 across T_A3
  const k12 = interpolate(t, [T_A2 - 0.45, T_A2 + 0.35], [0, 1], { ...clamp, easing: inOut });
  const k23 = interpolate(t, [T_A3 - 0.6, T_A3 + 0.5], [0, 1], { ...clamp, easing: inOut });
  const act = t < T_A2 ? 1 : t < T_A3 ? 2 : 3;

  // transition flashes / light leaks
  const flash1 = interpolate(t, [T_A2 - 0.18, T_A2, T_A2 + 0.5], [0, 1, 0], clamp);
  const flash2 = interpolate(t, [T_A3 - 0.15, T_A3, T_A3 + 0.6], [0, 0.85, 0], clamp);
  const flashHook = interpolate(t, [HOOK - 0.1, HOOK, HOOK + 0.55], [0, 1, 0], clamp);
  const leak = Math.max(flash1, flash2, flashHook);

  // beads: arch -> string -> circle
  const bArch = useMemo(() => sampleOutline(AX - 30, AY - 30, AW + 60, AH + 30, 99), []);
  const bString = useMemo(() => Array.from({ length: 99 }, (_, i) => {
    const x = 70 + (i * 940) / 98; const u = (x - 540) / 470;
    return [x, 46 + 44 * (1 - u * u)] as P;
  }), []);
  const bCircle = useMemo(() => Array.from({ length: 99 }, (_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 99;
    return [CX + Math.cos(a) * (CR + 34), CY + Math.sin(a) * (CR + 34)] as P;
  }), []);
  const beadPos = (i: number): P => {
    // stagger each bead's flight a little for a ripple
    const s1 = interpolate(t, [T_A2 - 0.45 + i * 0.004, T_A2 + 0.45 + i * 0.004], [0, 1], { ...clamp, easing: inOut });
    const s2 = interpolate(t, [T_A3 - 0.6 + i * 0.005, T_A3 + 0.55 + i * 0.005], [0, 1], { ...clamp, easing: inOut });
    const p1: P = [lerp(bArch[i][0], bString[i][0], s1), lerp(bArch[i][1], bString[i][1], s1)];
    return [lerp(p1[0], bCircle[i][0], s2), lerp(p1[1], bCircle[i][1], s2)];
  };

  // camera
  const pushA1 = interpolate(t, [HOOK, T_A2 - 0.45, T_A2], [1.0, 1.06, 1.9], { ...clamp, easing: Easing.in(Easing.cubic) });
  const beat = cur ? interpolate(nameLocal, [0, 0.12, 0.9], [0, 1, 0], clamp) : 0;
  const a2Scale = interpolate(t, [T_A2, T_A2 + 0.7], [1.22, 1.04], { ...clamp, easing: ease }) + (act === 2 ? beat * 0.018 : 0)
    + interpolate(t, [T_A2, T_A3], [0, 0.06], clamp);
  const circleR = interpolate(k23, [0, 1], [1100, CR]);
  const fadeOut = interpolate(t, [TOTAL - 1.6, TOTAL - 0.1], [1, 0], clamp);
  const archOpen = interpolate(t, [HOOK - 0.05, HOOK + 0.7], [0, 1], { ...clamp, easing: ease });
  const outroK = interpolate(t, [T_OUT, T_OUT + 0.9], [0, 1], { ...clamp, easing: ease });

  // auto-reframe: keep the tracked face above the text (act 2) / centred in the circle (act 3)
  const faceTarget = lerp(410, CY - 10, k23);
  const fy = faceAt(r)[1];
  const vidTop = Math.min(0, Math.max(H - VID_H, faceTarget - fy * VID_H));

  const textTop = act === 1 ? lerp(AY + AH - 115, 905, k12) : lerp(905, CY + CR + 46, k23);
  const nameSize = act === 2 ? 150 : 124;

  const video = (style: React.CSSProperties) => (
    <Sequence from={Math.round(HOOK * fps)} layout="none">
      <OffthreadVideo src={staticFile('asma/bg.mp4')} muted style={style} />
    </Sequence>
  );

  return (
    <AbsoluteFill style={{ background: '#040907', opacity: fadeOut }}>
      {/* ambient blurred plate */}
      <AbsoluteFill style={{ opacity: inHook ? 0 : 0.3 + (act === 3 ? -0.12 : 0), filter: 'blur(40px) saturate(0.7) brightness(0.5)', transform: 'scale(1.25)' }}>
        {video({ width: '100%', height: '100%', objectFit: 'cover' })}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 0%, rgba(3,8,6,0.78) 60%, #020504 100%)' }} />
      <StarPattern t={t} o={inHook ? 0.05 : 0.07} />

      {/* ACT 3 wall of names */}
      {act === 3 && (
        <AbsoluteFill style={{ opacity: k23 }}>
          {NAMES.slice(0, Math.max(0, lit)).map((nm, i) => {
            const col = i % 9, row = Math.floor(i / 9);
            const isNew = i === idx;
            const a = (inOutro ? 0.16 + 0.22 * outroK * (0.6 + 0.4 * Math.sin(t * 2 - i * 0.2)) : 0.11) + (isNew ? 0.35 * nameFlash : 0);
            return <div key={i} style={{ position: 'absolute', left: 20 + col * 116, top: 18 + row * 121, width: 116, textAlign: 'center',
              fontFamily: AMIRI, fontSize: nm.ar.length > 14 ? 14 : 25, color: '#F2C66A', opacity: a, direction: 'rtl', whiteSpace: 'nowrap' }}>{nm.ar}</div>;
          })}
        </AbsoluteFill>
      )}

      {/* glow behind frame */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 1000,
        background: `radial-gradient(ellipse at 50% 42%, ${mood.glow}55 0%, transparent 60%)`, opacity: (0.3 + nameFlash * 0.45 + outroK * 0.45) * (inHook ? 0 : 1) }} />

      {/* ACT 1: mihrab video */}
      {!inHook && act === 1 && (
        <div style={{ position: 'absolute', inset: 0, transform: `scale(${pushA1})`, transformOrigin: `${W / 2}px ${AY + AH * 0.42}px`,
          filter: `blur(${interpolate(t, [T_A2 - 0.3, T_A2], [0, 6], clamp)}px)` }}>
          <div style={{ position: 'absolute', inset: 0, clipPath: `path('${archPath(AX, AY, AW, AH)}')`, transform: `scale(${0.35 + 0.65 * archOpen})`, transformOrigin: `${W / 2}px ${AY + AH / 2}px`, opacity: archOpen }}>
            <div style={{ position: 'absolute', left: AX, top: AY, width: AW, height: AH, overflow: 'hidden' }}>
              {video({ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%' })}
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.12) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 60%, rgba(3,8,6,0.93) 100%)' }} />
            </div>
          </div>
          <svg width={W} height={H} style={{ position: 'absolute', opacity: archOpen }}>
            <path d={archPath(AX, AY, AW, AH)} fill="none" stroke="#E9BC63" strokeWidth={3} />
            <path d={archPath(AX - 12, AY - 12, AW + 24, AH + 12)} fill="none" stroke="#E9BC63" strokeWidth={1} opacity={0.35} />
          </svg>
        </div>
      )}

      {/* ACT 2 / 3: full frame -> circle */}
      {act >= 2 && (
        <div style={{ position: 'absolute', inset: 0, clipPath: `circle(${circleR}px at ${CX}px ${CY}px)` }}>
          <div style={{ position: 'absolute', inset: 0, transform: `scale(${a2Scale})`, transformOrigin: `50% ${faceTarget}px` }}>
            {video({ position: 'absolute', left: 0, top: vidTop, width: W, height: VID_H })}
          </div>
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 18%, rgba(0,0,0,0) 48%, rgba(3,8,6,${act === 3 ? 0.4 : 0.94}) 82%)` }} />
          <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 25%, ${mood.glow}22, transparent 60%)`, opacity: 0.6 + nameFlash * 0.6 }} />
        </div>
      )}
      {act === 2 && (
        <>
          <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 118 * (1 - k23), background: '#030605' }} />
          <div style={{ position: 'absolute', left: 0, right: 0, top: 118 * (1 - k23), height: 1, background: '#E9BC63', opacity: 0.35 * (1 - k23) }} />
        </>
      )}
      {act === 3 && (
        <svg width={W} height={H} style={{ position: 'absolute' }}>
          <circle cx={CX} cy={CY} r={circleR} fill="none" stroke="#E9BC63" strokeWidth={3} opacity={k23} />
          <circle cx={CX} cy={CY} r={circleR + 12} fill="none" stroke="#E9BC63" strokeWidth={1} opacity={0.35 * k23} />
        </svg>
      )}

      {/* beads */}
      {!inHook && (
        <svg width={W} height={H} style={{ position: 'absolute', opacity: archOpen }}>
          {act === 2 && <path d={`M 70 ${46} Q 540 ${46 + 88} 1010 ${46}`} fill="none" stroke="#E9BC63" strokeWidth={1} opacity={0.4 * k12 * (1 - k23)} />}
          {Array.from({ length: 99 }, (_, i) => {
            const [x, y] = beadPos(i);
            const on = i < lit;
            const isCur = !inOutro && i === idx;
            const big = (i + 1) % 33 === 0;
            const wave = inOutro ? Math.max(0, Math.sin((t - T_OUT) * 3 - i * 0.13)) : 0;
            const pulse = isCur ? interpolate(nameLocal, [0, 0.15, 0.6], [1.9, 1.5, 1.2], clamp) : 1;
            const rad = (big ? 9 : act === 2 ? 5 : 6) * pulse * (1 + wave * 0.4);
            const m = MOOD[NAMES[i].m];
            return (
              <g key={i}>
                {on && <circle cx={x} cy={y} r={rad * 2.6} fill={m.glow} opacity={(isCur ? 0.55 : 0.15) + wave * 0.3} />}
                <circle cx={x} cy={y} r={rad} fill={on ? m.main : '#ffffff'} opacity={on ? 1 : 0.14} />
              </g>
            );
          })}
        </svg>
      )}

      {/* header */}
      {!inHook && (
        <div style={{ position: 'absolute', bottom: 26, left: 0, right: 0, textAlign: 'center', fontFamily: CINZEL, color: '#E9BC63', fontSize: 18, letterSpacing: 10, opacity: 0.55 }}>
          ASMA-UL-HUSNA · {inOutro ? '99' : String(Math.max(0, lit)).padStart(2, '0')} / 99
        </div>
      )}

      {/* text */}
      {!inHook && (
        <div style={{ position: 'absolute', left: 0, top: textTop }}>
          {idx < 0 && (
            <div style={{ width: W, display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 40 }}>
              <div style={{ display: 'flex', flexDirection: 'row', direction: 'rtl', gap: 18 }}>
                {LI_INTRO_WORDS.map((w, i) => {
                  const k = interpolate(r, [w.t - 0.1, w.t + 0.35], [0, 1], { ...clamp, easing: ease });
                  return <span key={i} style={{ ...goldText(84), opacity: k, transform: `translateY(${(1 - k) * 24}px)`, filter: `blur(${(1 - k) * 6}px) drop-shadow(0 0 18px rgba(255,200,100,0.45))` }}>{w.ar}</span>;
                })}
              </div>
              <div style={{ fontFamily: NASTALIQ, fontSize: 36, color: '#F5EBD8', direction: 'rtl', marginTop: 14, opacity: interpolate(r, [5, 6], [0, 1], clamp), lineHeight: 1.9 }}>وہی اللہ ہے جس کے سوا کوئی معبود نہیں</div>
              <div style={{ fontFamily: CORM, fontStyle: 'italic', fontSize: 30, color: 'rgba(245,235,216,0.75)', opacity: interpolate(r, [6, 7], [0, 1], clamp) }}>He is Allah — there is no god but Him</div>
            </div>
          )}
          {cur && <NameBlock t={t} idx={idx} act={act} size={nameSize} />}
          {inOutro && (
            <div style={{ width: W, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: outroK, transform: `translateY(${(1 - outroK) * 30}px)` }}>
              <span style={{ ...goldText(68), filter: 'drop-shadow(0 0 22px rgba(255,210,120,0.55))' }}>لَيْسَ كَمِثْلِهِ شَيْءٌ</span>
              <span style={{ ...goldText(68), marginTop: -12, filter: 'drop-shadow(0 0 22px rgba(255,210,120,0.55))' }}>وَهُوَ السَّمِيعُ الْبَصِيرُ</span>
              <div style={{ fontFamily: NASTALIQ, fontSize: 32, color: '#F5EBD8', direction: 'rtl', marginTop: 6, lineHeight: 1.9 }}>اس جیسی کوئی چیز نہیں، اور وہی سننے والا، دیکھنے والا ہے</div>
              <div style={{ fontFamily: CORM, fontStyle: 'italic', fontSize: 27, color: 'rgba(245,235,216,0.75)' }}>Nothing is like Him; He is the All-Hearing, the All-Seeing · 42:11</div>
            </div>
          )}
        </div>
      )}

      {inHook && <Hook t={t} />}

      {/* vignette, dust, light leaks */}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.6) 100%)' }} />
      <Dust t={t} boost={leak + outroK * 0.5} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 70%, ${mood.glow}33, transparent 45%)`, opacity: nameFlash * 0.8 }} />
      <AbsoluteFill style={{ mixBlendMode: 'screen', opacity: leak,
        background: `radial-gradient(ellipse at ${30 + 40 * Math.sin(t * 3)}% 40%, rgba(255,214,140,0.95) 0%, rgba(255,140,40,0.55) 30%, rgba(120,40,0,0.0) 70%)` }} />
    </AbsoluteFill>
  );
};
