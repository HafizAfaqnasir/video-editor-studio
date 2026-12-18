// Ocean Mall Reel B "Nothing To Wear" - Flow footage (Omni 1.2 Flash) + typography, checklist motion graphic, end card.
// Edit list comes from reelB_edit.json, written by work/ocean_mall/reelB_wedding/edit_b.py.
import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill, continueRender, delayRender, Easing, Img, interpolate, OffthreadVideo, Sequence,
  spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import edit from './reelB_edit.json';

export const TOTAL = edit.total;
const FPS = edit.fps;
const C = { red: '#E3262B', yellow: '#FFC928', green: '#79BC43', charcoal: '#222222', cream: '#F6EFE5', gold: '#C9A24A' };
const SAFE = { top: 270, bottom: 1920 - 675, left: 72, right: 1080 - 160 };

const seg = (id: string) => edit.segs.find((s) => s.id === id)!;
const at = (id: string, sec: number) => seg(id).from + Math.round(sec * FPS);
const segEnd = (id: string) => seg(id).from + seg(id).frames;
const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.22, 1, 0.36, 1) });

// cue times shared with mix_b.py (seconds on the reel timeline)
export const CUES = {
  hook1: 2, hook2: 10,
  keys: at('s2_rescue', 2.55),
  planB: at('s2_rescue', 2.75),
  ticks: [at('s3_boutique', 1.9), at('s4_heels', 1.55), at('s5_jhumka', 1.0), at('s6_salon', 2.4)],
  ready: at('s6_salon', 3.3),
  flash1: seg('s3_boutique').from,
  flash2: seg('s7_entry').from,
  whisper: at('s8_phuppo', 1.6),
  reply: at('s8_phuppo', 4.55),
  end: edit.end.from,
};

// ---------- fonts ----------
let fontsLoaded: Promise<void> | null = null;
const loadFonts = () => {
  if (!fontsLoaded) {
    const faces = [
      new FontFace('OMSerif', `url(${staticFile('ocean/BodoniModa-Regular.ttf')})`),
      new FontFace('OMSerifI', `url(${staticFile('ocean/BodoniModa-Italic.ttf')})`),
      new FontFace('OMSans', `url(${staticFile('ocean/seguisb.ttf')})`),
      new FontFace('OMSansB', `url(${staticFile('ocean/segoeuib.ttf')})`),
    ];
    fontsLoaded = Promise.all(faces.map((f) => f.load())).then((l) => l.forEach((f) => (document as any).fonts.add(f)));
  }
  return fontsLoaded;
};

const shadow = '0 4px 26px rgba(0,0,0,0.6), 0 1px 3px rgba(0,0,0,0.4)';

// top-of-frame gradient so white type always reads, faded with the type
const TopShade: React.FC<{ o: number }> = ({ o }) => (
  <AbsoluteFill style={{ opacity: o, background: 'linear-gradient(180deg,rgba(10,6,2,0.62) 0%,rgba(10,6,2,0.3) 26%,rgba(0,0,0,0) 42%)' }} />
);

// ---------- 1. hook ----------
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const l1 = ease(frame, CUES.hook1, CUES.hook1 + 10), l2 = ease(frame, CUES.hook2, CUES.hook2 + 12);
  const out = ease(frame, segEnd('s1_bedroom') - 8, segEnd('s1_bedroom'));
  if (frame >= segEnd('s1_bedroom')) return null;
  // counter chip: 47 kurtas vs 0 wearable, lands after the hook
  const c = ease(frame, at('s1_bedroom', 1.6), at('s1_bedroom', 2.1));
  const n = Math.round(interpolate(frame, [at('s1_bedroom', 1.6), at('s1_bedroom', 2.4)], [0, 47], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));
  const zero = ease(frame, at('s1_bedroom', 2.7), at('s1_bedroom', 3.0));
  return (
    <AbsoluteFill style={{ opacity: 1 - out }}>
      <TopShade o={1} />
      <div style={{ position: 'absolute', left: SAFE.left, right: 1080 - SAFE.right, top: SAFE.top + 10, color: '#fff', textShadow: shadow }}>
        <div style={{ fontFamily: 'OMSansB', fontSize: 34, letterSpacing: 6, color: C.yellow, opacity: l1, transform: `translateY(${(1 - l1) * 16}px)` }}>
          MEHNDI IS TOMORROW
        </div>
        <div style={{ fontFamily: 'OMSerifI', fontSize: 96, lineHeight: 1.02, marginTop: 14, opacity: l2, transform: `translateY(${(1 - l2) * 26}px)` }}>
          I have nothing<br />to wear.
        </div>
      </div>
      <div style={{
        position: 'absolute', left: SAFE.left, top: SAFE.bottom - 150, opacity: c, transform: `translateY(${(1 - c) * 30}px)`,
        display: 'flex', gap: 14,
      }}>
        {[{ k: 'Kurtas owned', v: String(n), col: C.charcoal }, { k: 'Wearable', v: '0', col: C.red }].map((x, i) => (
          <div key={x.k} style={{
            background: 'rgba(246,239,229,0.96)', borderRadius: 22, padding: '14px 26px', boxShadow: '0 18px 40px rgba(0,0,0,0.35)',
            opacity: i ? zero : 1, transform: i ? `scale(${0.8 + 0.2 * zero})` : 'none',
          }}>
            <div style={{ fontFamily: 'OMSans', fontSize: 24, color: '#6b6258', letterSpacing: 1 }}>{x.k}</div>
            <div style={{ fontFamily: 'OMSerif', fontSize: 64, lineHeight: 1, color: x.col }}>{x.v}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// ---------- 2. Plan B ----------
const PlanB: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = CUES.planB;
  if (frame < s - 2 || frame >= segEnd('s2_rescue')) return null;
  const a = ease(frame, s, s + 8);
  const box = spring({ frame: frame - s - 6, fps, config: { damping: 13, stiffness: 200, mass: 0.7 } });
  const out = ease(frame, segEnd('s2_rescue') - 5, segEnd('s2_rescue'));
  return (
    <div style={{ position: 'absolute', left: SAFE.left, right: 1080 - SAFE.right, top: SAFE.bottom - 250, opacity: 1 - out }}>
      <div style={{ fontFamily: 'OMSerifI', fontSize: 76, color: '#fff', textShadow: shadow, opacity: a, transform: `translateY(${(1 - a) * 20}px)` }}>Plan B:</div>
      <div style={{
        display: 'inline-block', marginTop: 10, background: C.yellow, color: C.charcoal, fontFamily: 'OMSerif', fontSize: 104, lineHeight: 1.1,
        padding: '4px 26px 10px', borderRadius: 14, boxShadow: '0 16px 40px rgba(0,0,0,0.35)',
        transform: `scale(${0.6 + 0.4 * box}) rotate(${(1 - box) * -4}deg)`, transformOrigin: 'left center', opacity: Math.min(1, box * 1.5),
      }}>Ocean Mall.</div>
    </div>
  );
};

// ---------- 3-6. checklist ----------
const ITEMS = ['Outfit', 'Shoes', 'Jewellery', 'Salon'];
const Tick: React.FC<{ p: number }> = ({ p }) => (
  <div style={{
    width: 46, height: 46, borderRadius: 23, flexShrink: 0,
    background: p > 0 ? C.green : 'transparent', border: `3px solid ${p > 0 ? C.green : 'rgba(34,34,34,0.35)'}`,
    transform: `scale(${p > 0 ? 0.7 + 0.3 * p + 0.15 * Math.sin(p * Math.PI) : 1})`, display: 'flex', alignItems: 'center', justifyContent: 'center',
  }}>
    <svg width="26" height="26" viewBox="0 0 26 26">
      <path d="M5 13.5 L10.5 19 L21 7.5" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"
        strokeDasharray="30" strokeDashoffset={30 * (1 - p)} />
    </svg>
  </div>
);
const Checklist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const a = seg('s3_boutique').from, z = segEnd('s6_salon');
  if (frame < a || frame >= z) return null;
  const inn = spring({ frame: frame - a - 3, fps, config: { damping: 18, stiffness: 150 } });
  const out = ease(frame, z - 6, z);
  const ready = spring({ frame: frame - CUES.ready, fps, config: { damping: 10, stiffness: 180, mass: 0.8 } });
  return (
    <div style={{
      position: 'absolute', left: SAFE.left, top: SAFE.top - 10, width: 390, opacity: inn * (1 - out),
      transform: `translateX(${(1 - inn) * -60}px)`,
    }}>
      <div style={{ background: 'rgba(246,239,229,0.95)', borderRadius: 26, padding: '18px 26px 14px', boxShadow: '0 24px 60px rgba(0,0,0,0.38)', position: 'relative' }}>
        <div style={{ fontFamily: 'OMSansB', fontSize: 22, letterSpacing: 4, color: C.red }}>MEHNDI CHECKLIST</div>
        <div style={{ display: 'flex', gap: 8, margin: '10px 0 8px' }}>
          {[C.red, C.yellow, C.green].map((c) => <div key={c} style={{ width: 44, height: 6, borderRadius: 3, background: c }} />)}
        </div>
        {ITEMS.map((it, i) => {
          const t = CUES.ticks[i];
          const p = ease(frame, t, t + 7);
          const strike = ease(frame, t + 3, t + 11);
          const active = frame >= (i ? CUES.ticks[i - 1] + 6 : a) && frame < t + 10;
          return (
            <div key={it} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '5px 0', opacity: p > 0 || active ? 1 : 0.55 }}>
              <Tick p={p} />
              <div style={{ position: 'relative', fontFamily: p > 0 ? 'OMSerifI' : 'OMSerif', fontSize: 42, color: C.charcoal, lineHeight: 1.05 }}>
                {it}
                <div style={{ position: 'absolute', left: 0, top: '56%', height: 4, borderRadius: 2, background: C.red, width: `${strike * 100}%`, opacity: 0.85 }} />
              </div>
            </div>
          );
        })}
        {frame >= CUES.ready - 2 && (
          <div style={{
            position: 'absolute', right: -40, bottom: -36, background: C.red, color: '#fff', fontFamily: 'OMSansB', fontSize: 40, letterSpacing: 6,
            padding: '10px 26px', borderRadius: 12, transform: `rotate(-8deg) scale(${1.8 - 0.8 * ready})`, opacity: Math.min(1, ready * 1.6),
            boxShadow: '0 14px 30px rgba(0,0,0,0.35)', border: '3px solid rgba(255,255,255,0.85)',
          }}>READY.</div>
        )}
      </div>
    </div>
  );
};

// ---------- 7. Mehndi night ----------
const Entry: React.FC = () => {
  const frame = useCurrentFrame();
  const s = seg('s7_entry').from, e = segEnd('s7_entry');
  if (frame < s || frame >= e) return null;
  const a = ease(frame, s + 8, s + 20), b = ease(frame, s + 26, s + 40);
  const out = ease(frame, e - 6, e);
  return (
    <AbsoluteFill style={{ opacity: 1 - out }}>
      <TopShade o={0.9} />
      <div style={{ position: 'absolute', left: SAFE.left, right: 1080 - SAFE.right, top: SAFE.top + 10, color: '#fff', textShadow: shadow }}>
        <div style={{ fontFamily: 'OMSansB', fontSize: 34, letterSpacing: 6, color: C.yellow, opacity: a, transform: `translateY(${(1 - a) * 16}px)` }}>MEHNDI NIGHT</div>
        <div style={{ fontFamily: 'OMSerifI', fontSize: 110, lineHeight: 1.02, marginTop: 10, opacity: b, transform: `translateY(${(1 - b) * 26}px)` }}>
          Heads turned.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- 8. Phuppo ----------
const Whisper: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = seg('s8_phuppo').from, e = segEnd('s8_phuppo');
  if (frame < s || frame >= e) return null;
  const w = ease(frame, CUES.whisper, CUES.whisper + 10);
  const wOut = ease(frame, CUES.reply - 4, CUES.reply + 4);
  const r = spring({ frame: frame - CUES.reply, fps, config: { damping: 13, stiffness: 190, mass: 0.7 } });
  const lab = ease(frame, CUES.reply - 6, CUES.reply + 4);
  const out = ease(frame, e - 8, e);
  return (
    <AbsoluteFill style={{ opacity: 1 - out }}>
      {/* the whisper, set like a hushed aside: italic, small caps label, soft cream pill */}
      <div style={{
        position: 'absolute', left: SAFE.left, top: SAFE.top + 30, opacity: w * (1 - wOut), transform: `translateY(${(1 - w) * 18}px)`,
        background: 'rgba(20,12,8,0.55)', backdropFilter: 'blur(10px)', borderRadius: 26, padding: '18px 30px 20px', border: '1px solid rgba(255,255,255,0.2)',
      }}>
        <div style={{ fontFamily: 'OMSansB', fontSize: 24, letterSpacing: 5, color: C.yellow }}>PHUPPO, WHISPERING</div>
        <div style={{ fontFamily: 'OMSerifI', fontSize: 84, color: '#fff', lineHeight: 1.05, marginTop: 4 }}>"Kahan se liya?"</div>
        <div style={{ fontFamily: 'OMSans', fontSize: 28, color: 'rgba(255,255,255,0.75)', marginTop: 4 }}>(Where did you get it?)</div>
      </div>
      {/* Zara's answer: no words, just the smile - and the brand */}
      <div style={{ position: 'absolute', left: SAFE.left, right: 1080 - SAFE.right, top: SAFE.bottom - 230, textAlign: 'right' }}>
        <div style={{ fontFamily: 'OMSerifI', fontSize: 54, color: '#fff', textShadow: shadow, opacity: lab, transform: `translateY(${(1 - lab) * 14}px)` }}>
          Zara, smiling:
        </div>
        <div style={{
          display: 'inline-block', marginTop: 8, background: C.yellow, color: C.charcoal, fontFamily: 'OMSerif', fontSize: 100, lineHeight: 1.1,
          padding: '4px 26px 10px', borderRadius: 14, boxShadow: '0 16px 40px rgba(0,0,0,0.35)', opacity: Math.min(1, r * 1.5),
          transform: `scale(${0.6 + 0.4 * r}) rotate(${(1 - r) * 4}deg)`, transformOrigin: 'right center',
        }}>Ocean Mall.</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- end card ----------
const EndCard: React.FC = () => {
  const frame = useCurrentFrame() - 10; // sequence starts 10 frames early for the crossfade
  const { fps } = useVideoConfig();
  const logo = spring({ frame: frame - 2, fps, config: { damping: 30, stiffness: 90 } });
  const r1 = ease(frame, 12, 22), r2 = ease(frame, 18, 30), loc = ease(frame, 30, 42);
  return (
    <AbsoluteFill style={{ background: C.cream, alignItems: 'center' }}>
      <Img src={staticFile('ocean/ocean_mall_logo_2400.png')} style={{
        width: 620, marginTop: 470, opacity: logo, transform: `scale(${0.93 + 0.07 * logo})`,
      }} />
      <div style={{ textAlign: 'center', color: C.charcoal, marginTop: 64 }}>
        <div style={{ fontFamily: 'OMSerif', fontSize: 96, lineHeight: 1.1, opacity: r1, transform: `translateY(${(1 - r1) * 20}px)` }}>Wedding ready.</div>
        <div style={{ fontFamily: 'OMSerifI', fontSize: 56, lineHeight: 1.2, marginTop: 8, color: '#5a5048', opacity: r2, transform: `translateY(${(1 - r2) * 20}px)` }}>
          Where Karachi comes together.
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 34 }}>
          {[C.red, C.yellow, C.green].map((c, i) => (
            <div key={c} style={{ width: 90 * ease(frame, 24 + i * 3, 36 + i * 3), height: 10, borderRadius: 5, background: c }} />
          ))}
        </div>
        <div style={{ fontFamily: 'OMSansB', fontSize: 36, letterSpacing: 3, marginTop: 26, opacity: loc }}>CLIFTON, KARACHI</div>
      </div>
    </AbsoluteFill>
  );
};

// slow push on every shot so stills never feel static (1.00 -> 1.035), a touch faster on the montage
const PUSH: Record<string, number> = { s4_heels: 0.05, s5_jhumka: 0.045, s8_phuppo: 0.03 };

export const NothingToWear: React.FC = () => {
  const frame = useCurrentFrame();
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => { loadFonts().then(() => continueRender(h)); }, [h]);
  const flash = (t: number) => interpolate(frame, [t - 4, t, t + 6], [0, 0.85, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const fl = Math.max(flash(CUES.flash1), flash(CUES.flash2));
  const toCream = interpolate(frame, [edit.end.from - 10, edit.end.from], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {edit.segs.map((s) => (
        <Sequence key={s.id} from={s.from} durationInFrames={s.frames} layout="none">
          <Shot id={s.id} frames={s.frames} />
        </Sequence>
      ))}
      <Hook />
      <PlanB />
      <Checklist />
      <Entry />
      <Whisper />
      <AbsoluteFill style={{ background: '#fff6e6', opacity: fl, pointerEvents: 'none' }} />
      <Sequence from={edit.end.from - 10} layout="none">
        <AbsoluteFill style={{ opacity: toCream }}><EndCard /></AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};

const Shot: React.FC<{ id: string; frames: number }> = ({ id, frames }) => {
  const f = useCurrentFrame();
  const k = PUSH[id] ?? 0.035;
  const z = 1 + k * (f / frames);
  return (
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      <OffthreadVideo src={staticFile(`ocean/reelB/${id}.mp4`)} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
    </AbsoluteFill>
  );
};
