import React from 'react';
import {
  AbsoluteFill, Img, OffthreadVideo, Sequence, interpolate, spring,
  staticFile, useCurrentFrame, useVideoConfig, Easing,
} from 'remotion';
import { loadFont as loadSerif } from '@remotion/google-fonts/InstrumentSerif';
import { loadFont as loadSans } from '@remotion/google-fonts/Inter';
import { loadFont as loadMono } from '@remotion/google-fonts/JetBrainsMono';

const { fontFamily: SERIF } = loadSerif('italic');
const { fontFamily: SANS } = loadSans('normal', { weights: ['400', '600', '700', '800'], subsets: ['latin'] });
const { fontFamily: MONO } = loadMono('normal', { weights: ['400', '600'] });

const C = {
  bg: '#0E0D0C', panel: '#151311', card: '#1C1916', line: 'rgba(243,237,228,0.10)',
  cream: '#F3EDE4', dim: 'rgba(243,237,228,0.55)', orange: '#E8743B', red: '#E5484D', green: '#5BBF7A',
};
const f = (p: string) => staticFile('afaq/' + p);
const PANEL_H = 880;
export const AROLL_END = 29.24;
export const TOTAL = 31.9;

// ---------- helpers ----------
const useT = () => { const fr = useCurrentFrame(); const { fps } = useVideoConfig(); return { t: fr / fps, fr, fps }; };
const ease = Easing.bezier(0.22, 1, 0.36, 1);
const io = (t: number, a: number, b: number, from = 0, to = 1) =>
  interpolate(t, [a, b], [from, to], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
const sp = (fr: number, fps: number, at: number, cfg = { damping: 16, stiffness: 140, mass: 0.7 }) =>
  spring({ frame: fr - Math.round(at * fps), fps, config: cfg });
const win = (t: number, a: number, b: number, fade = 0.18) => Math.min(io(t, a, a + fade), 1 - io(t, b - fade, b));

// split layout is on between these times
const SPLIT_IN = 1.9, SPLIT_OUT = 25.55;

// ---------- A-roll ----------
const ARoll: React.FC = () => {
  const { t } = useT();
  const s = io(t, SPLIT_IN, SPLIT_IN + 0.45) * (1 - io(t, SPLIT_OUT, SPLIT_OUT + 0.5));
  // full: scale grows slowly (hook push / reveal push); split: tighter on face
  const hookPush = interpolate(t, [0, 1.9], [1.0, 1.07], { extrapolateRight: 'clamp' });
  const revealPush = interpolate(t, [25.6, 29.24], [1.12, 1.26], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const full = t < 10 ? hookPush : revealPush;
  const scale = interpolate(s, [0, 1], [full, 1.1]);
  const faceY = interpolate(s, [0, 1], [t < 10 ? 960 : 1010, 1290]);
  // source face centre ~ (570, 1000)
  const top = faceY - 1000 * scale;
  const left = 540 - 570 * scale;
  // punch-ins on key words inside split
  const punch = 1 + 0.045 * (win(t, 2.88, 4.5, 0.12) + win(t, 13.02, 14.0, 0.1) + win(t, 22.62, 24.0, 0.12));
  return (
    <AbsoluteFill style={{ overflow: 'hidden', top: s * PANEL_H }}>
      <div style={{ position: 'absolute', left, top: top - s * PANEL_H, width: 1080 * scale, height: 1920 * scale,
        transform: `scale(${punch})`, transformOrigin: `${570 * scale}px ${1000 * scale}px` }}>
        <OffthreadVideo src={f('aroll_graded.mp4')} muted style={{ width: '100%', height: '100%' }} />
      </div>
      {/* studio spotlight: darken edges so the wall falls away */}
      <AbsoluteFill style={{ background: `radial-gradient(ellipse 62% 48% at 50% ${interpolate(s, [0, 1], [52, 44])}%, rgba(0,0,0,0) 40%, rgba(8,7,6,0.55) 78%, rgba(8,7,6,0.85) 100%)` }} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg, rgba(14,13,12,0.65) 0%, rgba(14,13,12,0) 14%, rgba(14,13,12,0) 80%, rgba(14,13,12,0.7) 100%)' }} />
    </AbsoluteFill>
  );
};

// ---------- shared UI ----------
const Chip: React.FC<{ n: string; label: string; at: number; end: number }> = ({ n, label, at, end }) => {
  const { t, fr, fps } = useT();
  const k = sp(fr, fps, at);
  const o = 1 - io(t, end - 0.2, end);
  return (
    <div style={{ position: 'absolute', left: 56, top: 64, opacity: Math.min(k, o), transform: `translateY(${(1 - k) * -24}px)`,
      display: 'flex', alignItems: 'center', gap: 18, padding: '14px 26px 14px 20px', borderRadius: 18,
      border: `2px solid ${C.orange}`, background: 'rgba(20,18,16,0.85)', zIndex: 20 }}>
      <span style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 54, color: C.orange, lineHeight: 1 }}>{n}</span>
      <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 32, color: C.cream, letterSpacing: -0.3 }}>{label}</span>
    </div>
  );
};

const Kicker: React.FC<{ text: string; style?: React.CSSProperties }> = ({ text, style }) => (
  <div style={{ fontFamily: MONO, fontSize: 22, letterSpacing: 3, color: C.dim, textTransform: 'uppercase', ...style }}>{text}</div>
);

const Frame: React.FC<{ src: string; w: number; h: number; style?: React.CSSProperties; fit?: 'cover' | 'contain'; children?: React.ReactNode }> =
  ({ src, w, h, style, fit = 'cover', children }) => (
    <div style={{ position: 'absolute', width: w, height: h, borderRadius: 22, overflow: 'hidden', background: '#2a2724',
      boxShadow: '0 30px 60px rgba(0,0,0,0.55), 0 0 0 1px rgba(243,237,228,0.12)', ...style }}>
      <Img src={f(src)} style={{ width: '100%', height: '100%', objectFit: fit }} />
      {children}
    </div>
  );

const Tag: React.FC<{ text: string; color?: string; style?: React.CSSProperties }> = ({ text, color = C.orange, style }) => (
  <div style={{ position: 'absolute', fontFamily: MONO, fontWeight: 600, fontSize: 22, letterSpacing: 1.5, color: '#120f0c',
    background: color, padding: '8px 14px', borderRadius: 10, ...style }}>{text}</div>
);

// ---------- panel scenes ----------
// ---------- UI proof scenes (no product imagery) ----------
const Cursor: React.FC<{ x: number; y: number; press: number }> = ({ x, y, press }) => (
  <svg width="44" height="54" viewBox="0 0 22 27" style={{ position: 'absolute', left: x, top: y, zIndex: 10,
    transform: `scale(${1 - 0.12 * press})`, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.6))' }}>
    <path d="M1 1 L1 21 L6 16 L9.5 24 L13 22.5 L9.5 15 L16.5 15 Z" fill="#fff" stroke="#111" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

const MenuCard: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ position: 'absolute', borderRadius: 26, background: '#2A2826', border: '1px solid rgba(243,237,228,0.10)',
    boxShadow: '0 40px 80px rgba(0,0,0,0.55)', padding: '34px 40px', ...style }}>{children}</div>
);

// 1.96 – 5.25 · settings menu: cursor picks "Locked master face"
const SceneMenu: React.FC = () => {
  const { t, fr, fps } = useT();
  const card = sp(fr, fps, 2.0);
  const opts = ['None', 'Text description only', 'New face every shot', 'Locked master face'];
  const sel = t >= 2.95 ? 3 : 0;
  const cy = interpolate(t, [2.2, 2.85], [0, 3], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease });
  const press = win(t, 2.86, 3.05, 0.08);
  const ring = io(t, 2.95, 3.3);
  return (
    <AbsoluteFill>
      <MenuCard style={{ left: 150, top: 210, width: 780, opacity: card, transform: `translateY(${(1 - card) * 60}px) scale(${0.96 + 0.04 * card})` }}>
        <div style={{ fontFamily: SANS, fontSize: 27, color: C.dim, lineHeight: 1.4, marginBottom: 22 }}>
          Character reference decides whether your ad<br />looks like one person or five strangers.
        </div>
        {opts.map((o, i) => (
          <div key={o} style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            height: 78, padding: '0 22px', borderRadius: 14, fontFamily: SANS, fontSize: 34, fontWeight: i === sel ? 700 : 500,
            color: i === sel ? C.cream : 'rgba(243,237,228,0.78)', background: i === sel ? 'rgba(232,116,59,0.10)' : 'transparent' }}>
            <span>{o}{i === 3 && <span style={{ marginLeft: 14, fontSize: 20, fontWeight: 600, color: C.dim, border: `1px solid ${C.line}`,
              padding: '4px 10px', borderRadius: 8, verticalAlign: 'middle' }}>Recommended</span>}</span>
            {i === sel && sel === 3 && <span style={{ color: C.orange, fontSize: 36 }}>✓</span>}
            {i === 3 && <div style={{ position: 'absolute', inset: -4, borderRadius: 16, border: `3px solid ${C.orange}`, opacity: ring,
              transform: `scale(${1.04 - 0.04 * ring})` }} />}
          </div>
        ))}
        <div style={{ marginTop: 18, paddingTop: 18, borderTop: `1px solid ${C.line}`, display: 'flex', justifyContent: 'space-between',
          fontFamily: SANS, fontSize: 30, color: 'rgba(243,237,228,0.7)' }}>
          <span>Lock across all shots</span>
          <div style={{ width: 74, height: 40, borderRadius: 20, background: t > 3.2 ? C.orange : '#4a4643', position: 'relative' }}>
            <div style={{ position: 'absolute', top: 5, left: 5 + 34 * io(t, 3.2, 3.45), width: 30, height: 30, borderRadius: 15, background: '#fff' }} />
          </div>
        </div>
      </MenuCard>
      <Cursor x={760 - 60 * io(t, 2.2, 2.85)} y={330 + cy * 78} press={press} />
    </AbsoluteFill>
  );
};

// 5.25 – 11.6 · playbook doc with orange highlight boxes
const DOC: { s: string; hi?: [number, number] }[] = [
  { s: 'Consistency is the difference between an AI ad and' },
  { s: 'an AI accident. Before any scene is written, create' },
  { s: 'one master face and one sheet of angles: front,', hi: [5.3, 7.8] },
  { s: 'three-quarter, profile, smiling, neutral, mid-word.', hi: [6.55, 7.8] },
  { s: '' },
  { s: 'Every shot gets that sheet as a reference image,', hi: [7.86, 11.6] },
  { s: 'never a text description of the person. Text drifts;' },
  { s: 'a reference holds. Do this and the face never', hi: [10.3, 11.6] },
  { s: 'changes from the hook to the final frame.', hi: [10.3, 11.6] },
];
const SceneDoc: React.FC = () => {
  const { t } = useT();
  const scroll = interpolate(t, [5.3, 11.5], [40, -60], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 60, right: 60, top: 170 + scroll }}>
        <Kicker text="AI ad playbook · character" style={{ marginBottom: 26 }} />
        {DOC.map((l, i) => {
          const on = l.hi ? io(t, l.hi[0], l.hi[0] + 0.25) : 0;
          return (
            <div key={i} style={{ position: 'relative', fontFamily: SANS, fontSize: 38, lineHeight: '64px', height: l.s ? 64 : 30,
              color: on > 0 ? `rgba(243,237,228,${0.45 + 0.55 * on})` : 'rgba(243,237,228,0.42)', fontWeight: on > 0.5 ? 600 : 400 }}>
              {l.hi && on > 0.01 && <div style={{ position: 'absolute', left: -12, top: 6, bottom: 6, width: `calc(${on * 100}% + 24px)`, maxWidth: 'calc(100% + 24px)',
                border: `2.5px solid ${C.orange}`, borderRadius: 8, background: 'rgba(232,116,59,0.10)' }} />}
              <span style={{ position: 'relative' }}>{l.s}</span>
            </div>
          );
        })}
      </div>
      <AbsoluteFill style={{ background: `linear-gradient(180deg, ${C.panel} 0%, rgba(21,19,17,0) 18%, rgba(21,19,17,0) 80%, ${C.panel} 100%)` }} />
    </AbsoluteFill>
  );
};

const typed = (t: number, start: number, text: string, cps = 38) => text.slice(0, Math.max(0, Math.floor((t - start) * cps)));

// 11.62 – 17.96 · prompt editor
const ScenePrompt: React.FC = () => {
  const { t, fr, fps } = useT();
  const strike = io(t, 13.65, 13.95);
  const card = sp(fr, fps, 11.7);
  const lines: [number, string, string][] = [
    [14.1, 'key light', 'window, large and soft'], [14.96, 'direction', 'camera left, 45° above eye'],
    [16.04, 'colour', 'warm amber, 3200K'], [16.84, 'hardness', 'diffused, gentle falloff']];
  return (
    <AbsoluteFill>
      <div style={{ position: 'absolute', left: 60, top: 200, width: 960, padding: '30px 38px', borderRadius: 24, background: '#1E1C1A',
        border: `1px solid ${C.line}`, boxShadow: '0 40px 80px rgba(0,0,0,0.5)', opacity: card, transform: `translateY(${(1 - card) * 60}px)` }}>
        <div style={{ display: 'flex', gap: 10, marginBottom: 26, alignItems: 'center' }}>
          {['#ff5f57', '#febc2e', '#28c840'].map((c) => <div key={c} style={{ width: 15, height: 15, borderRadius: 8, background: c, opacity: 0.85 }} />)}
          <span style={{ fontFamily: MONO, fontSize: 22, color: C.dim, marginLeft: 14 }}>shot_04 · prompt</span>
        </div>
        <div style={{ fontFamily: MONO, fontSize: 32, lineHeight: 1.75, color: C.cream, minHeight: 360 }}>
          <div style={{ position: 'relative', display: 'inline-block', opacity: 1 - 0.6 * strike }}>
            <span style={{ color: C.dim }}>lighting: </span>{typed(t, 12.95, '“make it cinematic”', 30)}
            <div style={{ position: 'absolute', left: 0, top: '52%', height: 4, background: C.orange, width: `${strike * 100}%` }} />
          </div>
          {lines.map(([at, k, v]) => t >= at && (
            <div key={k}><span style={{ color: C.orange }}>+ </span><span style={{ color: C.dim }}>{k}: </span>{typed(t, at, v, 42)}
              {Math.floor(t * 2.5) % 2 === 0 && t < at + v.length / 42 + 0.4 && <span style={{ color: C.orange }}>▍</span>}</div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// 17.98 – 24.12 · shot timeline: one action per 8 s shot
const SceneShot: React.FC = () => {
  const { t, fr, fps } = useT();
  const card = sp(fr, fps, 18.05);
  const talk = io(t, 20.0, 20.35), spin = io(t, 21.12, 21.45);
  const both = io(t, 22.62, 22.9);
  const x = sp(fr, fps, 22.75, { damping: 10, stiffness: 200, mass: 0.6 });
  const play = io(t, 23.06, 23.95);
  const W = 820;
  const Clip: React.FC<{ label: string; on: number; left: number; w: number; top: number; color: string }> = ({ label, on, left, w, top, color }) => (
    <div style={{ position: 'absolute', left, top, width: w * on, height: 74, borderRadius: 12, background: color, overflow: 'hidden',
      display: 'flex', alignItems: 'center', paddingLeft: 20, fontFamily: SANS, fontWeight: 700, fontSize: 30, color: '#120f0c', whiteSpace: 'nowrap' }}>{label}</div>
  );
  return (
    <AbsoluteFill>
      <MenuCard style={{ left: 60, top: 200, width: 960, height: 520, opacity: card, transform: `translateY(${(1 - card) * 60}px)` }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontSize: 24, color: C.dim, letterSpacing: 2 }}>
          <span>{both > 0.5 ? 'SHOT 01 · OVERLOADED' : 'ONE SHOT = 8 SECONDS'}</span><span style={{ color: C.cream }}>{Math.min(8, Math.floor(play * 8))}.0s</span>
        </div>
        {/* ruler */}
        <div style={{ position: 'absolute', left: 60, top: 110, width: W, display: 'flex', justifyContent: 'space-between' }}>
          {Array.from({ length: 9 }).map((_, i) => (
            <div key={i} style={{ fontFamily: MONO, fontSize: 20, color: 'rgba(243,237,228,0.35)', width: 20, textAlign: 'center' }}>{i}</div>))}
        </div>
        <div style={{ position: 'absolute', left: 60, top: 145, width: W, height: 2, background: C.line }} />
        {/* tracks */}
        <div style={{ position: 'absolute', left: 60, top: 175, width: W, height: 74, borderRadius: 12, background: 'rgba(243,237,228,0.04)' }} />
        <div style={{ position: 'absolute', left: 60, top: 265, width: W, height: 74, borderRadius: 12, background: 'rgba(243,237,228,0.04)' }} />
        <Clip label="TALK" on={talk} left={60} w={W} top={175} color={both > 0.5 ? C.red : C.green} />
        <Clip label="SPIN" on={spin} left={60} w={W} top={265} color={both > 0.5 ? C.red : '#5B9BD5'} />
        {/* split hint before "both" */}
        <div style={{ position: 'absolute', left: 60, top: 370, fontFamily: SANS, fontSize: 30, color: C.dim, opacity: spin * (1 - both) }}>
          → Talk in shot 01. Spin in shot 02.</div>
        {/* playhead */}
        <div style={{ position: 'absolute', left: 60 + W * play, top: 140, width: 3, height: 215, background: C.orange, opacity: io(t, 23.0, 23.1) }} />
        <div style={{ position: 'absolute', left: 300, top: 360, transform: `scale(${x}) rotate(-5deg)`, opacity: Math.min(1, x * 2),
          fontFamily: SANS, fontWeight: 800, fontSize: 52, color: '#fff', background: C.red, padding: '12px 30px', borderRadius: 14 }}>
          Never both ✗
        </div>
      </MenuCard>
      {/* big "1" intro */}
      <div style={{ position: 'absolute', right: 90, top: 140, fontFamily: SERIF, fontStyle: 'italic', fontSize: 120, color: C.orange,
        opacity: win(t, 18.55, 20.0, 0.2), transform: `scale(${sp(fr, fps, 18.6, { damping: 12, stiffness: 160, mass: 0.6 })})` }}>1 action</div>
    </AbsoluteFill>
  );
};


const SceneChecklist: React.FC = () => { // 24.1 – 25.6
  const { t } = useT();
  const items = ['Lock the character', 'Write the light', 'One action per shot'];
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 30%, #4a2c1c 0%, #231712 55%, #120d0a 100%)' }}>
      <div style={{ position: 'absolute', left: 90, top: 190 }}>
        <Kicker text="three rules · used in every ad" />
        <div style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 92, color: C.cream, marginTop: 14, lineHeight: 1 }}>Three rules down.</div>
        <div style={{ marginTop: 50 }}>
          {items.map((s, i) => {
            const k = io(t, 24.25 + i * 0.22, 24.45 + i * 0.22);
            return (
              <div key={s} style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 26, opacity: k, transform: `translateX(${(1 - k) * 40}px)` }}>
                <div style={{ width: 46, height: 46, borderRadius: 23, background: C.orange, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: SANS, fontWeight: 800, fontSize: 28, color: '#120f0c' }}>✓</div>
                <span style={{ fontFamily: SANS, fontWeight: 600, fontSize: 42, color: C.cream }}>
                  <span style={{ fontFamily: MONO, color: C.orange, marginRight: 16 }}>0{i + 1}</span>{s}</span>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const TopPanel: React.FC = () => {
  const { t } = useT();
  const inK = io(t, SPLIT_IN, SPLIT_IN + 0.45), outK = io(t, SPLIT_OUT, SPLIT_OUT + 0.5);
  const y = -PANEL_H * (1 - inK) - PANEL_H * outK;
  const scenes: [number, number, React.FC][] = [
    [1.9, 5.25, SceneMenu], [5.25, 11.6, SceneDoc],
    [11.6, 17.96, ScenePrompt], [17.96, 24.12, SceneShot], [24.12, 26.2, SceneChecklist],
  ];
  return (
    <div style={{ position: 'absolute', left: 0, top: y, width: 1080, height: PANEL_H, overflow: 'hidden', background: C.panel,
      borderBottom: `2px solid ${C.orange}` }}>
      {/* subtle grid */}
      <AbsoluteFill style={{ backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`,
        backgroundSize: '60px 60px', opacity: 0.35 }} />
      {scenes.map(([a, b, S], i) => {
        const o = win(t, a, b, 0.14);
        if (t < a - 0.05 || t > b + 0.05) return null;
        return <AbsoluteFill key={i} style={{ opacity: o, transform: `translateY(${(1 - io(t, a, a + 0.3)) * 30}px)` }}><S /></AbsoluteFill>;
      })}
      <Chip n="01" label="Lock the character" at={1.96} end={11.6} />
      <Chip n="02" label="Write the light" at={11.62} end={17.96} />
      <Chip n="03" label="One action per shot" at={17.98} end={24.12} />
    </div>
  );
};

// ---------- captions ----------
type Ph = { a: number; b: number; text: string; hi?: string[] };
const PHRASES: Ph[] = [
  { a: 1.96, b: 2.85, text: 'First fix:' },
  { a: 2.88, b: 3.55, text: 'lock your character', hi: ['lock'] },
  { a: 3.58, b: 5.2, text: 'before you write a single scene.' },
  { a: 5.28, b: 6.5, text: 'One master face,', hi: ['master'] },
  { a: 6.56, b: 7.8, text: 'one sheet of angles.', hi: ['angles.'] },
  { a: 7.86, b: 9.05, text: 'Every shot gets that sheet' },
  { a: 9.08, b: 9.9, text: 'as a reference,', hi: ['reference,'] },
  { a: 9.94, b: 11.5, text: 'so the face never changes.', hi: ['never'] },
  { a: 11.62, b: 12.25, text: 'Second:' },
  { a: 12.3, b: 12.98, text: 'stop writing' },
  { a: 13.02, b: 14.05, text: '“make it cinematic.”', hi: ['cinematic.”'] },
  { a: 14.1, b: 14.9, text: 'Write the light.', hi: ['light.'] },
  { a: 14.96, b: 16.0, text: 'Where it comes from,' },
  { a: 16.04, b: 16.8, text: 'what colour,', hi: ['colour,'] },
  { a: 16.84, b: 17.9, text: 'how hard.', hi: ['hard.'] },
  { a: 17.98, b: 18.55, text: 'Third:' },
  { a: 18.6, b: 19.95, text: 'one action per shot.', hi: ['one'] },
  { a: 20.0, b: 21.05, text: 'The bottle talks,', hi: ['talks,'] },
  { a: 21.12, b: 22.55, text: 'or the bottle spins.', hi: ['spins.'] },
  { a: 22.62, b: 23.02, text: 'Never both' , hi: ['Never'] },
  { a: 23.06, b: 24.1, text: 'in eight seconds.' },
  { a: 24.16, b: 25.5, text: 'Oh, one more thing.' },
];

const Caption: React.FC<{ p: Ph; y: number }> = ({ p, y }) => {
  const { t } = useT();
  const k = io(t, p.a, p.a + 0.14);
  const o = 1 - io(t, p.b - 0.06, p.b + 0.02);
  return (
    <div style={{ position: 'absolute', left: 40, right: 40, top: y, textAlign: 'center', opacity: Math.min(k, o),
      transform: `translateY(${(1 - k) * 18}px)`, fontFamily: SERIF, fontStyle: 'italic', fontSize: 82, lineHeight: 1.05,
      color: C.cream, textShadow: '0 4px 28px rgba(0,0,0,0.85), 0 2px 6px rgba(0,0,0,0.9)' }}>
      {p.text.split(' ').map((w, i) => (
        <span key={i} style={{ color: p.hi?.includes(w) ? C.orange : C.cream }}>{w}{' '}</span>
      ))}
    </div>
  );
};

const Captions: React.FC = () => {
  const { t } = useT();
  const p = PHRASES.find((x) => t >= x.a - 0.02 && t < x.b + 0.04);
  if (!p) return null;
  const y = t > 24.1 ? 1500 : PANEL_H + 34;
  return <Caption key={p.a} p={p} y={y} />;
};

// ---------- hook + reveal typography ----------
const Hook: React.FC = () => {
  const { t, fr, fps } = useT();
  const a = sp(fr, fps, 0.05), w = sp(fr, fps, 1.22, { damping: 10, stiffness: 220, mass: 0.6 });
  const out = 1 - io(t, 1.8, 2.0);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1290, textAlign: 'center' }}>
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: 64, color: C.cream, letterSpacing: -1.5, opacity: a,
          transform: `translateY(${(1 - a) * 30}px)`, textShadow: '0 4px 30px rgba(0,0,0,0.8)' }}>You're making AI ads</div>
        <div style={{ display: 'inline-block', position: 'relative', marginTop: 6, transform: `scale(${0.4 + 0.6 * w}) rotate(${-4 * w}deg)`, opacity: Math.min(1, w * 2) }}>
          <span style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 210, color: C.orange, lineHeight: 1, textShadow: '0 8px 40px rgba(0,0,0,0.7)' }}>wrong.</span>
          <div style={{ position: 'absolute', left: 10, right: 10, bottom: 18, height: 10, background: C.orange, borderRadius: 5,
            transform: `scaleX(${io(t, 1.4, 1.75)})`, transformOrigin: 'left' }} />
        </div>
      </div>
    </AbsoluteFill>
  );
};

const Reveal: React.FC = () => {
  const { t, fr, fps } = useT();
  if (t < 25.5 || t > AROLL_END + 0.1) return null;
  const a = sp(fr, fps, 25.62, { damping: 14, stiffness: 120, mass: 0.8 });
  const b = io(t, 26.9, 27.15), c = io(t, 27.72, 27.95);
  const rec = Math.floor(t * 2) % 2 === 0 ? 1 : 0.25;
  const out = 1 - io(t, AROLL_END - 0.15, AROLL_END);
  return (
    <AbsoluteFill style={{ opacity: out }}>
      <div style={{ position: 'absolute', left: 56, top: 90, display: 'flex', alignItems: 'center', gap: 14, opacity: io(t, 25.65, 25.9),
        fontFamily: MONO, fontSize: 24, letterSpacing: 3, color: C.cream, background: 'rgba(14,13,12,0.6)', padding: '10px 18px', borderRadius: 10,
        border: `1px solid ${C.line}` }}>
        <div style={{ width: 14, height: 14, borderRadius: 7, background: C.red, opacity: rec }} /> AI AVATAR · DIGITAL TWIN
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1240, textAlign: 'center' }}>
        <div style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 168, color: C.cream, lineHeight: 0.95, opacity: a,
          transform: `translateY(${(1 - a) * 50}px)`, textShadow: '0 8px 50px rgba(0,0,0,0.85)' }}>
          I'm <span style={{ color: C.orange }}>not</span> Afaq.
        </div>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 54, color: C.cream, marginTop: 34, letterSpacing: -1, opacity: b,
          transform: `translateY(${(1 - b) * 20}px)`, textShadow: '0 4px 30px rgba(0,0,0,0.9)' }}>I'm the AI he built</div>
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 54, color: C.orange, letterSpacing: -1, opacity: c,
          transform: `translateY(${(1 - c) * 20}px)`, textShadow: '0 4px 30px rgba(0,0,0,0.9)' }}>with these exact rules.</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- end card ----------
const EndCard: React.FC = () => {
  const { t, fr, fps } = useT();
  const s = AROLL_END;
  const k = sp(fr, fps, s + 0.05), n = io(t, s + 0.25, s + 0.55), l = io(t, s + 0.45, s + 0.75), cta = sp(fr, fps, s + 0.7);
  return (
    <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 50% 38%, #3a2419 0%, #1a120e 55%, #0b0908 100%)', opacity: io(t, s - 0.05, s + 0.2) }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 520, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ width: 300, height: 300, borderRadius: 150, overflow: 'hidden', border: `4px solid ${C.orange}`, transform: `scale(${k})`,
          boxShadow: '0 30px 70px rgba(0,0,0,0.6)' }}>
          <Img src={f('profile.jpg')} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </div>
        <div style={{ fontFamily: SERIF, fontStyle: 'italic', fontSize: 104, color: C.cream, marginTop: 50, opacity: n, transform: `translateY(${(1 - n) * 20}px)` }}>Hafiz Afaq Nasir</div>
        <div style={{ fontFamily: MONO, fontSize: 28, letterSpacing: 3, color: C.dim, marginTop: 18, opacity: l, textAlign: 'center', lineHeight: 1.6 }}>
          AI VIDEO ADS · AI UGC<br />SAME FACE IN EVERY SHOT
        </div>
        <div style={{ marginTop: 70, transform: `scale(${cta})`, fontFamily: SANS, fontWeight: 800, fontSize: 48, color: '#120f0c', background: C.orange,
          padding: '22px 52px', borderRadius: 60 }}>Comment “AD”</div>
        <div style={{ fontFamily: SANS, fontSize: 30, color: C.dim, marginTop: 22, opacity: io(t, s + 1.0, s + 1.3) }}>I'll send you the full guide.</div>
      </div>
    </AbsoluteFill>
  );
};

const EndGate: React.FC = () => { const { t } = useT(); return t >= AROLL_END - 0.1 ? <EndCard /> : null; };

// ---------- grain ----------
const Grain: React.FC = () => {
  const { fr } = useT();
  const x = ((fr * 73) % 97) - 48, y = ((fr * 41) % 89) - 44;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none', opacity: 0.06, mixBlendMode: 'overlay', overflow: 'hidden' }}>
      <Img src={f('grain.png')} style={{ position: 'absolute', left: -60 + x, top: -60 + y, width: 1200, height: 2040, imageRendering: 'pixelated' }} />
    </AbsoluteFill>
  );
};

export const AfaqReel: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <ARoll />
    <TopPanel />
    <Hook />
    <Captions />
    <Reveal />
    <EndGate />
    <Grain />
  </AbsoluteFill>
);
