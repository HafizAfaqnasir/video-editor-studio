import React from "react";
import {
  AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, interpolate, Easing, spring, useVideoConfig, random,
} from "remotion";

// Vertex Vision — "Into One" reel. 1080x1920, 30 fps, 120 BPM (1 beat = 15 frames). 1200 frames = 40 s.
// Beat map (frames) is mirrored in work/vertex_site/beatmap.json and tools for the audio.

const BLUE = "#0845B8";
const NAVY = "#002366";
const ELECTRIC = "#2F6BFF";
const ICE = "#9CC2FF";
const EXPO = Easing.bezier(0.16, 1, 0.3, 1);
const INOUT = Easing.bezier(0.65, 0, 0.35, 1);

const fontFaces = `
@font-face { font-family: 'Pop'; src: url('${staticFile("vertex/Poppins-Bold.ttf")}'); font-weight: 700; }
@font-face { font-family: 'Pop'; src: url('${staticFile("vertex/Poppins-SemiBold.ttf")}'); font-weight: 600; }
@font-face { font-family: 'Mont'; src: url('${staticFile("vertex/Montserrat-Variable.ttf")}'); font-weight: 100 900; }
`;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ramp = (f: number, a: number, b: number, from = 0, to = 1, ease = EXPO) =>
  interpolate(f, [a, b], [from, to], { ...clamp, easing: ease });

// ---------- shared pieces ----------

const Studio: React.FC<{ glow?: number; hue?: number }> = ({ glow = 1 }) => {
  const f = useCurrentFrame();
  const drift = Math.sin(f / 70) * 30;
  return (
    <AbsoluteFill style={{ background: "#01030a" }}>
      {/* back wall light streaks (from the IG look: diagonal blue light) */}
      <AbsoluteFill style={{
        background: `radial-gradient(60% 40% at ${50 + drift / 20}% 38%, rgba(20,70,220,${0.42 * glow}) 0%, rgba(4,20,80,${0.25 * glow}) 45%, rgba(0,0,0,0) 75%)`,
      }} />
      <AbsoluteFill style={{
        background: `linear-gradient(115deg, rgba(0,0,0,0) 30%, rgba(60,120,255,${0.10 * glow}) 46%, rgba(0,0,0,0) 52%, rgba(0,0,0,0) 62%, rgba(40,90,255,${0.07 * glow}) 70%, rgba(0,0,0,0) 76%)`,
        transform: `translateX(${drift}px)`,
      }} />
      {/* floor */}
      <div style={{
        position: "absolute", left: -200, right: -200, top: 1300, bottom: -200,
        background: `radial-gradient(50% 35% at 50% 10%, rgba(30,90,255,${0.28 * glow}) 0%, rgba(5,15,50,0.5) 50%, #000 90%)`,
      }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 1296, height: 3, background: `rgba(90,140,255,${0.18 * glow})`, filter: "blur(2px)" }} />
    </AbsoluteFill>
  );
};

const Grain: React.FC<{ opacity?: number }> = ({ opacity = 0.09 }) => {
  const f = useCurrentFrame();
  const x = Math.floor(random(`gx${f}`) * 512), y = Math.floor(random(`gy${f}`) * 512);
  return (
    <AbsoluteFill style={{
      backgroundImage: `url(${staticFile("vertex/grain.png")})`, backgroundPosition: `${x}px ${y}px`,
      mixBlendMode: "overlay", opacity, pointerEvents: "none",
    }} />
  );
};

const Vignette: React.FC = () => (
  <AbsoluteFill style={{ background: "radial-gradient(75% 60% at 50% 50%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.75) 100%)" }} />
);

const Txt: React.FC<{ children: React.ReactNode; size: number; y: number; weight?: number; color?: string; font?: string;
  opacity?: number; dy?: number; blur?: number; scale?: number; ls?: number; shadow?: string }> =
  ({ children, size, y, weight = 700, color = "#fff", font = "Pop", opacity = 1, dy = 0, blur = 0, scale = 1, ls = -1, shadow }) => (
    <div style={{
      position: "absolute", left: 40, right: 40, top: y, textAlign: "center", fontFamily: font, fontWeight: weight,
      fontSize: size, lineHeight: 1.05, color, opacity, letterSpacing: ls,
      transform: `translateY(${dy}px) scale(${scale})`, filter: blur ? `blur(${blur}px)` : undefined,
      textShadow: shadow ?? "0 0 40px rgba(47,107,255,0.45)",
    }}>{children}</div>
  );

// Laptop: screen + base, CSS 3D. Screen 860x538 (16:10 like 1440x900).
const Laptop: React.FC<{ screen: React.ReactNode; power: number }> = ({ screen, power }) => {
  const W = 860, H = 538, B = 16;
  return (
    <div style={{ position: "absolute", left: -W / 2 - B, top: -H - B * 2, width: W + B * 2, height: H + B * 2, transformStyle: "preserve-3d" }}>
      {/* lid */}
      <div style={{
        position: "absolute", inset: 0, borderRadius: 26, background: "linear-gradient(160deg,#20242c,#07080b 60%)",
        boxShadow: `0 0 ${140 * power}px rgba(40,100,255,${0.55 * power}), inset 0 0 0 2px #2a2f38`,
        transformOrigin: "50% 100%", transform: "rotateX(-6deg)", transformStyle: "preserve-3d",
      }}>
        <div style={{ position: "absolute", left: B, top: B, width: W, height: H, borderRadius: 10, overflow: "hidden", background: "#000" }}>
          <div style={{ position: "absolute", inset: 0, opacity: power }}>{screen}</div>
          {/* glass reflection */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(125deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0) 35%)" }} />
        </div>
        <div style={{ position: "absolute", left: "50%", top: 5, width: 90, height: 9, marginLeft: -45, borderRadius: 6, background: "#000" }} />
      </div>
      {/* base */}
      <div style={{
        position: "absolute", left: -10, top: H + B * 2 - 2, width: W + B * 2 + 20, height: 560, borderRadius: "0 0 28px 28px",
        transformOrigin: "50% 0%", transform: "rotateX(90deg)",
        background: "linear-gradient(180deg,#191c22 0%,#0b0c0f 100%)", boxShadow: "inset 0 0 0 2px #262a31",
      }}>
        <div style={{ position: "absolute", left: 60, right: 60, top: 40, height: 300, borderRadius: 14,
          background: "repeating-linear-gradient(90deg,#07080a 0 44px,#14161b 44px 48px), #07080a", opacity: 0.9 }} />
        <div style={{ position: "absolute", left: "34%", right: "34%", top: 370, height: 160, borderRadius: 14, background: "#121419", boxShadow: "inset 0 0 0 1px #23262d" }} />
      </div>
    </div>
  );
};

// ---------- S1 hook (0-90) ----------
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const g = Math.max(0, 1 - f / 9);
  const shake = (random(`s${f}`) - 0.5) * 26 * g;
  const n = f < 6 ? (random(`n${f}`) * 9.99).toFixed(2) : "0.05";
  const second = f >= 48;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ background: `radial-gradient(50% 30% at 50% 47%, rgba(30,80,255,${0.25 + 0.2 * g}) 0%, rgba(0,0,0,0) 70%)` }} />
      <Txt size={56} y={560} weight={600} color={ICE} opacity={ramp(f, 2, 12)} dy={ramp(f, 2, 14, 30, 0)}>Your website gets</Txt>
      <div style={{ position: "absolute", left: 0, right: 0, top: 660, textAlign: "center", transform: `translateX(${shake}px) scale(${interpolate(f, [0, 10], [1.25, 1], { ...clamp, easing: EXPO })})` }}>
        {[["#ff2a6d", -10 * g], ["#2ad4ff", 10 * g], ["#fff", 0]].map(([c, dx], i) => (
          <div key={i} style={{ position: i === 2 ? "relative" : "absolute", left: 0, right: 0, top: 0, fontFamily: "Pop", fontWeight: 700,
            fontSize: 330, lineHeight: 1, color: c as string, letterSpacing: -12, transform: `translateX(${dx}px)`,
            mixBlendMode: i === 2 ? "normal" : "screen", opacity: i === 2 ? 1 : 0.8 * g,
            textShadow: i === 2 ? "0 0 60px rgba(47,107,255,0.8)" : "none" }}>{n}<span style={{ fontSize: 150, letterSpacing: 0 }}>s</span></div>
        ))}
      </div>
      {!second && <Txt size={64} y={1030} weight={600} opacity={ramp(f, 14, 24)} dy={ramp(f, 14, 26, 24, 0)}>to impress a visitor.</Txt>}
      {second && <Txt size={120} y={1010} color={ELECTRIC} scale={ramp(f, 48, 56, 1.35, 1)} opacity={ramp(f, 48, 52)}
        shadow="0 0 50px rgba(47,107,255,0.9)">Most fail.</Txt>}
      {/* scanline sweep */}
      <div style={{ position: "absolute", left: 0, right: 0, height: 4, top: interpolate(f, [0, 90], [300, 1600]),
        background: "linear-gradient(90deg,rgba(0,0,0,0),rgba(80,140,255,0.5),rgba(0,0,0,0))" }} />
      <AbsoluteFill style={{ background: "#fff", opacity: interpolate(f, [0, 3], [0.55, 0], clamp) }} />
    </AbsoluteFill>
  );
};

// ---------- S2 URL typing (90-135) ----------
const URL = "thevertexvision.com";
const Typing: React.FC = () => {
  const f = useCurrentFrame(); // local 0..45
  const chars = Math.floor(interpolate(f, [5, 35], [0, URL.length], clamp));
  const enter = f >= 38;
  const pop = enter ? interpolate(f, [38, 45], [1.08, 1], clamp) : 1;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <Txt size={60} y={690} weight={600} color={ICE} opacity={ramp(f, 0, 6)}>So we build ones that don't.</Txt>
      <div style={{
        position: "absolute", left: 90, right: 90, top: 840, height: 130, borderRadius: 65, display: "flex", alignItems: "center",
        background: enter ? `rgba(8,69,184,${interpolate(f, [38, 45], [1, 0.55], clamp)})` : "rgba(255,255,255,0.06)",
        boxShadow: `inset 0 0 0 2px ${enter ? ELECTRIC : "rgba(255,255,255,0.18)"}, 0 0 ${enter ? 90 : 20}px rgba(47,107,255,0.6)`,
        transform: `scale(${pop})`, paddingLeft: 50,
      }}>
        <div style={{ width: 30, height: 24, borderRadius: 5, background: "#8fb3ff", marginRight: 30, position: "relative", top: 6 }}>
          <div style={{ position: "absolute", left: 5, top: -16, width: 20, height: 22, borderRadius: "10px 10px 0 0", border: "4px solid #8fb3ff", borderBottom: "none" }} />
        </div>
        <span style={{ fontFamily: "Mont", fontWeight: 600, fontSize: 58, color: "#fff", letterSpacing: 0 }}>{URL.slice(0, chars)}</span>
        <span style={{ width: 4, height: 64, background: "#fff", marginLeft: 6, opacity: Math.floor(f / 6) % 2 === 0 || chars < URL.length ? 1 : 0 }} />
      </div>
    </AbsoluteFill>
  );
};

// ---------- S3+S4 desk: hero, stars, cards (135-480) ----------
const CARDS = [
  { src: "card_branding.png", w: 1104, x: -250, y: -1150, z: 160, ry: 22 },
  { src: "card_google_ads.png", w: 1656, x: 200, y: -1060, z: 60, ry: -20 },
  { src: "card_website_dev.png", w: 1656, x: -190, y: -930, z: 230, ry: 18 },
  { src: "card_ui_ux_design.png", w: 1104, x: 260, y: -830, z: 140, ry: -22 },
  { src: "card_wordpress.png", w: 1104, x: -255, y: -700, z: 300, ry: 20 },
  { src: "card_shopify.png", w: 1656, x: 210, y: -620, z: 340, ry: -18 },
];
const CARD_H = 200;

const Desk: React.FC = () => {
  const f = useCurrentFrame(); // local 0..345 (global 135..480)
  const { fps } = useVideoConfig();
  const power = interpolate(f, [0, 2, 4, 7, 12], [0, 0.9, 0.3, 1, 1], clamp);
  // camera: start pushed into the screen, pull back; then slow orbit; end dive back into the screen
  const pull = ramp(f, 0, 70, 0, 1, Easing.bezier(0.22, 1, 0.36, 1));
  const dive = ramp(f, 325, 345, 0, 1, Easing.bezier(0.7, 0, 0.84, 0));
  const scale = interpolate(pull, [0, 1], [2.35, 1]) * interpolate(dive, [0, 1], [1, 4.2]);
  const ry = interpolate(f, [0, 345], [-4, -16]) * (1 - dive);
  const rx = interpolate(f, [0, 345], [6, 12]) * (1 - dive);
  const camY = interpolate(pull, [0, 1], [-260, 0]) + interpolate(f, [150, 178], [0, 260], { ...clamp, easing: INOUT }) * (1 - dive) + interpolate(dive, [0, 1], [0, -230]);
  // stars + reviews super (global 180-215 => local 45-80)
  const starsOn = (i: number) => f >= 45 + i * 5;
  const superOut = ramp(f, 150, 160, 1, 0);
  // cards (global 300.. => local 165 + i*15)
  const conv = ramp(f, 285, 305, 0, 1, INOUT); // global 420-440 converge
  const collapse = ramp(f, 305, 312, 0, 1, Easing.in(Easing.cubic)); // global 440-447
  return (
    <AbsoluteFill>
      <Studio glow={0.4 + 0.6 * power} />
      <AbsoluteFill style={{ perspective: 2200, perspectiveOrigin: "50% 40%" }}>
        <div style={{
          position: "absolute", left: 540, top: 1290, transformStyle: "preserve-3d",
          transform: `translateY(${camY}px) scale(${scale}) rotateX(${-rx}deg) rotateY(${ry}deg)`,
          transformOrigin: "0px -300px",
        }}>
          <Laptop power={power} screen={
            <div style={{ position: "absolute", inset: 0 }}>
              <Img src={staticFile("vertex/hero_desk.png")} style={{ position: "absolute", width: "100%", top: 0,
                transform: `translateY(${-interpolate(f, [90, 300], [0, 0], clamp)}px)` }} />
              {/* light leak on the screen when cards leave */}
              <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 50% 60%, rgba(80,140,255,0.6), rgba(0,0,0,0) 60%)",
                opacity: f > 160 && f < 260 ? 0.25 + 0.25 * Math.sin(f / 3) : 0 }} />
            </div>
          } />
          {/* service cards fly out of the screen */}
          {CARDS.map((c, i) => {
            const t0 = 165 + i * 15;
            const s = spring({ frame: f - t0, fps, config: { damping: 16, stiffness: 90, mass: 0.9 } });
            if (f < t0) return null;
            const w = (c.w / 720) * CARD_H;
            const sx = 0, sy = -290, sz = -10;
            let x = interpolate(s, [0, 1], [sx, c.x]);
            let y = interpolate(s, [0, 1], [sy, c.y]);
            let z = interpolate(s, [0, 1], [sz, c.z]);
            let rot = interpolate(s, [0, 1], [0, c.ry]);
            let sc = interpolate(s, [0, 1], [0.25, 1]);
            const bob = Math.sin((f + i * 20) / 18) * 10;
            y += bob * s;
            // converge into one stack, then collapse into a point
            x = interpolate(conv, [0, 1], [x, (i - 2.5) * 6]);
            y = interpolate(conv, [0, 1], [y, -900 + (i - 2.5) * 8]);
            z = interpolate(conv, [0, 1], [z, 200 + i * 4]);
            rot = interpolate(conv, [0, 1], [rot, 0]);
            sc = sc * (1 - collapse);
            return (
              <div key={i} style={{
                position: "absolute", left: x - w / 2, top: y - CARD_H / 2, width: w, height: CARD_H,
                transform: `translateZ(${z}px) rotateY(${rot}deg) scale(${sc})`,
                borderRadius: 14, overflow: "hidden",
                boxShadow: `0 30px 80px rgba(0,0,0,0.6), 0 0 ${40 + 40 * (1 - s)}px rgba(47,107,255,${0.35 + 0.4 * (1 - s)})`,
                opacity: interpolate(f - t0, [0, 3], [0, 1], clamp),
              }}>
                <Img src={staticFile(`vertex/${c.src}`)} style={{ width: "100%", height: "100%", display: "block" }} />
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(120deg,rgba(255,255,255,0.18),rgba(255,255,255,0) 40%)" }} />
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      {f >= 305 && f < 332 && (
        <div style={{ position: "absolute", left: 540 - 450, top: 640 - 450, width: 900, height: 900, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(255,255,255,1) 0%, rgba(120,170,255,0.8) 12%, rgba(47,107,255,0.25) 35%, rgba(0,0,0,0) 65%)",
          transform: `scale(${interpolate(f, [305, 311, 332], [0.05, 1, 0.2], clamp)})`, opacity: interpolate(f, [305, 311, 332], [1, 1, 0], clamp) }} />
      )}
      {/* stars & reviews super (screen space) */}
      <div style={{ position: "absolute", left: 0, right: 0, top: 250, textAlign: "center", opacity: ramp(f, 40, 48) * superOut }}>
        <div style={{ fontFamily: "Pop", fontWeight: 700, fontSize: 150, color: "#fff", lineHeight: 1, textShadow: "0 0 50px rgba(47,107,255,0.7)" }}>
          {interpolate(f, [45, 70], [0, 4.9], clamp).toFixed(1)}
        </div>
        <div style={{ marginTop: 10, fontSize: 76, letterSpacing: 8 }}>
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} style={{ color: starsOn(i) ? "#FFC93C" : "rgba(255,255,255,0.15)", display: "inline-block",
              transform: `scale(${starsOn(i) ? interpolate(f, [45 + i * 5, 50 + i * 5], [1.6, 1], clamp) : 1})`,
              textShadow: starsOn(i) ? "0 0 30px rgba(255,201,60,0.8)" : "none" }}>★</span>
          ))}
        </div>
        <div style={{ marginTop: 18, fontFamily: "Mont", fontWeight: 600, fontSize: 40, color: ICE, letterSpacing: 2, opacity: ramp(f, 78, 88) }}>
          5K+ REVIEWS · 10+ COUNTRIES
        </div>
      </div>
      {/* card stage supers */}
      <Txt size={58} y={150} weight={600} color={ICE} font="Mont" ls={4} opacity={ramp(f, 170, 180) * (1 - ramp(f, 280, 286))}>EVERYTHING YOUR BRAND NEEDS</Txt>
      <Txt size={150} y={170} opacity={ramp(f, 285, 291)} scale={ramp(f, 285, 293, 1.3, 1)}>6 services.</Txt>
      <Txt size={170} y={340} color={ELECTRIC} opacity={ramp(f, 312, 316)} scale={ramp(f, 312, 320, 1.5, 1)} shadow="0 0 60px rgba(47,107,255,0.95)">1 team.</Txt>
      <AbsoluteFill style={{ background: "#9cc2ff", opacity: interpolate(f, [338, 345], [0, 1], clamp) }} />
    </AbsoluteFill>
  );
};

// ---------- S5 brand words + striped cube (480-600) ----------
const Cube: React.FC<{ size: number; rx: number; ry: number }> = ({ size, rx, ry }) => {
  const face = (t: string, i: number) => (
    <div key={i} style={{
      position: "absolute", width: size, height: size, left: -size / 2, top: -size / 2, transform: t,
      background: `repeating-linear-gradient(${i % 2 ? 45 : -45}deg, rgba(47,107,255,0.95) 0 ${size / 14}px, rgba(0,10,40,0.15) ${size / 14}px ${size / 7}px)`,
      boxShadow: "inset 0 0 0 3px rgba(150,190,255,0.7), 0 0 80px rgba(47,107,255,0.35)",
    }} />
  );
  const h = size / 2;
  return (
    <div style={{ position: "absolute", left: 540, top: 900, transformStyle: "preserve-3d", transform: `rotateX(${rx}deg) rotateY(${ry}deg)` }}>
      {[`translateZ(${h}px)`, `rotateY(180deg) translateZ(${h}px)`, `rotateY(90deg) translateZ(${h}px)`,
        `rotateY(-90deg) translateZ(${h}px)`, `rotateX(90deg) translateZ(${h}px)`, `rotateX(-90deg) translateZ(${h}px)`].map(face)}
    </div>
  );
};

const WORDS = ["Small steps.", "Move forward.", "To grow.", "Into one."];
const Words: React.FC = () => {
  const f = useCurrentFrame(); // local 0..120
  const idx = Math.min(3, Math.floor(f / 30));
  const lf = f - idx * 30;
  const dive = ramp(f, 100, 120, 0, 1, Easing.in(Easing.cubic));
  const size = 420 * (1 + dive * 9);
  return (
    <AbsoluteFill>
      <Studio glow={0.8} />
      <AbsoluteFill style={{ background: "radial-gradient(45% 30% at 50% 47%, rgba(30,80,255,0.45), rgba(0,0,0,0) 70%)" }} />
      <AbsoluteFill style={{ perspective: 1600 }}>
        <Cube size={size} rx={-22 + f * 0.6} ry={30 + f * 1.4} />
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.25)" }} />
      <Txt size={idx === 3 ? 190 : 150} y={idx === 3 ? 1380 : 1400} color={idx === 3 ? "#fff" : "#fff"}
        scale={interpolate(lf, [0, 6], [1.45, 1], { ...clamp, easing: EXPO })} blur={interpolate(lf, [0, 5], [18, 0], clamp)}
        opacity={interpolate(lf, [0, 3], [0, 1], clamp) * (1 - dive)} shadow="0 0 60px rgba(47,107,255,0.9)">
        {WORDS[idx].split(" ").map((w, i) => <span key={i} style={{ color: i === 1 || idx === 3 && i === 1 ? ICE : "#fff" }}>{w}{" "}</span>)}
      </Txt>
      <AbsoluteFill style={{ background: "#fff", opacity: interpolate(f, [112, 120], [0, 1], clamp) }} />
    </AbsoluteFill>
  );
};

// ---------- S6+S7 work montage (600-840) ----------
const WORK = [7, 11, 20, 21, 9, 14, 2, 13, 18, 1, 6, 12, 16, 5, 8, 17];
const Work: React.FC = () => {
  const f = useCurrentFrame(); // local 0..240
  const i = Math.min(WORK.length - 1, Math.floor(f / 15));
  const lf = f - i * 15;
  const punch = interpolate(lf, [0, 6], [1.06, 1], { ...clamp, easing: EXPO });
  const slide = interpolate(lf, [0, 4], [-120, 0], { ...clamp, easing: EXPO });
  const sway = Math.sin(f / 40) * 8;
  // V-wave pixel dissolve (first 14 frames)
  const cols = 12, rows = 21;
  return (
    <AbsoluteFill>
      <Studio glow={1} />
      <AbsoluteFill style={{ perspective: 2000 }}>
        <div style={{ position: "absolute", left: 540, top: 900, transformStyle: "preserve-3d",
          transform: `rotateY(${sway}deg) rotateX(4deg) scale(${punch})` }}>
          {/* monitor */}
          <div style={{ position: "absolute", left: -510, top: -300, width: 1020, height: 600, borderRadius: 22,
            background: "#0b0d12", boxShadow: "0 0 0 2px #262a33, 0 0 160px rgba(40,100,255,0.55)", overflow: "hidden" }}>
            <div style={{ position: "absolute", left: 10, top: 10, right: 10, bottom: 10, borderRadius: 12, overflow: "hidden", background: "#fff" }}>
              <Img src={staticFile(`vertex/cs_${WORK[i]}.jpg`)} style={{ width: "100%", height: "100%", objectFit: "cover",
                transform: `translateY(${slide}px)` }} />
              {i > 0 && lf < 4 && <Img src={staticFile(`vertex/cs_${WORK[i - 1]}.jpg`)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%",
                objectFit: "cover", transform: `translateY(${interpolate(lf, [0, 4], [0, 600], clamp)}px)`, filter: "blur(6px)" }} />}
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(125deg,rgba(255,255,255,0.12),rgba(255,255,255,0) 35%)" }} />
            </div>
          </div>
          <div style={{ position: "absolute", left: -60, top: 300, width: 120, height: 150, background: "linear-gradient(#15181e,#08090b)" }} />
          <div style={{ position: "absolute", left: -220, top: 440, width: 440, height: 22, borderRadius: 11, background: "#111318" }} />
        </div>
      </AbsoluteFill>
      <Txt size={128} y={170} opacity={ramp(f, 0, 4)} scale={ramp(f, 0, 8, 1.3, 1)}>Real brands.</Txt>
      <Txt size={128} y={310} color={ELECTRIC} opacity={ramp(f, 120, 124)} scale={ramp(f, 120, 128, 1.3, 1)}
        shadow="0 0 50px rgba(47,107,255,0.9)">Real results.</Txt>
      <div style={{ position: "absolute", left: 90, top: 1330, fontFamily: "Mont", fontWeight: 800, fontSize: 120, color: "#fff", letterSpacing: -2 }}>
        {String(i + 1).padStart(2, "0")}<span style={{ fontSize: 50, color: ICE, fontWeight: 500 }}> / {WORK.length}</span>
      </div>
      <div style={{ position: "absolute", left: 90, top: 1480, fontFamily: "Mont", fontWeight: 600, fontSize: 40, color: ICE, letterSpacing: 3,
        opacity: ramp(f, 180, 190) }}>TRUSTED ACROSS 10+ COUNTRIES</div>
      {/* dissolve in */}
      {f < 16 && Array.from({ length: cols * rows }).map((_, k) => {
        const cx = k % cols, cy = Math.floor(k / cols);
        const order = Math.abs(cx - (cols - 1) / 2) * 1.2 + (rows - cy) * 0.55; // V-shaped wave from bottom centre
        const t0 = order * 0.9 + random(`p${k}`) * 3;
        const on = f < t0;
        return on ? <div key={k} style={{ position: "absolute", left: cx * 90, top: cy * 92, width: 91, height: 93, background: k % 3 ? "#cfe0ff" : "#ffffff" }} /> : null;
      })}
    </AbsoluteFill>
  );
};

// ---------- S8+S9 lines: strategy -> execution, converge (840-1035) ----------
const Lines: React.FC = () => {
  const f = useCurrentFrame(); // local 0..195 (global 840..1035)
  const conv = ramp(f, 150, 180, 0, 1, Easing.bezier(0.6, 0, 0.9, 0.4));
  const dark = ramp(f, 180, 183, 0, 1, Easing.linear);
  const N = 34, P = { x: 540, y: 960 };
  const paths = Array.from({ length: N }).map((_, k) => {
    const pts: string[] = [];
    for (let s = 0; s <= 24; s++) {
      const u = s / 24;
      const x0 = -80 + u * 1240;
      const base = 380 + k * 34;
      const wave = Math.sin(u * 5.5 + f / 16 + k * 0.23) * (90 + k * 2) + Math.sin(u * 2.2 - f / 30 + k * 0.11) * 60;
      let x = x0, y = base + wave;
      // converge to the vertex point: endpoints pulled harder
      x = x + (P.x - x) * conv;
      y = y + (P.y - y) * conv;
      pts.push(`${s ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(" ");
  });
  const draw = ramp(f, 0, 30, 0, 1, INOUT);
  return (
    <AbsoluteFill style={{ background: "#01030a" }}>
      {dark < 1 && <>
        <AbsoluteFill style={{ background: `radial-gradient(60% 40% at 50% 50%, rgba(20,60,200,${0.35 + conv * 0.4}), rgba(0,0,0,0) 70%)` }} />
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
          <defs>
            <linearGradient id="lg" x1="0" x2="1"><stop offset="0" stopColor="#0b2a8a" /><stop offset="0.5" stopColor="#5d8cff" /><stop offset="1" stopColor="#0b2a8a" /></linearGradient>
          </defs>
          {paths.map((d, k) => (
            <path key={k} d={d} fill="none" stroke="url(#lg)" strokeWidth={1.6 + (k % 5 === 0 ? 1.4 : 0) + conv * 2}
              strokeDasharray="1600" strokeDashoffset={1600 * (1 - draw)} opacity={0.45 + 0.5 * conv}
              style={{ filter: k % 6 === 0 ? "drop-shadow(0 0 8px #3b74ff)" : undefined }} />
          ))}
        </svg>
        <div style={{ position: "absolute", left: 0, right: 0, top: 260, textAlign: "center", fontFamily: "Mont", color: "#fff",
          opacity: 1 - ramp(f, 140, 152) }}>
          <div style={{ fontSize: 80, fontWeight: 300, letterSpacing: 2, opacity: ramp(f, 10, 18), transform: `translateY(${ramp(f, 10, 20, 30, 0)}px)` }}>
            FROM <b style={{ fontWeight: 800 }}>STRATEGY</b>
          </div>
          <div style={{ fontSize: 80, fontWeight: 300, letterSpacing: 2, opacity: ramp(f, 45, 53), transform: `translateY(${ramp(f, 45, 55, 30, 0)}px)` }}>
            TO <b style={{ fontWeight: 800, color: ICE }}>EXECUTION</b>
          </div>
        </div>
        <Txt size={92} y={1500} font="Mont" weight={800} ls={0} opacity={ramp(f, 85, 93) * (1 - ramp(f, 140, 150))}
          scale={ramp(f, 85, 95, 1.2, 1)}>We handle everything.</Txt>
        {/* vertex point glow */}
        <div style={{ position: "absolute", left: P.x - 8, top: P.y - 8, width: 16, height: 16, borderRadius: 8, background: "#fff",
          opacity: conv, boxShadow: `0 0 ${40 + 120 * conv}px ${10 + 40 * conv}px rgba(80,140,255,0.9)` }} />
      </>}
      {dark >= 1 && (
        <div style={{ position: "absolute", left: P.x - 2, top: P.y - 2, width: 4, height: 4, borderRadius: 2, background: "#9cc2ff",
          boxShadow: "0 0 20px 6px rgba(80,140,255,0.6)" }} />
      )}
    </AbsoluteFill>
  );
};

// ---------- S10 logo (1035-1110) ----------
// Logo geometry traced from the site logo (183px box): blue stroke, navy stroke, dot.
const LogoMark: React.FC<{ f: number }> = ({ f }) => {
  const meet = 6; // frames to slam
  const tb = ramp(f, 0, meet, 0, 1, Easing.bezier(0.5, 0, 0.75, 0));
  const blueOff = (1 - tb) * 900, navyOff = (1 - tb) * 900;
  const dotY = f < 15 ? -900 : interpolate(spring({ frame: f - 15, fps: 30, config: { damping: 9, stiffness: 180 } }), [0, 1], [-500, 0]);
  return (
    <svg viewBox="0 0 183 130" width={720} height={511} style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2f6bff" /><stop offset="1" stopColor={BLUE} /></linearGradient>
      </defs>
      <g transform={`translate(${-blueOff * 0.5},${-blueOff})`}>
        <polygon points="12,17 56,17 109,108 65,108" fill="url(#gb)" />
      </g>
      <g transform={`translate(${navyOff * 0.35},${-navyOff})`}>
        <polygon points="120,17 140,60 110,108 88,72" fill="#123a9c" />
      </g>
      {f >= 15 && <circle cx={147} cy={98 + dotY / 4} r={10} fill="#1d47b8" />}
    </svg>
  );
};

const Logo: React.FC = () => {
  const f = useCurrentFrame(); // local 0..75
  const flash = interpolate(f, [6, 7, 14], [0, 0.9, 0], clamp);
  const ring = ramp(f, 6, 30, 0, 1);
  return (
    <AbsoluteFill style={{ background: "#01030a" }}>
      <AbsoluteFill style={{ background: `radial-gradient(55% 32% at 50% 40%, rgba(30,80,255,${0.15 + 0.35 * ramp(f, 6, 20)}), rgba(0,0,0,0) 70%)` }} />
      <div style={{ position: "absolute", left: 540 - 400 * ring, top: 760 - 400 * ring, width: 800 * ring, height: 800 * ring, borderRadius: "50%",
        border: `${6 * (1 - ring) + 1}px solid rgba(120,170,255,${1 - ring})`, opacity: f >= 6 ? 1 : 0 }} />
      <div style={{ position: "absolute", left: 180, top: 520, transform: `scale(${interpolate(f, [6, 10, 75], [1.06, 1, 0.96], clamp)})`, transformOrigin: "50% 60%" }}>
        <div style={{ filter: "drop-shadow(0 0 40px rgba(47,107,255,0.75))" }}><LogoMark f={f} /></div>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1090, textAlign: "center", fontFamily: "Mont", fontWeight: 800, fontSize: 130,
        color: "#fff", letterSpacing: interpolate(f, [22, 40], [60, 14], { ...clamp, easing: EXPO }), opacity: ramp(f, 22, 30) }}>VERTEX</div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1240, textAlign: "center", fontFamily: "Mont", fontWeight: 500, fontSize: 46,
        color: ICE, letterSpacing: 38, opacity: ramp(f, 30, 38) }}>VISION</div>
      <Txt size={62} y={1450} weight={600} opacity={ramp(f, 42, 52)} dy={ramp(f, 42, 54, 30, 0)}>Every vision needs a vertex.</Txt>
      <AbsoluteFill style={{ background: "#cfe0ff", opacity: flash }} />
    </AbsoluteFill>
  );
};

// ---------- S11 CTA phone (1110-1200) ----------
const Cta: React.FC = () => {
  const f = useCurrentFrame(); // local 0..90
  const { fps } = useVideoConfig();
  const rise = spring({ frame: f, fps, config: { damping: 18, stiffness: 80 } });
  const tap = 35;
  const pressed = f >= tap && f < tap + 6;
  const ripple = ramp(f, tap, tap + 18, 0, 1);
  const scroll = interpolate(f, [5, 30], [0, 120], { ...clamp, easing: INOUT });
  return (
    <AbsoluteFill>
      <Studio glow={0.9} />
      <AbsoluteFill style={{ perspective: 2200 }}>
        <div style={{ position: "absolute", left: 540 - 215, top: 260, width: 430, height: 900, transformStyle: "preserve-3d",
          transform: `translateY(${(1 - rise) * 1200}px) rotateY(${interpolate(f, [0, 90], [-14, -6])}deg) rotateX(6deg)` }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 62, background: "#0d0f14",
            boxShadow: "inset 0 0 0 3px #343a45, 0 0 120px rgba(40,100,255,0.55), 0 60px 120px rgba(0,0,0,0.8)" }}>
            <div style={{ position: "absolute", left: 16, top: 16, right: 16, bottom: 16, borderRadius: 48, overflow: "hidden", background: "#000" }}>
              <Img src={staticFile("vertex/hero_mob.png")} style={{ width: "100%", transform: `translateY(${-scroll}px)` }} />
              {/* CTA button on the phone */}
              <div style={{ position: "absolute", left: 34, right: 34, bottom: 60, height: 96, borderRadius: 48,
                background: `linear-gradient(90deg, ${BLUE}, ${ELECTRIC})`, display: "flex", alignItems: "center", justifyContent: "center",
                fontFamily: "Pop", fontWeight: 700, fontSize: 34, color: "#fff", boxShadow: "0 0 40px rgba(47,107,255,0.8)",
                transform: `scale(${pressed ? 0.93 : 1})`, opacity: ramp(f, 14, 20) }}>Book An Appointment →</div>
              {f >= tap && <div style={{ position: "absolute", left: 199 - 140 * ripple, top: 760 - 140 * ripple, width: 280 * ripple, height: 280 * ripple,
                borderRadius: "50%", background: `rgba(255,255,255,${0.5 * (1 - ripple)})` }} />}
            </div>
            <div style={{ position: "absolute", left: "50%", top: 30, width: 110, height: 30, marginLeft: -55, borderRadius: 15, background: "#000" }} />
          </div>
        </div>
      </AbsoluteFill>
      {/* finger */}
      <div style={{ position: "absolute", left: 470, top: interpolate(f, [22, tap, tap + 12], [1500, 1040, 1080], { ...clamp, easing: EXPO }),
        width: 120, height: 120, borderRadius: 60, background: "rgba(255,255,255,0.22)", boxShadow: "0 0 0 3px rgba(255,255,255,0.5)",
        opacity: interpolate(f, [22, 26, 55, 62], [0, 1, 1, 0], clamp) }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 110, display: "flex", justifyContent: "center", opacity: ramp(f, 0, 10) }}>
        <svg viewBox="0 0 183 130" width={150} height={106}>
          <polygon points="12,17 56,17 109,108 65,108" fill={ELECTRIC} />
          <polygon points="120,17 140,60 110,108 88,72" fill="#1d3f9e" />
          <circle cx={147} cy={98} r={10} fill="#1d3f9e" />
        </svg>
      </div>
      <Txt size={70} y={1260} font="Mont" weight={800} ls={0} opacity={ramp(f, 45, 53)} dy={ramp(f, 45, 55, 30, 0)}>thevertexvision.com</Txt>
      <Txt size={42} y={1360} font="Mont" weight={500} color={ICE} ls={2} opacity={ramp(f, 52, 60)}>@thevertexvisionn · Karachi → worldwide</Txt>
      <AbsoluteFill style={{ background: "#000", opacity: interpolate(f, [80, 90], [0, 1], clamp) }} />
    </AbsoluteFill>
  );
};

export const VertexFilm: React.FC = () => (
  <AbsoluteFill style={{ background: "#000" }}>
    <style>{fontFaces}</style>
    <Sequence from={0} durationInFrames={90}><Hook /></Sequence>
    <Sequence from={90} durationInFrames={45}><Typing /></Sequence>
    <Sequence from={135} durationInFrames={345}><Desk /></Sequence>
    <Sequence from={480} durationInFrames={120}><Words /></Sequence>
    <Sequence from={600} durationInFrames={240}><Work /></Sequence>
    <Sequence from={840} durationInFrames={195}><Lines /></Sequence>
    <Sequence from={1035} durationInFrames={75}><Logo /></Sequence>
    <Sequence from={1110} durationInFrames={90}><Cta /></Sequence>
    <Vignette />
    <Grain />
  </AbsoluteFill>
);
