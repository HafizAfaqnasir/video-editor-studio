// Ocean Mall Reel A v2 "Sunday plans?" - realistic Flow footage + chat-thread overlay + end card.
// Edit list (segment lengths) comes from reelA_edit.json, written by work/ocean_mall/reelA/edit_v2.py.
import React, { useEffect, useState } from 'react';
import {
  AbsoluteFill, continueRender, delayRender, Easing, Img, interpolate, OffthreadVideo, Sequence,
  spring, staticFile, useCurrentFrame, useVideoConfig,
} from 'remotion';
import edit from './reelA_edit.json';

export const TOTAL = edit.total;
const FPS = edit.fps;
const C = { red: '#E3262B', yellow: '#FFC928', green: '#79BC43', charcoal: '#222222', cream: '#F6EFE5', gold: '#B8893B' };
const SAFE = { top: 270, bottom: 1920 - 675, left: 72, right: 1080 - 160 };

const seg = (id: string) => edit.segs.find((s) => s.id === id)!;
const at = (id: string, sec: number) => seg(id).from + Math.round(sec * FPS);
const ease = (f: number, a: number, b: number) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.22, 1, 0.36, 1) });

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

// ---------- cast ----------
type Who = 'Beta' | 'Ammi' | 'Abbu' | 'Bhai' | 'Choti' | 'Dadi';
const CAST: Record<Who, { color: string; text: string }> = {
  Beta: { color: '#3D6FB6', text: '#fff' },
  Ammi: { color: C.red, text: '#fff' },
  Abbu: { color: C.charcoal, text: '#fff' },
  Bhai: { color: C.green, text: '#fff' },
  Choti: { color: C.yellow, text: C.charcoal },
  Dadi: { color: C.gold, text: '#fff' },
};

// chat thread: who, text, frame the message lands, optional typing lead (frames)
type Msg = { who: Who; text?: string; at: number; typing?: number; voice?: boolean };
const THREAD: Msg[] = [
  { who: 'Beta', text: 'So... Sunday plans?', at: at('s1_beta', 2.05), typing: 10 },
  { who: 'Ammi', text: "There's a sale on!", at: at('s2_ammi', 1.25), typing: 9 },
  { who: 'Abbu', text: 'As long as the food is good.', at: at('s3_abbu', 2.05), typing: 34 },
  { who: 'Bhai', text: 'Gaming. Non-negotiable.', at: at('s4_bhai', 0.85), typing: 8 },
  { who: 'Choti', text: 'SWINGS!!!', at: at('s5_choti', 1.0), typing: 6 },
  { who: 'Dadi', voice: true, at: at('s7_voice', 1.3) },
  { who: 'Ammi', text: 'Done.', at: at('s8_family', 0.15) },
  { who: 'Bhai', text: "Fine. I'm in.", at: at('s8_family', 0.5) },
  { who: 'Choti', text: 'YAAAY', at: at('s8_family', 0.82) },
  { who: 'Abbu', text: 'Getting the car.', at: at('s8_family', 1.15) },
];
export const THREAD_TIMES = THREAD.map((m) => ({ who: m.who, at: m.at, typing: m.typing ?? 0, voice: !!m.voice }));
const THREAD_OUT = at('s8_family', 2.35); // thread clears as the door opens
const CHAOS_IN = seg('c1').from;
const CHAOS_OUT = seg('s6_dadi').from;

const Avatar: React.FC<{ who: Who; size?: number }> = ({ who, size = 66 }) => (
  <div style={{
    width: size, height: size, borderRadius: size / 2, background: CAST[who].color, color: CAST[who].text, flexShrink: 0,
    fontFamily: 'OMSansB', fontSize: size * 0.46, display: 'flex', alignItems: 'center', justifyContent: 'center',
    boxShadow: 'inset 0 0 0 3px rgba(255,255,255,0.55)',
  }}>{who[0]}</div>
);

const Dots: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ display: 'flex', gap: 10, padding: '6px 4px' }}>
    {[0, 1, 2].map((i) => (
      <div key={i} style={{
        width: 16, height: 16, borderRadius: 8, background: '#8a8a8a',
        opacity: 0.35 + 0.65 * Math.max(0, Math.sin((frame / FPS) * 9 - i * 0.9)),
      }} />
    ))}
  </div>
);

const Wave: React.FC<{ frame: number; start: number }> = ({ frame, start }) => {
  // voice note: bars light up while Dadi speaks (speech ~0.5-3.3 s into the shot)
  const t = (frame - start) / FPS;
  const prog = interpolate(t, [0.25, 3.05], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const N = 30;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, height: 60 }}>
      {Array.from({ length: N }).map((_, i) => {
        const h = 14 + 40 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6));
        const lit = i / N < prog;
        const live = lit && i / N > prog - 0.12 ? 1 + 0.25 * Math.sin(frame * 1.3 + i) : 1;
        return <div key={i} style={{ width: 8, height: h * live, borderRadius: 4, background: lit ? C.gold : '#c9c1b5' }} />;
      })}
    </div>
  );
};

const Bubble: React.FC<{ m: Msg; frame: number; typing: boolean }> = ({ m, frame, typing }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 20, background: 'rgba(255,255,255,0.965)', borderRadius: 36,
    padding: '18px 34px 18px 18px', boxShadow: '0 22px 50px rgba(0,0,0,0.38), 0 3px 8px rgba(0,0,0,0.18)',
    maxWidth: SAFE.right - SAFE.left, width: 'fit-content',
  }}>
    <Avatar who={m.who} />
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ fontFamily: 'OMSansB', fontSize: 27, color: CAST[m.who].color === C.yellow ? '#B8860B' : CAST[m.who].color, letterSpacing: 0.3 }}>
        {m.who}
      </div>
      {typing ? <Dots frame={frame} /> : m.voice ? (
        <div style={{ display: 'flex', alignItems: 'center', gap: 18, marginTop: 4 }}>
          <div style={{ width: 54, height: 54, borderRadius: 27, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: 0, height: 0, borderTop: '13px solid transparent', borderBottom: '13px solid transparent', borderLeft: '20px solid #fff', marginLeft: 5 }} />
          </div>
          <Wave frame={frame} start={m.at} />
          <div style={{ fontFamily: 'OMSans', fontSize: 30, color: '#7a7a7a' }}>0:03</div>
        </div>
      ) : (
        <div style={{ fontFamily: 'OMSans', fontSize: 46, color: C.charcoal, lineHeight: 1.12, whiteSpace: 'nowrap' }}>{m.text}</div>
      )}
    </div>
  </div>
);

// newest message sits on the safe-area floor; older ones ride up; keep the last 3
const Thread: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame >= CHAOS_IN && frame < CHAOS_OUT) return null; // chaos has its own layer
  const out = ease(frame, THREAD_OUT, THREAD_OUT + 8);
  if (out >= 1) return null;
  // items visible now: landed messages, plus a typing bubble for the next one
  const items: { m: Msg; start: number; typing: boolean }[] = [];
  THREAD.forEach((m) => {
    const tStart = m.at - (m.typing ?? 0);
    if (frame >= m.at) items.push({ m, start: m.at - (m.typing ? 0 : 0), typing: false });
    else if (m.typing && frame >= tStart) items.push({ m, start: tStart, typing: true });
  });
  // after the chaos the old thread is gone: start fresh from Dadi's voice note
  const visible = items.filter((it) => frame < CHAOS_IN || THREAD.indexOf(it.m) >= 5);
  const H = 132, GAP = 18;
  const shown = visible.slice(-4);
  return (
    <AbsoluteFill style={{ opacity: 1 - out }}>
      {shown.map((it, k) => {
        const fromTop = shown.length - 1 - k; // 0 = newest
        const pop = spring({ frame: frame - it.start, fps, config: { damping: 14, stiffness: 190, mass: 0.7 } });
        // smooth ride-up: how many newer items arrived and how far each has settled
        let lift = 0;
        shown.slice(k + 1).forEach((n) => { lift += spring({ frame: frame - n.start, fps, config: { damping: 20, stiffness: 160 } }); });
        const y = SAFE.bottom - H - lift * (H + GAP);
        const fade = fromTop >= 3 ? 1 - ease(frame, shown[k + 3]?.start ?? 0, (shown[k + 3]?.start ?? 0) + 6) : 1;
        const op = Math.min(1, pop * 1.4) * (fromTop >= 3 ? fade : 1) * (fromTop === 2 ? 0.88 : 1);
        return (
          <div key={THREAD.indexOf(it.m) + (it.typing ? 't' : '')} style={{
            position: 'absolute', left: SAFE.left, top: y, opacity: op,
            transform: `translateY(${(1 - pop) * 40}px) scale(${0.86 + 0.14 * pop})`, transformOrigin: 'left bottom',
          }}>
            <Bubble m={it.m} frame={frame} typing={it.typing} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// top bar: group header that stays through the questions
const GroupHeader: React.FC = () => {
  const frame = useCurrentFrame();
  const a = at('s1_beta', 1.55);
  const inn = ease(frame, a, a + 10);
  const out = ease(frame, CHAOS_IN - 4, CHAOS_IN);
  if (inn <= 0 || out >= 1) return null;
  const order: Who[] = ['Dadi', 'Abbu', 'Ammi', 'Beta', 'Bhai', 'Choti'];
  return (
    <div style={{
      position: 'absolute', left: SAFE.left, top: SAFE.top + 10, opacity: inn * (1 - out), transform: `translateY(${(1 - inn) * -30}px)`,
      display: 'flex', alignItems: 'center', gap: 18, background: 'rgba(20,20,20,0.55)', backdropFilter: 'blur(14px)',
      borderRadius: 50, padding: '12px 30px 12px 14px', border: '1px solid rgba(255,255,255,0.18)',
    }}>
      <div style={{ display: 'flex' }}>
        {order.map((w, i) => <div key={w} style={{ marginLeft: i ? -16 : 0 }}><Avatar who={w} size={46} /></div>)}
      </div>
      <div>
        <div style={{ fontFamily: 'OMSansB', fontSize: 34, color: '#fff' }}>The Family</div>
        <div style={{ fontFamily: 'OMSans', fontSize: 24, color: 'rgba(255,255,255,0.7)' }}>6 members</div>
      </div>
    </div>
  );
};

// hook line over the first shot
const Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const l1 = ease(frame, 2, 12), l2 = ease(frame, 8, 18);
  const out = ease(frame, at('s1_beta', 1.35), at('s1_beta', 1.6));
  if (out >= 1) return null;
  const st: React.CSSProperties = { color: '#fff', textShadow: '0 4px 24px rgba(0,0,0,0.65)', lineHeight: 1.08 };
  return (
    <div style={{ position: 'absolute', left: SAFE.left, right: 1080 - SAFE.right, top: SAFE.top + 30, opacity: 1 - out }}>
      <div style={{ ...st, fontFamily: 'OMSerif', fontSize: 80, opacity: l1, transform: `translateY(${(1 - l1) * 24}px)` }}>Every family group</div>
      <div style={{ ...st, fontFamily: 'OMSerifI', fontSize: 80, opacity: l2, transform: `translateY(${(1 - l2) * 24}px)` }}>on a Saturday night:</div>
    </div>
  );
};

// chaos: banner counter + typing pills everywhere + shake
const PILLS: { who: Who; x: number; y: number; d: number }[] = [
  { who: 'Ammi', x: 90, y: 1060, d: 0 }, { who: 'Bhai', x: 420, y: 880, d: 3 }, { who: 'Abbu', x: 140, y: 720, d: 6 },
  { who: 'Choti', x: 470, y: 1130, d: 9 }, { who: 'Beta', x: 300, y: 560, d: 12 }, { who: 'Ammi', x: 520, y: 640, d: 15 },
  { who: 'Bhai', x: 110, y: 930, d: 18 }, { who: 'Choti', x: 380, y: 420, d: 21 }, { who: 'Abbu', x: 560, y: 1000, d: 24 },
  { who: 'Beta', x: 150, y: 470, d: 27 },
];
const Chaos: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  if (frame < CHAOS_IN || frame >= CHAOS_OUT) return null;
  const f = frame - CHAOS_IN;
  const n = Math.min(99, Math.round(interpolate(f, [0, CHAOS_OUT - CHAOS_IN - 4], [12, 99], { extrapolateRight: 'clamp' })));
  return (
    <AbsoluteFill>
      <div style={{
        position: 'absolute', left: SAFE.left, right: 1080 - SAFE.right, top: SAFE.top + 10, display: 'flex', alignItems: 'center', gap: 18,
        background: 'rgba(255,255,255,0.95)', borderRadius: 30, padding: '18px 24px', boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
        transform: `translateY(${Math.sin(f * 2.1) * 3}px)`,
      }}>
        <div style={{ width: 62, height: 62, borderRadius: 16, background: C.red, color: '#fff', fontFamily: 'OMSansB', fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{n >= 99 ? '99+' : n}</div>
        <div>
          <div style={{ fontFamily: 'OMSansB', fontSize: 32, color: C.charcoal }}>The Family</div>
          <div style={{ fontFamily: 'OMSans', fontSize: 28, color: '#666' }}>{n >= 99 ? '99+' : n} new messages</div>
        </div>
      </div>
      {PILLS.map((p, i) => {
        const s = spring({ frame: f - p.d, fps, config: { damping: 12, stiffness: 220, mass: 0.6 } });
        if (f < p.d) return null;
        return (
          <div key={i} style={{
            position: 'absolute', left: p.x, top: p.y, transform: `scale(${s}) rotate(${(i % 2 ? 1 : -1) * 3}deg)`, transformOrigin: 'left center',
            display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.95)', borderRadius: 30, padding: '10px 22px 10px 10px',
            boxShadow: '0 14px 30px rgba(0,0,0,0.35)',
          }}>
            <Avatar who={p.who} size={46} />
            <div style={{ fontFamily: 'OMSans', fontSize: 28, color: '#555' }}>{p.who} is typing</div>
            <Dots frame={frame + i * 3} />
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

// Dadi sees the pile-up: the banner lingers, then slides off in the silence
const DadiBanner: React.FC = () => {
  const frame = useCurrentFrame();
  const s = seg('s6_dadi').from;
  if (frame < s || frame > s + 34) return null;
  const out = ease(frame, s + 22, s + 32);
  return (
    <div style={{
      position: 'absolute', left: SAFE.left, right: 1080 - SAFE.right, top: SAFE.top + 10 - out * 60, opacity: 1 - out, display: 'flex', alignItems: 'center', gap: 18,
      background: 'rgba(255,255,255,0.95)', borderRadius: 30, padding: '18px 24px', boxShadow: '0 20px 50px rgba(0,0,0,0.4)',
    }}>
      <div style={{ width: 62, height: 62, borderRadius: 16, background: C.red, color: '#fff', fontFamily: 'OMSansB', fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>99+</div>
      <div>
        <div style={{ fontFamily: 'OMSansB', fontSize: 32, color: C.charcoal }}>The Family</div>
        <div style={{ fontFamily: 'OMSans', fontSize: 28, color: '#666' }}>99+ new messages</div>
      </div>
    </div>
  );
};

// subtitles for the voice note, word-by-word with a yellow brand highlight on the answer
const VoiceCaption: React.FC = () => {
  const frame = useCurrentFrame();
  const s = seg('s7_voice');
  if (frame < s.from || frame >= s.from + s.frames) return null;
  const t = (frame - s.from) / FPS; // speech 0.52 - 3.27 s into this shot
  const words = [
    { w: 'Ocean', a: 1.57, hi: true }, { w: 'Mall.', a: 2.0, hi: true },
    { w: "Everyone's", a: 3.0, hi: false }, { w: 'happy.', a: 3.65, hi: false },
  ];
  const out = ease(frame, s.from + s.frames - 6, s.from + s.frames);
  return (
    <div style={{ position: 'absolute', left: SAFE.left, right: 1080 - SAFE.right, top: 1700 - 675 - 330, textAlign: 'center', opacity: 1 - out }}>
      {[words.slice(0, 2), words.slice(2)].map((line, li) => (
        <div key={li} style={{ display: 'flex', justifyContent: 'center', gap: 18, marginTop: li ? 8 : 0 }}>
          {line.map((x) => {
            const p = ease(frame, s.from + Math.round(x.a * FPS), s.from + Math.round(x.a * FPS) + 5);
            return (
              <span key={x.w} style={{
                fontFamily: x.hi ? 'OMSerif' : 'OMSansB', fontSize: x.hi ? 96 : 62, color: x.hi ? C.charcoal : '#fff',
                background: x.hi ? C.yellow : 'transparent', padding: x.hi ? '0 16px' : 0, borderRadius: 10,
                textShadow: x.hi ? 'none' : '0 4px 18px rgba(0,0,0,0.7)', opacity: p, transform: `translateY(${(1 - p) * 18}px) scale(${0.9 + 0.1 * p})`,
                display: 'inline-block', boxShadow: x.hi ? '0 12px 30px rgba(0,0,0,0.3)' : 'none',
              }}>{x.w}</span>
            );
          })}
        </div>
      ))}
    </div>
  );
};

// real Ocean Mall shot (client footage) + "Sunday. Sorted."
const MallShot: React.FC = () => {
  const frame = useCurrentFrame(); // local to the Sequence
  const len = edit.mall.frames;
  const zoom = 1.08 - 0.08 * (frame / len);
  const a = ease(frame, 6, 16), b = ease(frame, 18, 30);
  return (
    <AbsoluteFill style={{ background: '#111' }}>
      {edit.mall.file ? (
        <AbsoluteFill style={{ transform: `scale(${zoom})` }}>
          <OffthreadVideo src={staticFile(edit.mall.file)} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        </AbsoluteFill>
      ) : (
        <AbsoluteFill style={{ background: 'linear-gradient(180deg,#d9a35f 0%,#7a5a3c 60%,#2b2219 100%)', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontFamily: 'OMSansB', fontSize: 40, color: 'rgba(255,255,255,0.8)', border: '3px dashed rgba(255,255,255,0.7)', padding: '24px 36px', borderRadius: 18, marginTop: -500 }}>
            REAL OCEAN MALL CLIP HERE
          </div>
        </AbsoluteFill>
      )}
      <AbsoluteFill style={{ background: 'linear-gradient(180deg,rgba(20,12,4,0.55) 0%,rgba(20,12,4,0.25) 22%,rgba(0,0,0,0) 38%)' }} />
      <div style={{ position: 'absolute', left: SAFE.left, right: 1080 - SAFE.right, top: 300, color: '#fff', textShadow: '0 6px 30px rgba(0,0,0,0.6)' }}>
        <div style={{ fontFamily: 'OMSerif', fontSize: 120, lineHeight: 1, opacity: a, transform: `translateY(${(1 - a) * 30}px)` }}>Sunday.</div>
        <div style={{ fontFamily: 'OMSerifI', fontSize: 150, lineHeight: 1.05, opacity: b, transform: `translateY(${(1 - b) * 30}px)` }}>
          Sorted<span style={{ color: C.red }}>.</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const EndCard: React.FC = () => {
  const frame = useCurrentFrame() - 10; // sequence starts 10 frames early for the crossfade
  const { fps } = useVideoConfig();
  const logo = spring({ frame: frame - 4, fps, config: { damping: 30, stiffness: 90 } });
  const r1 = ease(frame, 14, 24), r2 = ease(frame, 20, 30), bars = ease(frame, 26, 40), loc = ease(frame, 32, 42);
  return (
    <AbsoluteFill style={{ background: C.cream, alignItems: 'center' }}>
      <Img src={staticFile('ocean/ocean_mall_logo_2400.png')} style={{
        width: 620, marginTop: 470, opacity: logo, transform: `scale(${0.93 + 0.07 * logo})`,
      }} />
      <div style={{ textAlign: 'center', color: C.charcoal, marginTop: 70 }}>
        <div style={{ fontFamily: 'OMSerif', fontSize: 84, lineHeight: 1.12, opacity: r1, transform: `translateY(${(1 - r1) * 20}px)` }}>One visit.</div>
        <div style={{ fontFamily: 'OMSerifI', fontSize: 84, lineHeight: 1.12, opacity: r2, transform: `translateY(${(1 - r2) * 20}px)` }}>A whole day out.</div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 34 }}>
          {[C.red, C.yellow, C.green].map((c, i) => (
            <div key={c} style={{ width: 90 * ease(frame, 26 + i * 3, 38 + i * 3), height: 10, borderRadius: 5, background: c, opacity: bars }} />
          ))}
        </div>
        <div style={{ fontFamily: 'OMSansB', fontSize: 36, letterSpacing: 3, marginTop: 26, opacity: loc }}>CLIFTON, KARACHI</div>
      </div>
    </AbsoluteFill>
  );
};

// chaos shake on the footage
const shake = (frame: number) => {
  if (frame < CHAOS_IN || frame >= CHAOS_OUT) return 'none';
  const f = frame - CHAOS_IN;
  const k = 1 + f / 12;
  return `translate(${Math.sin(f * 2.7) * 7 * k}px, ${Math.cos(f * 3.3) * 6 * k}px) scale(1.04)`;
};

export const RealFamily: React.FC = () => {
  const frame = useCurrentFrame();
  const [h] = useState(() => delayRender('fonts'));
  useEffect(() => { loadFonts().then(() => continueRender(h)); }, [h]);
  const s8 = seg('s8_family');
  const flashIn = s8.from + s8.frames - 6;
  const flash = interpolate(frame, [flashIn, s8.from + s8.frames, s8.from + s8.frames + 5], [0, 1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const toCream = interpolate(frame, [edit.end.from - 10, edit.end.from], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  return (
    <AbsoluteFill style={{ background: '#000' }}>
      <AbsoluteFill style={{ transform: shake(frame) }}>
        {edit.segs.map((s) => (
          <Sequence key={s.id} from={s.from} durationInFrames={s.frames} layout="none">
            <AbsoluteFill>
              <OffthreadVideo src={staticFile(`ocean/flow/${s.id}.mp4`)} muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </AbsoluteFill>
          </Sequence>
        ))}
      </AbsoluteFill>
      <Sequence from={edit.mall.from} durationInFrames={edit.mall.frames} layout="none"><MallShot /></Sequence>
      <Hook />
      <GroupHeader />
      <Thread />
      <Chaos />
      <DadiBanner />
      <VoiceCaption />
      <AbsoluteFill style={{ background: '#fff8ea', opacity: flash, pointerEvents: 'none' }} />
      <Sequence from={edit.end.from - 10} layout="none">
        <AbsoluteFill style={{ opacity: toCream }}><EndCard /></AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
