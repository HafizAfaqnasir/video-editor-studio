import React, { useMemo } from 'react';
import { AbsoluteFill, OffthreadVideo, staticFile, useCurrentFrame, useVideoConfig, interpolate, Easing } from 'remotion';
import { loadFont as loadAmiri } from '@remotion/google-fonts/Amiri';
import { loadFont as loadNastaliq } from '@remotion/google-fonts/NotoNastaliqUrdu';
import { loadFont as loadCinzel } from '@remotion/google-fonts/Cinzel';
import { loadFont as loadCormorant } from '@remotion/google-fonts/CormorantGaramond';
import { NAMES, MOOD } from './names';
import { LI_T, LI_INTRO_WORDS, LI_OUTRO_T, LI_DURATION } from './timesLi';

const { fontFamily: AMIRI } = loadAmiri('normal', { weights: ['700'] });
const { fontFamily: NASTALIQ } = loadNastaliq('normal', { weights: ['400', '700'] });
const { fontFamily: CINZEL } = loadCinzel('normal', { weights: ['400', '600'] });
const { fontFamily: CORM } = loadCormorant('italic', { weights: ['500'] });

const W = 1080, H = 1350;
// Mihrab arch that holds the video
const AX = 170, AY = 92, AW = 740, AH = 860;
const GOLD = 'linear-gradient(180deg,#FFF3C4 0%,#F2C66A 38%,#C98B2E 70%,#FFE29A 100%)';

const clamp = { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' } as const;
const ease = Easing.bezier(0.22, 1, 0.36, 1);

// --- arch geometry: pointed (Persian) arch, open at the bottom
type P = [number, number];
function archPts(x: number, y: number, w: number, h: number): P[][] {
  const sh = w * 0.42; // shoulder height
  const left: P[] = [[x, y + h], [x, y + sh]];
  const c1: P[] = [[x, y + sh], [x, y + sh * 0.35], [x + w * 0.3, y + sh * 0.12], [x + w / 2, y]];
  const c2: P[] = [[x + w / 2, y], [x + w * 0.7, y + sh * 0.12], [x + w, y + sh * 0.35], [x + w, y + sh]];
  const right: P[] = [[x + w, y + sh], [x + w, y + h]];
  return [left, c1, c2, right];
}
function archPath(x: number, y: number, w: number, h: number) {
  const [, c1, c2] = archPts(x, y, w, h);
  const sh = w * 0.42;
  return `M ${x} ${y + h} L ${x} ${y + sh} C ${c1[1].join(' ')} ${c1[2].join(' ')} ${c1[3].join(' ')} C ${c2[1].join(' ')} ${c2[2].join(' ')} ${c2[3].join(' ')} L ${x + w} ${y + h} Z`;
}
function sampleOutline(x: number, y: number, w: number, h: number, n: number): P[] {
  const segs = archPts(x, y, w, h);
  const dense: P[] = [];
  const bez = (p: P[], t: number): P => {
    const u = 1 - t;
    return [u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0],
      u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1]];
  };
  for (const s of segs) for (let i = 0; i <= 200; i++) {
    const t = i / 200;
    dense.push(s.length === 2 ? [s[0][0] + (s[1][0] - s[0][0]) * t, s[0][1] + (s[1][1] - s[0][1]) * t] : bez(s, t));
  }
  const len = [0];
  for (let i = 1; i < dense.length; i++) len.push(len[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  const total = len[len.length - 1];
  const out: P[] = [];
  let j = 0;
  for (let k = 0; k < n; k++) {
    const target = (total * (k + 0.5)) / n;
    while (j < len.length - 1 && len[j + 1] < target) j++;
    out.push(dense[j]);
  }
  return out;
}

// --- background: blurred video + geometric star pattern
const StarPattern: React.FC<{ t: number }> = ({ t }) => (
  <svg width={W} height={H} style={{ position: 'absolute', opacity: 0.07 }}>
    <defs>
      <pattern id="star" width="120" height="120" patternUnits="userSpaceOnUse" patternTransform={`translate(${(t * 4) % 120} ${(t * 2) % 120})`}>
        <g fill="none" stroke="#F2C66A" strokeWidth="1.2" transform="translate(60 60)">
          <rect x="-30" y="-30" width="60" height="60" />
          <rect x="-30" y="-30" width="60" height="60" transform="rotate(45)" />
          <circle r="12" />
        </g>
      </pattern>
    </defs>
    <rect width={W} height={H} fill="url(#star)" />
  </svg>
);

// gold dust particles (deterministic)
const Dust: React.FC<{ t: number }> = ({ t }) => {
  const parts = useMemo(() => Array.from({ length: 70 }, (_, i) => {
    const r = (n: number) => { const x = Math.sin(i * 127.1 + n * 311.7) * 43758.5453; return x - Math.floor(x); };
    return { x: r(1) * W, y: r(2) * H, s: 1 + r(3) * 2.6, v: 6 + r(4) * 18, ph: r(5) * 6.28 };
  }), []);
  return (
    <svg width={W} height={H} style={{ position: 'absolute' }}>
      {parts.map((p, i) => {
        const y = (p.y - t * p.v + H * 10) % H;
        const a = 0.25 + 0.35 * Math.sin(t * 1.3 + p.ph);
        return <circle key={i} cx={p.x + Math.sin(t * 0.5 + p.ph) * 12} cy={y} r={p.s} fill="#FFD98A" opacity={Math.max(0, a)} />;
      })}
    </svg>
  );
};

const goldText = (size: number, font = AMIRI): React.CSSProperties => ({
  fontFamily: font, fontSize: size, lineHeight: 1.35, background: GOLD, WebkitBackgroundClip: 'text',
  backgroundClip: 'text', color: 'transparent', direction: 'rtl', whiteSpace: 'nowrap',
});

export const AsmaLi: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  // current name index
  let idx = -1;
  for (let i = 0; i < LI_T.length; i++) if (t >= LI_T[i]) idx = i;
  const inOutro = t >= LI_OUTRO_T;
  const cur = idx >= 0 && !inOutro ? NAMES[idx] : null;
  const local = idx >= 0 ? t - LI_T[idx] : 0;
  const mood = cur ? MOOD[cur.m] : MOOD.noor;
  const lit = inOutro ? 99 : idx + 1;

  const beads = useMemo(() => sampleOutline(AX - 30, AY - 30, AW + 60, AH + 30, 99), []);
  const flash = cur ? interpolate(local, [0, 0.08, 0.7], [0, 1, 0], clamp) : 0;

  // global fades
  const fadeIn = interpolate(t, [0, 1.2], [0, 1], clamp);
  const fadeOut = interpolate(t, [LI_DURATION - 1.4, LI_DURATION - 0.1], [1, 0], clamp);
  const push = interpolate(t, [0, LI_DURATION], [1.0, 1.07]);

  // name block animation
  const reveal = interpolate(local, [0, 0.38], [100, 0], { ...clamp, easing: ease });
  const nameScale = interpolate(local, [0, 0.45], [1.12, 1], { ...clamp, easing: ease });
  const nameBlur = interpolate(local, [0, 0.3], [8, 0], clamp);
  const sub = interpolate(local, [0.12, 0.42], [0, 1], { ...clamp, easing: ease });
  const prev = idx > 0 && !inOutro && local < 0.22 ? NAMES[idx - 1] : null;
  const prevK = interpolate(local, [0, 0.22], [1, 0], clamp);
  const nameSize = (ar: string) => (ar.length > 18 ? 74 : ar.length > 12 ? 96 : 124);

  const introOn = t < LI_T[0];
  const outroK = interpolate(t, [LI_OUTRO_T, LI_OUTRO_T + 0.8], [0, 1], { ...clamp, easing: ease });

  return (
    <AbsoluteFill style={{ background: '#050b09', opacity: fadeIn * fadeOut }}>
      {/* ambient: blurred copy of the video */}
      <AbsoluteFill style={{ opacity: 0.32, filter: 'blur(38px) saturate(0.7) brightness(0.55)', transform: 'scale(1.25)' }}>
        <OffthreadVideo src={staticFile('asma/bg.mp4')} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 40%, rgba(0,0,0,0) 0%, rgba(3,8,6,0.75) 60%, #020504 100%)' }} />
      <StarPattern t={t} />

      {/* glow behind the arch, pulses on every name */}
      <div style={{ position: 'absolute', left: AX - 120, top: AY - 80, width: AW + 240, height: AH + 160, borderRadius: '50%',
        background: `radial-gradient(ellipse, ${mood.glow}55 0%, transparent 65%)`, opacity: 0.35 + flash * 0.5 + outroK * 0.4 }} />

      {/* the video inside the mihrab */}
      <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, clipPath: `path('${archPath(AX, AY, AW, AH)}')` }}>
        <div style={{ position: 'absolute', left: AX, top: AY, width: AW, height: AH, overflow: 'hidden' }}>
          <OffthreadVideo src={staticFile('asma/bg.mp4')} muted
            style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 18%', transform: `scale(${push})`, transformOrigin: '50% 30%' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 62%, rgba(3,8,6,0.92) 100%)' }} />
          <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 20%, ${mood.glow}22, transparent 60%)`, opacity: 0.6 + flash * 0.6 }} />
        </div>
      </div>

      {/* arch outline + beads (tasbeeh) */}
      <svg width={W} height={H} style={{ position: 'absolute' }}>
        <path d={archPath(AX, AY, AW, AH)} fill="none" stroke="#E9BC63" strokeWidth={3} opacity={0.9} />
        <path d={archPath(AX - 12, AY - 12, AW + 24, AH + 12)} fill="none" stroke="#E9BC63" strokeWidth={1} opacity={0.35} />
        {beads.map(([x, y], i) => {
          const on = i < lit;
          const isCur = !inOutro && i === idx;
          const big = (i + 1) % 33 === 0;
          const wave = inOutro ? Math.max(0, Math.sin((t - LI_OUTRO_T) * 3 - i * 0.12)) : 0;
          const pulse = isCur ? interpolate(local, [0, 0.15, 0.6], [1.9, 1.5, 1.2], clamp) : 1;
          const r = (big ? 9 : 6) * pulse * (1 + wave * 0.35);
          const col = on ? MOOD[NAMES[i].m].main : '#ffffff';
          return (
            <g key={i}>
              {on && <circle cx={x} cy={y} r={r * 2.6} fill={MOOD[NAMES[i].m].glow} opacity={(isCur ? 0.55 : 0.16) + wave * 0.3} />}
              <circle cx={x} cy={y} r={r} fill={col} opacity={on ? 1 : 0.14} />
            </g>
          );
        })}
      </svg>

      {/* header */}
      <div style={{ position: 'absolute', top: 26, left: 48, right: 48, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        fontFamily: CINZEL, color: '#E9BC63', fontSize: 22, letterSpacing: 6 }}>
        <span>{cur ? `${mood.label}` : 'ASMA-UL-HUSNA'}</span>
        <span style={{ fontSize: 24, letterSpacing: 3 }}>{cur ? `${String(cur.n).padStart(2, '0')} / 99` : inOutro ? '99 / 99' : 'THE 99 NAMES'}</span>
      </div>

      {/* TEXT BLOCK below the arch */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: AY + AH - 115, height: H - (AY + AH - 115), display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        {/* huge outline number behind */}
        {cur && (
          <div style={{ position: 'absolute', top: 40, fontFamily: CINZEL, fontSize: 330, fontWeight: 600, color: 'transparent',
            WebkitTextStroke: `2px ${mood.main}`, opacity: 0.12 * sub, letterSpacing: -6 }}>{String(cur.n).padStart(2, '0')}</div>
        )}

        {introOn && (
          <div style={{ position: 'absolute', top: 70, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'row', direction: 'rtl', gap: 18 }}>
              {LI_INTRO_WORDS.map((w, i) => {
                const k = interpolate(t, [w.t - 0.1, w.t + 0.35], [0, 1], { ...clamp, easing: ease });
                return <span key={i} style={{ ...goldText(84), opacity: k, transform: `translateY(${(1 - k) * 24}px)`, filter: `blur(${(1 - k) * 6}px) drop-shadow(0 0 18px rgba(255,200,100,0.45))` }}>{w.ar}</span>;
              })}
            </div>
            <div style={{ fontFamily: NASTALIQ, fontSize: 36, color: '#F5EBD8', direction: 'rtl', marginTop: 18, opacity: interpolate(t, [5, 6], [0, 1], clamp) }}>
              وہی اللہ ہے جس کے سوا کوئی معبود نہیں
            </div>
            <div style={{ fontFamily: CORM, fontStyle: 'italic', fontSize: 30, color: 'rgba(245,235,216,0.75)', marginTop: 4, opacity: interpolate(t, [6, 7], [0, 1], clamp) }}>
              He is Allah — there is no god but Him
            </div>
          </div>
        )}

        {prev && (
          <div style={{ position: 'absolute', top: 70, opacity: prevK, transform: `translateY(${-(1 - prevK) * 40}px)`, filter: `blur(${(1 - prevK) * 10}px)` }}>
            <span style={goldText(nameSize(prev.ar))}>{prev.ar}</span>
          </div>
        )}

        {cur && (
          <div style={{ position: 'absolute', top: 70, display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
            <div style={{ clipPath: `inset(-20% -5% -20% ${reveal}%)`, transform: `scale(${nameScale})`,
              filter: `blur(${nameBlur}px) drop-shadow(0 0 ${14 + flash * 26}px ${mood.glow}aa)` }}>
              <span style={goldText(nameSize(cur.ar))}>{cur.ar}</span>
            </div>
            <div style={{ fontFamily: CINZEL, fontSize: 24, letterSpacing: 8, color: mood.main, opacity: sub, marginTop: -6 }}>
              {cur.tr.toUpperCase()}
            </div>
            <div style={{ width: 120 * sub, height: 1.5, background: mood.main, opacity: 0.6, margin: '14px 0 6px' }} />
            <div style={{ fontFamily: NASTALIQ, fontSize: 42, color: '#F7EEDB', direction: 'rtl', opacity: sub, transform: `translateY(${(1 - sub) * 18}px)`, lineHeight: 1.9 }}>
              {cur.ur}
            </div>
            <div style={{ fontFamily: CORM, fontStyle: 'italic', fontSize: 32, color: 'rgba(247,238,219,0.78)', opacity: sub, transform: `translateY(${(1 - sub) * 12}px)`, marginTop: -6 }}>
              {cur.en}
            </div>
          </div>
        )}

        {inOutro && (
          <div style={{ position: 'absolute', top: 60, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: outroK, transform: `translateY(${(1 - outroK) * 30}px)` }}>
            <span style={{ ...goldText(70), filter: 'drop-shadow(0 0 22px rgba(255,210,120,0.5))' }}>لَيْسَ كَمِثْلِهِ شَيْءٌ</span>
            <span style={{ ...goldText(70), marginTop: -10, filter: 'drop-shadow(0 0 22px rgba(255,210,120,0.5))' }}>وَهُوَ السَّمِيعُ الْبَصِيرُ</span>
            <div style={{ fontFamily: NASTALIQ, fontSize: 32, color: '#F5EBD8', direction: 'rtl', marginTop: 10, lineHeight: 1.9 }}>
              اس جیسی کوئی چیز نہیں، اور وہی سننے والا، دیکھنے والا ہے
            </div>
            <div style={{ fontFamily: CORM, fontStyle: 'italic', fontSize: 28, color: 'rgba(245,235,216,0.75)' }}>
              Nothing is like Him; He is the All-Hearing, the All-Seeing · 42:11
            </div>
          </div>
        )}
      </div>

      {/* vignette + light flash */}
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(0,0,0,0.55) 100%)' }} />
      <Dust t={t} />
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% ${((AY + AH) / H) * 100}%, ${mood.glow}33, transparent 45%)`, opacity: flash }} />
    </AbsoluteFill>
  );
};
