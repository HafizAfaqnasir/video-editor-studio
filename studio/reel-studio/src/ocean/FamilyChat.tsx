// Ocean Mall - Reel A "Sunday plans?" (family group chat). 1080x1920, 30 fps.
// Every motion is driven by useCurrentFrame() so frames are deterministic.
import React, { useMemo, useRef, useState } from 'react';
import {
  AbsoluteFill, continueRender, delayRender, Easing, Img, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { RoundedBox } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

// ---------- brand ----------
const C = {
  red: '#E3262B', yellow: '#FFC928', green: '#79BC43', charcoal: '#222222',
  cream: '#F6EFE5', paper: '#FBF7F0', gold: '#C9A24A', white: '#FFFFFF',
};
// font family names, loaded once with FontFace (see fontsReady)
const SANS = 'OMSans';
const SANS_B = 'OMSansB';
const SERIF = 'OMSerif';
let fontsPromise: Promise<void> | null = null;
const fontsReady = () => {
  if (!fontsPromise) {
    const faces = [
      new FontFace('OMSerif', `url(${staticFile('ocean/BodoniModa-Regular.ttf')})`),
      new FontFace('OMSerifI', `url(${staticFile('ocean/BodoniModa-Italic.ttf')})`),
      new FontFace('OMSans', `url(${staticFile('ocean/seguisb.ttf')})`),
      new FontFace('OMSansB', `url(${staticFile('ocean/segoeuib.ttf')})`),
    ];
    fontsPromise = Promise.all(faces.map((f) => f.load().then((ff) => { (document as any).fonts.add(ff); }))).then(() => undefined);
  }
  return fontsPromise;
};

// ---------- timeline (frames @30fps) ----------
export const T = {
  hookIn: 2, beta: 45,
  msgs: [45, 78, 108, 135, 159, 180],
  chaos: 228, freeze: 272, voiceIn: 276, voiceWords: [288, 302], voiceEnd: 326,
  fly: 334, phoneOut: 334, towerUp: 338, ribbons: 346, sorted: 366, lights: 356,
  endCard: 404,
};
export const TOTAL = 480;
const TYPING = 9; // typing dots shown before each 'them' message

type Msg = { who: string; text: string; me?: boolean; color: string; ink: string; label: string; rim?: string; prop?: string };
const MSGS: Msg[] = [
  { who: 'Beta', text: 'So... Sunday plans?', me: true, color: C.charcoal, ink: C.paper, label: C.paper },
  { who: 'Ammi', text: "There's a sale on!", color: C.red, ink: C.white, label: '#FFE1E1', prop: 'bag' },
  { who: 'Abbu', text: 'As long as the food is good.', color: C.white, ink: C.charcoal, label: '#9A8F80', prop: 'plate' },
  { who: 'Bhai', text: 'Gaming. Non-negotiable.', color: C.green, ink: C.charcoal, label: '#2F4F17', prop: 'pad' },
  { who: 'Choti', text: 'Swings!!!', color: C.yellow, ink: C.charcoal, label: '#7A5A00', prop: 'balloons' },
  { who: 'Dadi', text: 'Somewhere with AC and a prayer area.', color: C.cream, ink: C.charcoal, label: '#8C6D2A', rim: C.gold, prop: 'dadi' },
];

// ---------- helpers ----------
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ease = (f: number, a: number, b: number, fn = Easing.inOut(Easing.cubic)) =>
  interpolate(f, [a, b], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: fn });
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rand = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

// crisp text drawn to a canvas texture on a plane (fonts are loaded before the scene mounts)
const PX = 420; // canvas pixels per world unit
const SText: React.FC<any> = ({ children, font = SANS, fontSize = 0.2, color = '#000', maxWidth, lineHeight = 1.2,
  anchorX = 'left', anchorY = 'top', letterSpacing = 0, position = [0, 0, 0] }) => {
  const text = String(children ?? '');
  const tex = useMemo(() => {
    const fpx = fontSize * PX;
    const c = document.createElement('canvas');
    const g = c.getContext('2d')!;
    const fontStr = `${fpx}px ${font}`;
    g.font = fontStr; (g as any).letterSpacing = `${letterSpacing * fpx}px`;
    const maxPx = maxWidth ? maxWidth * PX : Infinity;
    const lines: string[] = [];
    let cur = '';
    for (const word of text.split(' ')) {
      const t = cur ? cur + ' ' + word : word;
      if (g.measureText(t).width > maxPx && cur) { lines.push(cur); cur = word; } else cur = t;
    }
    lines.push(cur);
    const lh = fpx * lineHeight;
    const w = Math.ceil(Math.max(...lines.map((l) => g.measureText(l).width)) + fpx * 0.3);
    const h = Math.ceil(lh * lines.length + fpx * 0.35);
    c.width = w; c.height = h;
    g.font = fontStr; (g as any).letterSpacing = `${letterSpacing * fpx}px`;
    g.fillStyle = color; g.textBaseline = 'alphabetic';
    lines.forEach((l, i) => g.fillText(l, fpx * 0.05, fpx * 0.95 + i * lh));
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
    t.minFilter = THREE.LinearMipmapLinearFilter;
    return { t, w: w / PX, h: h / PX, pad: (fpx * 0.05) / PX };
  }, [text, font, fontSize, color, maxWidth, lineHeight, letterSpacing]);
  const ox = anchorX === 'left' ? tex.w / 2 - tex.pad : anchorX === 'right' ? -tex.w / 2 + tex.pad : 0;
  const oy = anchorY === 'top' ? -tex.h / 2 + fontSize * 0.12 : anchorY === 'bottom' ? tex.h / 2 : 0;
  return (
    <mesh position={[position[0] + ox, position[1] + oy, position[2]]}>
      <planeGeometry args={[tex.w, tex.h]} />
      <meshBasicMaterial map={tex.t} transparent toneMapped={false} depthWrite={false} />
    </mesh>
  );
};

// bubble size measured with the real font (filled once the fonts are loaded)
const FS = 0.2, MAXW = 2.75, PADX = 0.26, PADY = 0.17, NAME = 0.115;
function bubbleSize(m: Msg) {
  const g = document.createElement('canvas').getContext('2d')!;
  g.font = `${FS * PX}px ${SANS}`;
  const maxPx = MAXW * PX; const lines: string[] = []; let cur = '';
  for (const word of m.text.split(' ')) {
    const t = cur ? cur + ' ' + word : word;
    if (g.measureText(t).width > maxPx && cur) { lines.push(cur); cur = word; } else cur = t;
  }
  lines.push(cur);
  const tw = Math.max(...lines.map((l) => g.measureText(l).width)) / PX;
  const w = tw + PADX * 2 + 0.04;
  const h = lines.length * FS * 1.18 + PADY * 2 + (m.me ? 0.02 : NAME + 0.06);
  return { w: Math.max(w, m.me ? 1.0 : 1.15), h, lines: lines.length };
}
let SIZES: { w: number; h: number; lines: number }[] = [];
const GAP = 0.16;
const LEFT_X = -1.95, RIGHT_X = 1.6, NEWEST_Y = -0.3, BASE_Z = 2.6;

// arrival progress (push + pop) of message k
function arrival(frame: number, fps: number, k: number) {
  const start = MSGS[k].me ? T.msgs[k] : T.msgs[k] - TYPING;
  return spring({ frame: frame - start, fps, config: { damping: 15, stiffness: 170, mass: 0.7 } });
}
function pop(frame: number, fps: number, k: number) {
  return spring({ frame: frame - T.msgs[k], fps, config: { damping: 9, stiffness: 210, mass: 0.55 } });
}

// layout of message j at time f (before the fly-out)
function slot(frame: number, fps: number, j: number) {
  let y = NEWEST_Y;
  for (let k = j + 1; k < MSGS.length; k++) y += (SIZES[k].h / 2 + SIZES[k - 1].h / 2 + GAP) * arrival(frame, fps, k);
  const s = SIZES[j];
  const x = MSGS[j].me ? RIGHT_X - s.w / 2 : LEFT_X + s.w / 2;
  const older = MSGS.length - 1 - j;
  const z = BASE_Z + (j % 2) * 0.22 - older * 0.04;
  return { x, y, z };
}

// ---------- 3D pieces ----------
const Plastic: React.FC<{ color: string; emissive?: string; ei?: number; rough?: number }> = ({ color, emissive, ei = 0, rough = 0.38 }) => (
  <meshPhysicalMaterial color={color} roughness={rough} clearcoat={0.7} clearcoatRoughness={0.25}
    emissive={emissive ?? '#000000'} emissiveIntensity={ei} />
);

const Dots: React.FC<{ frame: number; color: string; x?: number }> = ({ frame, color, x = 0 }) => (
  <group position={[x, 0, 0.13]}>
    {[0, 1, 2].map((i) => (
      <mesh key={i} position={[(i - 1) * 0.17, Math.max(0, Math.sin(frame * 0.45 - i * 0.9)) * 0.07, 0]}>
        <sphereGeometry args={[0.052, 16, 12]} />
        <meshStandardMaterial color={color} roughness={0.5} />
      </mesh>
    ))}
  </group>
);

const Prop: React.FC<{ kind: string; frame: number }> = ({ kind, frame }) => {
  const bob = Math.sin(frame * 0.08) * 0.05;
  if (kind === 'bag') return (
    <group position={[0, bob, 0]} rotation={[0.1, -0.4 + Math.sin(frame * 0.05) * 0.15, 0.12]}>
      <RoundedBox args={[0.52, 0.6, 0.24]} radius={0.05} smoothness={3} castShadow><Plastic color={C.paper} /></RoundedBox>
      <mesh position={[0, 0.34, 0]} castShadow><torusGeometry args={[0.15, 0.025, 10, 24, Math.PI]} /><Plastic color={C.charcoal} /></mesh>
      <mesh position={[0, -0.02, 0.125]}><planeGeometry args={[0.3, 0.09]} /><meshStandardMaterial color={C.red} /></mesh>
    </group>
  );
  if (kind === 'plate') return (
    <group position={[0, bob, 0]} rotation={[0.55, 0, 0.08]}>
      <mesh castShadow><cylinderGeometry args={[0.4, 0.34, 0.06, 32]} /><Plastic color={C.white} rough={0.25} /></mesh>
      <mesh position={[0, 0.06, 0]} castShadow scale={[1, 0.55, 1]}><sphereGeometry args={[0.22, 20, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /><Plastic color="#C9792E" /></mesh>
      {[0, 1, 2].map((i) => <mesh key={i} position={[-0.1 + i * 0.1, 0.17, 0.05 * i]}><sphereGeometry args={[0.035, 10, 8]} /><Plastic color={C.green} /></mesh>)}
      {[0, 1, 2].map((i) => {
        const t = ((frame * 0.025 + i / 3) % 1);
        return <mesh key={'s' + i} position={[(i - 1) * 0.12 + Math.sin(t * 6 + i) * 0.04, 0.25 + t * 0.55, 0]} scale={0.6 + t * 0.6}>
          <sphereGeometry args={[0.06, 12, 10]} /><meshStandardMaterial color="#ffffff" transparent opacity={0.55 * (1 - t)} />
        </mesh>;
      })}
    </group>
  );
  if (kind === 'pad') return (
    <group position={[0, bob, 0]} rotation={[0.5, Math.sin(frame * 0.06) * 0.25, -0.15]}>
      <RoundedBox args={[0.78, 0.34, 0.17]} radius={0.08} smoothness={3} castShadow><Plastic color={C.charcoal} /></RoundedBox>
      {[-1, 1].map((s) => <mesh key={s} position={[s * 0.3, -0.16, 0]} rotation={[0, 0, s * 0.35]} castShadow><capsuleGeometry args={[0.09, 0.14, 6, 12]} /><Plastic color={C.charcoal} /></mesh>)}
      {[[C.red, 0.22, 0.05], [C.yellow, 0.3, -0.02], [C.green, 0.14, -0.02], [C.white, 0.22, -0.09]].map(([c, x, y], i) =>
        <mesh key={i} position={[x as number, y as number, 0.09]}><sphereGeometry args={[0.032, 10, 8]} /><Plastic color={c as string} /></mesh>)}
      <mesh position={[-0.22, -0.02, 0.09]}><boxGeometry args={[0.13, 0.04, 0.02]} /><meshStandardMaterial color="#555" /></mesh>
      <mesh position={[-0.22, -0.02, 0.09]}><boxGeometry args={[0.04, 0.13, 0.02]} /><meshStandardMaterial color="#555" /></mesh>
    </group>
  );
  if (kind === 'balloons') return (
    <group position={[0, bob * 1.6, 0]}>
      {[[C.red, -0.15, 0.25, 0.2], [C.green, 0.17, 0.38, -0.15]].map(([c, x, y, r], i) => (
        <group key={i} position={[x as number, y as number, 0]} rotation={[0, 0, (r as number) + Math.sin(frame * 0.07 + i) * 0.08]}>
          <mesh castShadow scale={[1, 1.18, 1]}><sphereGeometry args={[0.2, 24, 18]} /><Plastic color={c as string} rough={0.2} /></mesh>
          <mesh position={[0, -0.27, 0]}><coneGeometry args={[0.04, 0.06, 10]} /><Plastic color={c as string} /></mesh>
          <mesh position={[0, -0.55, 0]}><cylinderGeometry args={[0.006, 0.006, 0.5, 6]} /><meshStandardMaterial color="#8a7f70" /></mesh>
        </group>
      ))}
    </group>
  );
  // dadi: tasbeeh beads + AC snowflake
  return (
    <group position={[0, bob, 0]}>
      <group rotation={[0.9, 0, frame * 0.01]} position={[-0.05, -0.05, 0]}>
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i / 16) * Math.PI * 2;
          return <mesh key={i} position={[Math.cos(a) * 0.26, Math.sin(a) * 0.26, 0]} castShadow><sphereGeometry args={[0.042, 12, 10]} /><Plastic color={C.gold} rough={0.25} /></mesh>;
        })}
      </group>
      <group position={[0.22, 0.34, 0.05]} rotation={[0, 0, frame * 0.03]}>
        {[0, 1, 2].map((i) => <mesh key={i} rotation={[0, 0, (i * Math.PI) / 3]}><boxGeometry args={[0.36, 0.035, 0.035]} /><Plastic color="#8FD3FF" emissive="#8FD3FF" ei={0.2} /></mesh>)}
      </group>
    </group>
  );
};

const Bubble: React.FC<{ m: Msg; size: { w: number; h: number }; frame: number }> = ({ m, size, frame }) => {
  const { w, h } = size;
  const inkW = w - PADX * 2;
  return (
    <group>
      {m.rim && <RoundedBox args={[w + 0.07, h + 0.07, 0.16]} radius={0.2} smoothness={4} position={[0, 0, -0.02]}><Plastic color={m.rim} rough={0.25} /></RoundedBox>}
      <RoundedBox args={[w, h, 0.2]} radius={0.18} smoothness={4} castShadow><Plastic color={m.color} /></RoundedBox>
      {/* tail */}
      <RoundedBox args={[0.26, 0.26, 0.2]} radius={0.05} smoothness={2}
        position={[m.me ? w / 2 - 0.16 : -w / 2 + 0.16, -h / 2 + 0.06, 0]} rotation={[0, 0, Math.PI / 4]}>
        <Plastic color={m.color} />
      </RoundedBox>
      {!m.me && (
        <SText font={SANS_B} fontSize={NAME} color={m.label} anchorX="left" anchorY="top"
          position={[-w / 2 + PADX, h / 2 - PADY + 0.02, 0.105]}>{m.who}</SText>
      )}
      <SText font={SANS} fontSize={FS} lineHeight={1.18} maxWidth={inkW + 0.02} color={m.ink} anchorX="left" anchorY="top"
        position={[-w / 2 + PADX, m.me ? h / 2 - PADY + 0.01 : h / 2 - PADY - NAME - 0.04, 0.105]}>{m.text}</SText>
      {m.me && (
        <SText font={SANS_B} fontSize={0.1} color="#9ad06a" anchorX="right" anchorY="bottom" position={[w / 2 - 0.16, -h / 2 + 0.07, 0.105]}>Sent</SText>
      )}
    </group>
  );
};

const TypingPill: React.FC<{ frame: number; label?: string; color: string; ink: string }> = ({ frame, label, color, ink }) => {
  const w = label ? 0.86 + label.length * 0.088 : 0.82;
  return (
    <group>
      <RoundedBox args={[w, 0.42, 0.16]} radius={0.17} smoothness={4} castShadow><Plastic color={color} /></RoundedBox>
      {label && <SText font={SANS_B} fontSize={0.12} color={ink} anchorX="left" anchorY="middle" position={[-w / 2 + 0.18, 0, 0.09]}>{label}</SText>}
      <Dots frame={frame} color={ink} x={label ? w / 2 - 0.34 : 0} />
    </group>
  );
};

// ---------- phone ----------
const Phone: React.FC<{ frame: number }> = ({ frame }) => {
  const buzz = (a: number, b: number) => (frame >= a && frame <= b ? Math.sin(frame * 2.6) * 0.035 : 0);
  const shakeHook = buzz(4, 15) + buzz(22, 33);
  const chaosAmt = ease(frame, T.chaos, T.chaos + 8) * (1 - ease(frame, T.freeze - 2, T.freeze));
  const fz = Math.min(frame, T.freeze);
  const shakeChaos = Math.sin(fz * 2.1) * 0.03 * chaosAmt;
  const out = ease(frame, T.phoneOut, T.phoneOut + 30, Easing.in(Easing.cubic));
  const banner = 1 - ease(frame, 36, 46);
  const header = ease(frame, 38, 50);
  return (
    <group position={[0, 0.3 - out * 16, 0]} rotation={[0.04 + out * 0.6, -0.16, shakeHook + shakeChaos]}>
      <RoundedBox args={[3.3, 6.8, 0.34]} radius={0.42} smoothness={6} castShadow receiveShadow>
        <meshPhysicalMaterial color={C.charcoal} roughness={0.3} clearcoat={1} metalness={0.2} />
      </RoundedBox>
      {/* screen */}
      <RoundedBox args={[3.02, 6.5, 0.02]} radius={0.32} smoothness={4} position={[0, 0, 0.17]} receiveShadow>
        <meshStandardMaterial color={C.paper} roughness={0.9} />
      </RoundedBox>
      {/* camera pill */}
      <RoundedBox args={[0.7, 0.18, 0.02]} radius={0.09} position={[0, 3.02, 0.19]}><meshStandardMaterial color="#111" /></RoundedBox>
      {/* chat header */}
      <group position={[0, 2.55, 0.19]} scale={0.6 + header * 0.4} visible={header > 0.01}>
        {[C.red, C.white, C.green, C.yellow, C.gold].map((c, i) => (
          <mesh key={i} position={[-1.12 + i * 0.17, 0, 0.01 + i * 0.002]}><circleGeometry args={[0.13, 24]} /><meshStandardMaterial color={c} /></mesh>
        ))}
        <SText font={SANS_B} fontSize={0.2} color={C.charcoal} anchorX="left" anchorY="middle" position={[-0.18, 0.07, 0.02]}>The Family</SText>
        <SText font={SANS} fontSize={0.095} color="#8A8070" anchorX="left" anchorY="middle" position={[-0.18, -0.13, 0.02]}>Ammi, Abbu, Bhai, Choti, Dadi</SText>
        <mesh position={[0, -0.33, 0]}><planeGeometry args={[2.9, 0.008]} /><meshBasicMaterial color="#E4D9C8" /></mesh>
      </group>
      {/* lock-screen style notification banner (hook) */}
      <group position={[0, 2.35 + (1 - banner) * 0.6, 0.22]} scale={banner} visible={banner > 0.01}>
        <RoundedBox args={[2.8, 0.78, 0.06]} radius={0.2} smoothness={4} castShadow><meshPhysicalMaterial color={C.white} roughness={0.4} clearcoat={0.5} /></RoundedBox>
        <mesh position={[-1.1, 0, 0.04]}><circleGeometry args={[0.2, 24]} /><meshStandardMaterial color={C.red} /></mesh>
        <SText font={SANS_B} fontSize={0.17} color={C.charcoal} anchorX="left" anchorY="middle" position={[-0.78, 0.13, 0.04]}>The Family</SText>
        <SText font={SANS} fontSize={0.135} color="#6F665A" anchorX="left" anchorY="middle" position={[-0.78, -0.12, 0.04]}>6 new messages</SText>
        <SText font={SANS} fontSize={0.11} color="#9A9080" anchorX="right" anchorY="middle" position={[1.22, 0.13, 0.04]}>now</SText>
      </group>
      {/* faded old chat lines on screen */}
      {[0, 1, 2, 3].map((i) => (
        <RoundedBox key={i} args={[1.1 + rand(i) * 0.9, 0.3, 0.01]} radius={0.12} position={[i % 2 ? 0.5 : -0.55, -2.3 + i * 0.5, 0.19]}>
          <meshStandardMaterial color="#EDE3D3" />
        </RoundedBox>
      ))}
    </group>
  );
};

// ---------- tower (Ocean Tower inspired, simplified) ----------
function windowTexture(lit: boolean) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 32;
  const g = c.getContext('2d')!;
  g.fillStyle = lit ? '#000000' : '#F4F0E8'; g.fillRect(0, 0, 256, 32);
  for (let i = 0; i < 8; i++) { g.fillStyle = lit ? '#FFC928' : '#5E6B78'; g.fillRect(6 + i * 32, 6, 22, 20); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function glassTexture(lit: boolean) {
  const c = document.createElement('canvas'); c.width = 256; c.height = 32;
  const g = c.getContext('2d')!;
  const grd = g.createLinearGradient(0, 0, 256, 0);
  grd.addColorStop(0, lit ? '#B07A10' : '#2D5E99'); grd.addColorStop(0.5, lit ? '#FFC928' : '#5C9BDB'); grd.addColorStop(1, lit ? '#B07A10' : '#2D5E99');
  g.fillStyle = grd; g.fillRect(0, 0, 256, 32);
  g.fillStyle = lit ? '#000' : '#EDEFF2'; g.fillRect(0, 0, 256, 4);
  for (let i = 0; i < 16; i++) g.fillRect(i * 16, 0, 2, 32);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(3, 1); return t;
}

const Tower: React.FC<{ frame: number }> = ({ frame }) => {
  const tex = useMemo(() => ({ w: windowTexture(false), wl: windowTexture(true), g: glassTexture(false), gl: glassTexture(true) }), []);
  const up = ease(frame, T.towerUp, T.towerUp + 40, Easing.out(Easing.cubic));
  const FL = 0.62, NS = 14, NG = 12;
  const lit = (k: number) => ease(frame, T.lights + k * 2.4, T.lights + k * 2.4 + 6);
  return (
    <group position={[0, lerp(-24, -6.6, up), -7]} rotation={[0, 0.28 + (1 - up) * 0.4, 0]} visible={frame >= T.towerUp - 2}>
      {/* ground disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <circleGeometry args={[9, 64]} /><meshStandardMaterial color="#EFE4D3" roughness={1} />
      </mesh>
      {/* podium */}
      <RoundedBox args={[6, 1.7, 3.4]} radius={0.06} position={[0, 0.85, 0.2]} castShadow receiveShadow><meshStandardMaterial color="#F3EEE4" roughness={0.7} /></RoundedBox>
      <mesh position={[0, 0.55, 1.91]}><planeGeometry args={[5.6, 0.7]} /><meshStandardMaterial color="#2B3440" roughness={0.3} emissive="#FFC928" emissiveIntensity={0.5 * lit(0)} /></mesh>
      <SText font={SERIF} fontSize={0.36} letterSpacing={0.18} color="#2a2a2a" anchorX="center" anchorY="middle" position={[0, 1.32, 1.92]}>OCEAN</SText>
      {/* white slab with windows, floor by floor */}
      {Array.from({ length: NS }).map((_, k) => (
        <mesh key={'s' + k} position={[-1.25, 1.7 + FL / 2 + k * FL, -0.3]} castShadow>
          <boxGeometry args={[1.9, FL, 1.9]} />
          <meshStandardMaterial map={tex.w} emissiveMap={tex.wl} emissive="#ffffff" emissiveIntensity={1.1 * lit(k)} roughness={0.6} />
        </mesh>
      ))}
      <RoundedBox args={[2.0, 0.5, 2.0]} radius={0.04} position={[-1.25, 1.7 + NS * FL + 0.25, -0.3]} castShadow><meshStandardMaterial color="#F3EEE4" /></RoundedBox>
      {/* curved blue glass volume */}
      {Array.from({ length: NG }).map((_, k) => (
        <mesh key={'g' + k} position={[0.75, 2.3 + FL / 2 + k * FL, 0.25]} castShadow>
          <cylinderGeometry args={[1.85 + k * 0.012, 1.85 + k * 0.012, FL, 48, 1]} />
          <meshStandardMaterial map={tex.g} emissiveMap={tex.gl} emissive="#ffffff" emissiveIntensity={0.45 * lit(k + 1)} roughness={0.15} metalness={0.1} />
        </mesh>
      ))}
      <mesh position={[0.75, 2.3 + NG * FL + 0.06, 0.25]}><cylinderGeometry args={[2.0, 2.0, 0.12, 48]} /><meshStandardMaterial color="#F3EEE4" /></mesh>
      <mesh position={[0.75, 2.2, 0.25]}><cylinderGeometry args={[1.95, 1.95, 0.2, 48]} /><meshStandardMaterial color="#F3EEE4" /></mesh>
    </group>
  );
};

// three brand curves sweeping up around the tower (red top, yellow, green)
const Ribbons: React.FC<{ frame: number }> = ({ frame }) => {
  const geos = useMemo(() => [0, 1, 2].map((i) => {
    const pts: THREE.Vector3[] = [];
    for (let s = 0; s <= 60; s++) {
      const t = s / 60; const a = -3.9 + t * 4.6; const r = 4.3 - t * 0.9 - i * 0.18;
      pts.push(new THREE.Vector3(Math.sin(a) * r, -5.4 + t * 9.4 - i * 0.62, -7 + Math.cos(a) * r));
    }
    return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 160, 0.13 - i * 0.012, 10, false);
  }), []);
  const cols = [C.red, C.yellow, C.green];
  return (
    <group visible={frame >= T.ribbons}>
      {geos.map((g, i) => {
        const p = ease(frame, T.ribbons + i * 4, T.ribbons + i * 4 + 34, Easing.out(Easing.cubic));
        const idx = g.index!.count; g.setDrawRange(0, Math.floor((idx * p) / 6) * 6);
        return <mesh key={i} geometry={g} castShadow><Plastic color={cols[i]} emissive={cols[i]} ei={0.18} rough={0.3} /></mesh>;
      })}
    </group>
  );
};

// ---------- camera ----------
const Cam: React.FC<{ frame: number }> = ({ frame }) => {
  const { camera } = useThree();
  const a = ease(frame, 46, 80);                       // hook close-up -> chat
  const b = ease(frame, T.fly - 4, T.fly + 58);         // chat -> tower
  const drift = ease(frame, 120, T.chaos) * 0.35;
  const chaosAmt = ease(frame, T.chaos, T.chaos + 6) * (frame < T.freeze ? 1 : 0);
  const jx = (rand(frame) - 0.5) * 0.09 * chaosAmt, jy = (rand(frame + 99) - 0.5) * 0.09 * chaosAmt;
  const p0 = [0.15, 2.7, 9.5], p1 = [0.3 - drift, 0.45, 14 - drift], p2 = [2.8, 1.2, 24.5];
  const l0 = [0, 3.0, 0], l1 = [0, 0.45, 0], l2 = [0, 0.4, -7];
  const P = p0.map((v, i) => lerp(lerp(v, p1[i], a), p2[i], b));
  const L = l0.map((v, i) => lerp(lerp(v, l1[i], a), l2[i], b));
  const orbit = ease(frame, T.fly + 40, TOTAL) * 0.9;
  camera.position.set(P[0] + jx + orbit, P[1] + jy + orbit * 0.3, P[2]);
  camera.lookAt(L[0] + jx * 0.5, L[1] + jy * 0.5, L[2]);
  camera.updateMatrixWorld();
  return null;
};

// ---------- the chat scene ----------
const Chat: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const fz = Math.min(frame, T.freeze);                     // time stops at the freeze
  const chaosAmt = ease(frame, T.chaos, T.chaos + 8) * (frame < T.freeze ? 1 : 1); // stays wobbled but frozen
  return (
    <group>
      {MSGS.map((m, j) => {
        const start = T.msgs[j];
        const p = pop(frame, fps, j);
        const visibleMsg = frame >= start;
        const sl = slot(Math.min(frame, T.fly), fps, j);
        // lift-off from the phone screen
        const lift = ease(frame, start, start + 14, Easing.out(Easing.cubic));
        let x = sl.x, y = sl.y, z = lerp(0.3, sl.z, lift);
        const wob = Math.sin(fz * 0.8 + j * 1.7) * 0.07 * chaosAmt;
        x += Math.sin(fz * 0.53 + j) * 0.08 * chaosAmt; y += Math.cos(fz * 0.61 + j * 2) * 0.06 * chaosAmt;
        const over = clamp01((y - 2.55) / 0.6);
        z -= over * 1.6; y += over * 0.4;
        let s = Math.max(0, p) * (1 + Math.sin(frame * 0.07 + j) * 0.008) * (1 - over);
        let ry = (m.me ? -0.1 : 0.12) * lift + Math.sin(frame * 0.035 + j) * 0.04;
        let rz = wob;
        // fly into the tower
        const ft = ease(frame, T.fly + j * 4, T.fly + j * 4 + 36, Easing.inOut(Easing.cubic));
        if (ft > 0) {
          const tx = 0.6, ty = -1.6 + j * 0.55, tz = -6.6;
          const cx = x + (j % 3 - 1) * 3.2 + 1.5, cy = y + 2.4, cz = (z + tz) / 2 + 2;
          const u = 1 - ft;
          x = u * u * x + 2 * u * ft * cx + ft * ft * tx;
          y = u * u * y + 2 * u * ft * cy + ft * ft * ty;
          z = u * u * z + 2 * u * ft * cz + ft * ft * tz;
          s *= lerp(1, 0.12, ft); ry += ft * 1.4; rz += ft * 0.6;
        }
        const show = visibleMsg && ft < 0.999;
        const typingStart = start - TYPING;
        const typing = !m.me && frame >= typingStart && frame < start;
        const tp = spring({ frame: frame - typingStart, fps, config: { damping: 12, stiffness: 220, mass: 0.5 } });
        const pp = spring({ frame: frame - start - 4, fps, config: { damping: 8, stiffness: 200, mass: 0.5 } });
        const size = SIZES[j];
        const propX = Math.min(size.w / 2 + 0.42, 2.05 - sl.x);
        const propPos: [number, number, number] = m.me ? [-size.w / 2 - 0.3, 0, 0.35] : [propX, 0.02, 0.45];
        return (
          <group key={j}>
            {typing && (
              <group position={[LEFT_X + 0.41, NEWEST_Y, 0.3 + 2.3 * ease(frame, typingStart, typingStart + 6)]} scale={tp}>
                <TypingPill frame={frame} color={m.color} ink={m.ink} />
              </group>
            )}
            <group position={[x, y, z]} scale={s} rotation={[0, ry, rz]} visible={show}>
              <Bubble m={m} size={size} frame={frame} />
              {m.prop && (
                <group position={propPos} scale={Math.max(0, pp)} rotation={[0, 0, (1 - Math.min(1, pp)) * 1.2]}>
                  <Prop kind={m.prop} frame={fz} />
                </group>
              )}
            </group>
          </group>
        );
      })}
      {/* chaos: everyone typing at once */}
      {frame >= T.chaos && frame < T.fly + 6 && ['Ammi', 'Bhai', 'Choti', 'Dadi', 'Abbu'].map((who, i) => {
        const m = MSGS.find((q) => q.who === who)!;
        const st = T.chaos + i * 5;
        const sp = spring({ frame: frame - st, fps, config: { damping: 9, stiffness: 230, mass: 0.5 } });
        const pos = [[-0.7, 2.1, 3.3], [0.75, 1.1, 3.5], [-1.05, 0.15, 3.6], [0.55, -0.75, 3.75], [-0.25, -1.35, 4.1]][i];
        const big = who === 'Abbu';
        const out = 1 - ease(frame, T.fly, T.fly + 6);
        return (
          <group key={who} position={[pos[0] + Math.sin(fz * 0.7 + i) * 0.05, pos[1], pos[2]]} scale={Math.max(0, sp) * (big ? 1.25 : 1) * out}
            rotation={[0, 0, Math.sin(fz * 0.9 + i * 2) * 0.08]}>
            <TypingPill frame={fz} label={big ? 'Abbu is typing...' : who} color={m.color} ink={m.ink} />
          </group>
        );
      })}
    </group>
  );
};

// ---------- HTML layers ----------
const useFonts = () => {
  const [ok, setOk] = useState(false);
  const [h] = useState(() => delayRender('fonts'));
  useState(() => { fontsReady().then(() => { SIZES = MSGS.map(bubbleSize); setOk(true); continueRender(h); }); return 0; });
  return ok;
};

const Reveal: React.FC<{ frame: number; at: number; children: React.ReactNode; style?: React.CSSProperties; premium?: boolean }> = ({ frame, at, children, style, premium }) => {
  const t = ease(frame, at, at + (premium ? 16 : 10), Easing.out(Easing.cubic));
  return (
    <div style={{ overflow: 'hidden', ...style }}>
      <div style={{ transform: `translateY(${(1 - t) * 110}%)` }}>{children}</div>
    </div>
  );
};

const VoiceNote: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const inn = spring({ frame: frame - T.voiceIn, fps, config: { damping: 22, stiffness: 120 } });
  const out = ease(frame, T.fly - 2, T.fly + 8, Easing.in(Easing.cubic));
  const veil = ease(frame, T.freeze, T.freeze + 6) * (1 - ease(frame, T.fly - 2, T.fly + 8));
  const prog = ease(frame, T.voiceWords[0] - 4, T.voiceEnd - 4, Easing.linear);
  const bars = Array.from({ length: 30 }, (_, i) => 0.25 + rand(i + 7) * 0.75 * (0.5 + 0.5 * Math.sin(i * 0.6)));
  if (frame < T.freeze) return null;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ background: C.paper, opacity: veil * 0.86 }} />
      <div style={{
        position: 'absolute', left: 110, right: 160 + 20, top: 760, height: 210,
        transform: `translateY(${(1 - inn) * 500 - out * 260}px) scale(${1 - out * 0.6})`, opacity: 1 - out,
        background: C.cream, borderRadius: 105, border: `5px solid ${C.gold}`,
        boxShadow: '0 30px 60px rgba(60,40,10,0.22), 0 6px 14px rgba(60,40,10,0.12)',
        display: 'flex', alignItems: 'center', padding: '0 40px', gap: 28,
      }}>
        <div style={{ width: 118, height: 118, borderRadius: 59, background: C.gold, color: C.paper, fontFamily: 'OMSerif', fontSize: 66, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>D</div>
        <div style={{ width: 0, height: 0, borderTop: '28px solid transparent', borderBottom: '28px solid transparent', borderLeft: `44px solid ${C.charcoal}` }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 7, height: 120 }}>
          {bars.map((b, i) => (
            <div key={i} style={{
              width: 9, borderRadius: 5, height: 18 + b * 86 * (i / bars.length < prog ? 1 + Math.sin(frame * 0.9 + i) * 0.18 : 1),
              background: i / bars.length < prog ? C.charcoal : '#CDBFA8',
            }} />
          ))}
        </div>
        <div style={{ marginLeft: 'auto', fontFamily: 'OMSans', fontSize: 34, color: '#8C7F6B' }}>0:03</div>
      </div>
      <div style={{ position: 'absolute', left: 110, top: 700, fontFamily: 'OMSansB', fontSize: 36, color: '#8C6D2A', opacity: inn * (1 - out) }}>Dadi · voice note</div>
      <div style={{ position: 'absolute', left: 90, right: 180, top: 1010, textAlign: 'center', fontFamily: 'OMSansB', fontSize: 78, lineHeight: 1.15, color: C.charcoal, opacity: 1 - out }}>
        <Reveal frame={frame} at={T.voiceWords[0]}><span style={{ color: C.red }}>Ocean Mall.</span></Reveal>
        <Reveal frame={frame} at={T.voiceWords[1]}>Everyone's happy.</Reveal>
      </div>
    </AbsoluteFill>
  );
};

const Curves: React.FC<{ opacity: number; draw: number; style?: React.CSSProperties }> = ({ opacity, draw, style }) => (
  <svg viewBox="0 0 1000 1000" style={{ position: 'absolute', opacity, ...style }}>
    {[C.red, C.yellow, C.green].map((c, i) => (
      <path key={i} d={`M ${120 + i * 90} ${1000} Q ${380 + i * 70} ${420 - i * 30} ${1000} ${300 + i * 120}`}
        fill="none" stroke={c} strokeWidth={70} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
    ))}
  </svg>
);

const EndCard: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  if (frame < T.endCard) return null;
  const iris = ease(frame, T.endCard, T.endCard + 18, Easing.inOut(Easing.cubic));
  const logo = spring({ frame: frame - T.endCard - 10, fps, config: { damping: 30, stiffness: 90 } });
  return (
    <AbsoluteFill style={{ clipPath: `circle(${iris * 140}% at 50% 42%)`, background: C.cream }}>
      <Curves opacity={0.2} draw={ease(frame, T.endCard + 6, T.endCard + 40, Easing.out(Easing.cubic))} style={{ width: 1200, height: 1200, right: -420, bottom: -300 }} />
      <Img src={staticFile('ocean/ocean_mall_logo_2400.png')} style={{
        position: 'absolute', width: 600, left: (1080 - 600) / 2 - 44, top: 470,
        transform: `scale(${0.92 + 0.08 * logo})`, opacity: logo,
      }} />
      <div style={{ position: 'absolute', left: 72, right: 160, top: 900, textAlign: 'center', color: C.charcoal }}>
        <Reveal frame={frame} at={T.endCard + 22} premium><div style={{ fontFamily: 'OMSerif', fontSize: 92, lineHeight: 1.12 }}>One visit.</div></Reveal>
        <Reveal frame={frame} at={T.endCard + 28} premium><div style={{ fontFamily: 'OMSerifI', fontSize: 92, lineHeight: 1.12 }}>A whole day out.</div></Reveal>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 34 }}>
          {[C.red, C.yellow, C.green].map((c, i) => (
            <div key={i} style={{ width: 74 * ease(frame, T.endCard + 34 + i * 3, T.endCard + 44 + i * 3), height: 10, borderRadius: 5, background: c }} />
          ))}
        </div>
        <div style={{ fontFamily: 'OMSansB', fontSize: 38, marginTop: 26, letterSpacing: 2, opacity: ease(frame, T.endCard + 40, T.endCard + 50) }}>CLIFTON, KARACHI</div>
      </div>
    </AbsoluteFill>
  );
};

// ---------- main ----------
export const FamilyChat: React.FC = () => {
  const ok = useFonts();
  const frame = useCurrentFrame();
  const { width, height, fps } = useVideoConfig();
  if (!ok) return null;
  const hookOut = ease(frame, 50, 60, Easing.in(Easing.cubic));
  const bgWarm = ease(frame, T.fly, T.fly + 50);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(120% 80% at 50% 38%, ${C.paper} 0%, ${C.cream} 55%, ${bgWarm > 0 ? '#EBD9C2' : '#EADFCF'} 100%)` }}>
      <Curves opacity={0.09} draw={1} style={{ width: 1300, height: 1300, left: -560, top: -620, transform: 'rotate(180deg)' }} />
      <ThreeCanvas width={width} height={height} shadows flat gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
        camera={{ position: [0, 0, 14], fov: 40, near: 0.1, far: 120 }}>
        <Cam frame={frame} />
        <ambientLight intensity={0.95} color="#FFF4E6" />
        <hemisphereLight args={['#FFF8EE', '#E6D3B8', 0.6]} />
        <directionalLight position={[-5, 9, 10]} intensity={1.9} color="#FFF1DC" castShadow
          shadow-mapSize-width={1024} shadow-mapSize-height={1024} shadow-camera-left={-12} shadow-camera-right={12}
          shadow-camera-top={14} shadow-camera-bottom={-14} shadow-bias={-0.0004} />
        <directionalLight position={[7, 2, 6]} intensity={0.55} color="#FFE7C7" />
        <directionalLight position={[0, 6, -10]} intensity={0.9} color="#FFFFFF" />
        <Phone frame={frame} />
        <Chat frame={frame} fps={fps} />
        <Tower frame={frame} />
        <Ribbons frame={frame} />
      </ThreeCanvas>
      {/* hook headline */}
      <div style={{ position: 'absolute', left: 72, right: 160, top: 250, color: C.charcoal, fontFamily: 'OMSerif', fontSize: 82, lineHeight: 1.1,
        transform: `translateY(${-hookOut * 80}px)`, opacity: 1 - hookOut }}>
        <Reveal frame={frame} at={T.hookIn}>Every family group</Reveal>
        <Reveal frame={frame} at={T.hookIn + 5}><span style={{ fontFamily: 'OMSerifI' }}>on a Saturday night:</span></Reveal>
      </div>
      <VoiceNote frame={frame} fps={fps} />
      {/* "Sorted." */}
      {frame >= T.sorted && frame < T.endCard + 20 && (
        <div style={{ position: 'absolute', left: 72, right: 160, top: 255, textAlign: 'center' }}>
          <Reveal frame={frame} at={T.sorted} premium>
            <div style={{ fontFamily: 'OMSerifI', fontSize: 190, color: C.charcoal, lineHeight: 1.05 }}>Sorted<span style={{ color: C.red }}>.</span></div>
          </Reveal>
        </div>
      )}
      <EndCard frame={frame} fps={fps} />
      {/* soft vignette */}
      <AbsoluteFill style={{ background: 'radial-gradient(130% 90% at 50% 45%, rgba(0,0,0,0) 60%, rgba(70,45,15,0.16) 100%)', pointerEvents: 'none' }} />
    </AbsoluteFill>
  );
};
