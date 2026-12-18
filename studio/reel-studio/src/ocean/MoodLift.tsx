// Ocean Mall Reel B "The Mood Lift" - one lift, the family's mood changes at every floor.
// AI shots (Flow, 9:16) + real Ocean Mall photo flashes when the doors open + amber LED mood display + cream end card.
// Shots: set SHOTS[i].video to 'ocean/moodlift/clipN.mp4' once the Omni clips are downloaded; until then the stills play.
import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill, continueRender, delayRender, Easing, Img, interpolate, OffthreadVideo, Sequence,
  spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';

const C = { red: '#E3262B', yellow: '#FFC928', green: '#79BC43', charcoal: '#222222', cream: '#F6EFE5', amber: '#FFB21A' };
const SAFE = { top: 270, bottom: 1920 - 675, left: 72, right: 1080 - 160 };
const FPS = 30;

const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.22, 1, 0.36, 1) });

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

// ---------- timeline (frames @30) ----------
const OPEN = 20;          // real tower establishing shot
const FIRST = 48;         // shot 1, doors closed (BORED)
const FLASH = 12;         // real floor photo when the doors open
const SHOT = 51;          // AI family reaction per floor
const DOOR = 6;           // steel doors close / open
const END = 60;           // cream end card

type Shot = { still: string; video?: string; floor: string; mood: string; time: string; dir: 'up' | 'down' | 'none'; real?: string; place?: string };
const SHOTS: Shot[] = [
  { still: 'f1', floor: 'G', mood: 'BORED', time: '4:00 PM', dir: 'none' },
  { still: 'f2', video: 'ocean/moodlift/s2', floor: 'LG', mood: 'HYPER', time: '4:20 PM', dir: 'down', real: 'real_LG', place: 'Ocean Market' },
  { still: 'f3', video: 'ocean/moodlift/s3', floor: '3', mood: 'SHOPPING', time: '5:45 PM', dir: 'up', real: 'real_L3', place: 'Fashion Floor' },
  { still: 'f4', video: 'ocean/moodlift/s4', floor: '4', mood: 'FULL', time: '7:30 PM', dir: 'up', real: 'real_L4', place: 'Food Court' },
  { still: 'f5', floor: '5', mood: 'UNSTOPPABLE', time: '9:10 PM', dir: 'up', real: 'real_L5', place: 'Super Space' },
  { still: 'f6', floor: 'B1', mood: 'ZZZ', time: '11:30 PM', dir: 'down', real: 'real_B1', place: 'Parking' },
];

type Block = { kind: 'open' | 'shot' | 'flash' | 'end'; i: number; from: number; len: number };
const BLOCKS: Block[] = (() => {
  const b: Block[] = [];
  let t = 0;
  b.push({ kind: 'open', i: -1, from: t, len: OPEN }); t += OPEN;
  b.push({ kind: 'shot', i: 0, from: t, len: FIRST }); t += FIRST;
  for (let i = 1; i < SHOTS.length; i++) {
    b.push({ kind: 'flash', i, from: t, len: FLASH }); t += FLASH;
    b.push({ kind: 'shot', i, from: t, len: SHOT }); t += SHOT;
  }
  b.push({ kind: 'end', i: -1, from: t, len: END }); t += END;
  return b;
})();
export const TOTAL = BLOCKS[BLOCKS.length - 1].from + END;
const END_FROM = BLOCKS[BLOCKS.length - 1].from;

// which floor/mood the display shows at a frame (switches as the doors open on the new floor)
const displayAt = (frame: number) => {
  let idx = 0, since = 0;
  BLOCKS.forEach((b) => {
    if ((b.kind === 'flash' || (b.kind === 'shot' && b.i === 0)) && frame >= b.from) { idx = b.i; since = b.from; }
  });
  // travelling: between the doors closing on shot i and the next flash, arrow blinks
  const nextFlash = BLOCKS.find((b) => b.kind === 'flash' && b.from > frame);
  const travelling = !!nextFlash && frame >= nextFlash.from - DOOR;
  return { idx, since, travelling, next: nextFlash?.i };
};

// ---------- pieces ----------
const Photo: React.FC<{ src: string; from: number; len: number; z0: number; z1: number; video?: string }> = ({ src, len, z0, z1, video }) => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, len], [z0, z1], { extrapolateRight: 'clamp', easing: Easing.out(Easing.quad) });
  return (
    <AbsoluteFill style={{ transform: `scale(${z})` }}>
      {video
        ? <Img src={staticFile(`${video}/${String(Math.min(52, f + 1)).padStart(3, '0')}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        : <Img src={staticFile(`ocean/moodlift/${src}.jpg`)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />}
    </AbsoluteFill>
  );
};

// brushed-steel lift doors: p = 0 open (off screen), 1 closed
const steel = 'repeating-linear-gradient(90deg, rgba(255,255,255,0.06) 0 2px, rgba(0,0,0,0.05) 2px 5px), linear-gradient(90deg,#8d9399 0%,#c9ced3 35%,#9aa0a6 60%,#d4d8dc 85%,#a3a9ae 100%)';
const Doors: React.FC<{ p: number }> = ({ p }) => {
  if (p <= 0) return null;
  const w = 540 * p;
  return (
    <AbsoluteFill style={{ pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: w, background: steel, boxShadow: 'inset -3px 0 0 rgba(0,0,0,0.35)' }} />
      <div style={{ position: 'absolute', right: 0, top: 0, bottom: 0, width: w, background: steel, boxShadow: 'inset 3px 0 0 rgba(0,0,0,0.35)' }} />
    </AbsoluteFill>
  );
};

// amber LED dot-matrix text
const Led: React.FC<{ children: React.ReactNode; size: number; dim?: number; style?: React.CSSProperties }> = ({ children, size, dim = 1, style }) => (
  <div style={{ position: 'relative', filter: `drop-shadow(0 0 ${size * 0.18}px rgba(255,170,30,${0.75 * dim}))`, ...style }}>
    <div style={{
      fontFamily: 'OMSansB', fontSize: size, lineHeight: 1, letterSpacing: size * 0.06, color: C.amber, opacity: dim, whiteSpace: 'nowrap',
      WebkitMaskImage: 'radial-gradient(circle, #000 58%, transparent 64%)', WebkitMaskSize: `${Math.max(5, size / 11)}px ${Math.max(5, size / 11)}px`,
    }}>{children}</div>
  </div>
);

const Arrow: React.FC<{ dir: 'up' | 'down' | 'none'; on: boolean }> = ({ dir, on }) => {
  if (dir === 'none') return <div style={{ width: 44 }} />;
  return (
    <Led size={58} dim={on ? 1 : 0.18}><span style={{ display: 'inline-block', transform: dir === 'down' ? 'rotate(180deg)' : 'none' }}>▲</span></Led>
  );
};

const Display: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < OPEN || frame >= END_FROM) return null;
  const d = displayAt(frame);
  const s = SHOTS[d.idx];
  const inn = spring({ frame: frame - OPEN, fps, config: { damping: 18, stiffness: 160 } });
  const roll = ease(frame, d.since, d.since + 7); // mood word rolls in
  const blink = d.travelling ? Math.floor(frame / 3) % 2 === 0 : true;
  const dir = d.travelling && d.next !== undefined ? SHOTS[d.next].dir : s.dir;
  return (
    <div style={{
      position: 'absolute', left: '50%', top: SAFE.top + 20, transform: `translateX(-50%) translateY(${(1 - inn) * -40}px)`, opacity: inn,
      background: 'linear-gradient(180deg,#0d0d0d,#050505)', borderRadius: 26, padding: '22px 38px 18px',
      border: '4px solid #2b2b2b', boxShadow: '0 0 0 3px #9aa0a6, 0 24px 60px rgba(0,0,0,0.55), inset 0 0 40px rgba(255,140,0,0.08)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', minWidth: 560,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 26 }}>
        <Arrow dir={dir} on={blink} />
        <Led size={96}>{s.floor}</Led>
        <div style={{ width: 4, height: 84, background: '#2a1a00', borderRadius: 2 }} />
        <div style={{ overflow: 'hidden', height: 100, display: 'flex', alignItems: 'center' }}>
          <div style={{ transform: `translateY(${(1 - roll) * 100}px)` }}>
            <Led size={s.mood.length > 8 ? 70 : 92}>{s.mood}</Led>
          </div>
        </div>
      </div>
      <Led size={30} dim={0.75} style={{ marginTop: 12 }}>{s.time}</Led>
    </div>
  );
};

// real floor flash label: red floor badge + place name
const FloorLabel: React.FC<{ s: Shot }> = ({ s }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: f - 2, fps, config: { damping: 13, stiffness: 240, mass: 0.6 } });
  const t = ease(f, 4, 9);
  return (
    <div style={{ position: 'absolute', left: SAFE.left, bottom: 1920 - SAFE.bottom + 30, display: 'flex', alignItems: 'center', gap: 26 }}>
      <div style={{
        minWidth: 150, height: 150, padding: '0 22px', borderRadius: 30, background: C.red, color: '#fff', fontFamily: 'OMSansB', fontSize: 96,
        display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${pop})`, boxShadow: '0 18px 40px rgba(0,0,0,0.4)',
      }}>{s.floor}</div>
      <div style={{
        fontFamily: 'OMSerifI', fontSize: 64, color: '#fff', textShadow: '0 4px 24px rgba(0,0,0,0.7)', opacity: t,
        transform: `translateX(${(1 - t) * -24}px)`, maxWidth: 520, lineHeight: 1.05,
      }}>{s.place}</div>
    </div>
  );
};

const Opener: React.FC = () => {
  const f = useCurrentFrame();
  const a = ease(f, 3, 11);
  return (
    <AbsoluteFill>
      <Photo src="real_open" from={0} len={OPEN} z0={1.12} z1={1.03} />
      <AbsoluteFill style={{ background: 'linear-gradient(180deg,rgba(0,0,0,0) 55%,rgba(0,0,0,0.55) 100%)' }} />
      <div style={{ position: 'absolute', left: SAFE.left, bottom: 1920 - SAFE.bottom + 30, color: '#fff', textShadow: '0 4px 24px rgba(0,0,0,0.7)', opacity: a, transform: `translateY(${(1 - a) * 20}px)` }}>
        <div style={{ fontFamily: 'OMSansB', fontSize: 34, letterSpacing: 4 }}>OCEAN MALL · CLIFTON</div>
        <div style={{ fontFamily: 'OMSerifI', fontSize: 78 }}>Sunday, 4:00 PM</div>
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const logo = spring({ frame: f - 6, fps, config: { damping: 30, stiffness: 90 } });
  const r1 = ease(f, 10, 20), r2 = ease(f, 17, 27), bars = ease(f, 24, 36), sub = ease(f, 30, 40);
  return (
    <AbsoluteFill style={{ background: C.cream, alignItems: 'center' }}>
      <Img src={staticFile('ocean/ocean_mall_logo_2400.png')} style={{ width: 600, marginTop: 430, opacity: logo, transform: `scale(${0.93 + 0.07 * logo})` }} />
      <div style={{ textAlign: 'center', color: C.charcoal, marginTop: 64 }}>
        <div style={{ fontFamily: 'OMSerif', fontSize: 92, lineHeight: 1.1, opacity: r1, transform: `translateY(${(1 - r1) * 20}px)` }}>One lift.</div>
        <div style={{ fontFamily: 'OMSerifI', fontSize: 92, lineHeight: 1.1, opacity: r2, transform: `translateY(${(1 - r2) * 20}px)` }}>Every mood.</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 34 }}>
          {[C.red, C.yellow, C.green].map((c, i) => (
            <div key={c} style={{ width: 90 * ease(f, 24 + i * 3, 36 + i * 3), height: 10, borderRadius: 5, background: c, opacity: bars }} />
          ))}
        </div>
        <div style={{ fontFamily: 'OMSans', fontSize: 38, marginTop: 28, opacity: sub }}>Where Karachi comes together.</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- main ----------
export const MoodLift: React.FC = () => {
  const frame = useCurrentFrame();
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => { loadFonts().then(() => continueRender(h)); }, [h]);

  // doors: close over the last DOOR frames of every shot that is followed by a flash, open over the first DOOR frames of the flash
  let doorP = 0;
  BLOCKS.forEach((b) => {
    if (b.kind === 'flash') {
      doorP = Math.max(doorP,
        interpolate(frame, [b.from - DOOR, b.from - 1], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad) })
        * (frame < b.from ? 1 : 0),
        frame >= b.from ? 1 - ease(frame, b.from, b.from + DOOR) : 0);
    }
  });
  // warm flash as the doors part
  const glow = BLOCKS.filter((b) => b.kind === 'flash').reduce((g, b) =>
    Math.max(g, interpolate(frame, [b.from, b.from + 2, b.from + 6], [0, 0.55, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })), 0);
  const toCream = interpolate(frame, [END_FROM - 8, END_FROM], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ background: '#000' }}>
      {BLOCKS.map((b, k) => (
        <Sequence key={k} from={b.from} durationInFrames={b.len} layout="none">
          {b.kind === 'open' && <Opener />}
          {b.kind === 'shot' && <Photo src={SHOTS[b.i].still} video={SHOTS[b.i].video} from={0} len={b.len} z0={1.0} z1={1.045} />}
          {b.kind === 'flash' && (
            <AbsoluteFill>
              <Photo src={SHOTS[b.i].real!} from={0} len={b.len} z0={1.16} z1={1.04} />
              <AbsoluteFill style={{ background: 'linear-gradient(180deg,rgba(0,0,0,0) 50%,rgba(0,0,0,0.6) 100%)' }} />
              <FloorLabel s={SHOTS[b.i]} />
            </AbsoluteFill>
          )}
        </Sequence>
      ))}
      <Doors p={doorP} />
      <AbsoluteFill style={{ background: '#fff4dc', opacity: glow, pointerEvents: 'none' }} />
      <Display />
      <Sequence from={END_FROM - 8} layout="none">
        <AbsoluteFill style={{ opacity: toCream }}><Sequence from={8} layout="none"><EndCard /></Sequence></AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
