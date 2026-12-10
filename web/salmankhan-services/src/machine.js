/* The Coin Machine — salmankhan.services
   This scene shows ad budget (amber coins) running through a marble-run machine: split across
   Meta / Google / Microsoft, leaking where tracking loses the signal, sealed by server-side
   tracking, then multiplied into return (green coins) at the register.
   Motion is mechanical and gravitational: coins roll, drop and clink; the clamp snaps; nothing idles-spins.
   Scroll owns the story state; the render loop only animates coins. */
import * as THREE from './vendor/three.module.min.js';
import { RoomEnvironment } from './vendor/RoomEnvironment.js';

const story = document.getElementById('story');
const canvas = document.getElementById('machine');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const params = new URLSearchParams(location.search);
const POSTER = params.has('poster');            // used once to render the static fallback image
const PART = params.get('part');                // used once to render the part icons for inner pages

function webglOK() {
  try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
}
if (story && canvas && webglOK() && (!reduce || POSTER || PART)) start();

function start() {
  document.documentElement.classList.add('has-machine');

  /* ---------- renderer / scene ---------- */
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: POSTER || !!PART });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, POSTER || PART ? 2 : 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;

  scene.add(new THREE.HemisphereLight(0xffffff, 0xd8d2c4, 1.25));
  const sun = new THREE.DirectionalLight(0xfff6e8, 2.2);
  sun.position.set(9, 22, 14);
  sun.target.position.set(3, 4, 0);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -10, near: 1, far: 60 });
  sun.shadow.bias = -0.0008;
  sun.shadow.normalBias = 0.03;
  scene.add(sun, sun.target);

  const C = { paper: 0xf4f1e8, board: 0xfbfaf5, ink: 0x1a1e1c, rail: 0x262b28, peg: 0xe9e5d8, sig: 0x12a873, amber: 0xe6a23a, green: 0x2fd391, dark: 0x0f1311 };
  const mat = {
    board: new THREE.MeshStandardMaterial({ color: C.board, roughness: .82 }),
    paper: new THREE.MeshStandardMaterial({ color: C.paper, roughness: .95 }),
    ink: new THREE.MeshStandardMaterial({ color: C.ink, roughness: .55, metalness: .1 }),
    peg: new THREE.MeshStandardMaterial({ color: C.peg, roughness: .9 }),
    rail: new THREE.MeshStandardMaterial({ color: 0x5b625e, roughness: .45, metalness: .35 }),
    dot: new THREE.MeshStandardMaterial({ color: 0xb9b2a0, roughness: 1 }),
    sig: new THREE.MeshStandardMaterial({ color: C.sig, roughness: .4, metalness: .15 }),
    hole: new THREE.MeshStandardMaterial({ color: C.dark, roughness: 1 }),
    amberCoin: new THREE.MeshStandardMaterial({ color: C.amber, roughness: .32, metalness: .75 }),
    greenCoin: new THREE.MeshStandardMaterial({ color: C.green, roughness: .3, metalness: .6 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .1, metalness: 0, transparent: true, opacity: .18 }),
  };
  const shadowy = (m) => { m.castShadow = true; m.receiveShadow = true; return m; };
  function box(w, h, d, m, x, y, z) { const o = shadowy(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)); o.position.set(x, y, z); scene.add(o); return o; }

  /* ---------- geometry of the machine ---------- */
  const R = 0.42, T = 0.11;                       // coin radius / thickness
  const LANES = [-2.4, 0, 2.4];                   // Meta, Google, Microsoft (z)
  const HOP = new THREE.Vector3(-3.7, 12.55, 0);  // hopper outlet
  const SEGS = [                                  // roll segments, same for each lane (x,y)
    [[-3, 10], [3, 8.2]],
    [[3, 7.3], [-3, 5.5]],                        // the leaking segment
    [[-3, 4.6], [3, 2.8]],
  ];
  const GAP = [0.41, 0.59];                       // gap along segment 2 (fraction)
  const MOUTH = new THREE.Vector3(4.75, 2.45, 0);
  const SPOUT = new THREE.Vector3(7.45, 0.95, 0);

  // base slab + pegboard back wall
  box(19, .5, 9.6, mat.paper, 3.4, -.25, 0);
  const wall = box(10.4, 14.6, .3, mat.peg, -.3, 7.3, -3.65);
  {
    const pegs = new THREE.InstancedMesh(new THREE.CylinderGeometry(.05, .05, .05, 10), mat.dot, 200);
    const m = new THREE.Matrix4(), q = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0));
    let n = 0;
    for (let i = 0; i < 14; i++) for (let j = 0; j < 14 && n < 200; j++) {
      m.compose(new THREE.Vector3(-5 + i * .72, .8 + j * .98, -3.48), q, new THREE.Vector3(1, 1, 1)); pegs.setMatrixAt(n++, m);
    }
    pegs.count = n; scene.add(pegs);
  }

  // tracks: board + two rails, posts to the wall
  const tracks = [];
  function track(a, b, z, from = 0, to = 1) {
    const A = new THREE.Vector3(a[0] + (b[0] - a[0]) * from, a[1] + (b[1] - a[1]) * from, z);
    const B = new THREE.Vector3(a[0] + (b[0] - a[0]) * to, a[1] + (b[1] - a[1]) * to, z);
    const len = A.distanceTo(B), mid = A.clone().add(B).multiplyScalar(.5);
    const g = new THREE.Group(); g.position.copy(mid);
    g.rotation.z = Math.atan2(B.y - A.y, B.x - A.x);
    const board = shadowy(new THREE.Mesh(new THREE.BoxGeometry(len, .12, 1.12), mat.board)); board.position.y = -.06;
    const r1 = shadowy(new THREE.Mesh(new THREE.BoxGeometry(len, .14, .05), mat.rail)); r1.position.set(0, .05, .55);
    const r2 = r1.clone(); r2.position.z = -.56;
    g.add(board, r1, r2); scene.add(g); tracks.push(g); return g;
  }
  LANES.forEach((z) => {
    SEGS.forEach((s, i) => {
      if (i === 1) { track(s[0], s[1], z, 0, GAP[0]); track(s[0], s[1], z, GAP[1], 1); }
      else track(s[0], s[1], z);
      // bracket from segment ends back to the wall
      [s[0], s[1]].forEach((p) => {
        const len = Math.abs(-3.5 - z);
        const arm = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(.05, .05, len, 8), mat.ink));
        arm.rotation.x = Math.PI / 2; arm.position.set(p[0], p[1] - .2, (z - 3.5) / 2); scene.add(arm);
      });
    });
  });

  // hopper (open funnel) + splitter wedge
  const hopper = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(1.95, .55, 1.9, 40, 1, true), new THREE.MeshStandardMaterial({ color: C.ink, roughness: .5, side: THREE.DoubleSide })));
  hopper.position.set(HOP.x, HOP.y + .95, 0); scene.add(hopper);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.95, .07, 10, 48), mat.sig); rim.rotation.x = Math.PI / 2; rim.position.set(HOP.x, HOP.y + 1.9, 0); scene.add(rim);
  const splitter = shadowy(new THREE.Mesh(new THREE.ConeGeometry(.5, .55, 4), mat.sig)); splitter.position.set(HOP.x + .2, 11.4, 0); splitter.rotation.y = Math.PI / 4; scene.add(splitter);
  // budget resting in the hopper
  {
    const rest = new THREE.InstancedMesh(new THREE.CylinderGeometry(R, R, T, 28), mat.amberCoin, 9);
    const m = new THREE.Matrix4();
    for (let i = 0; i < 9; i++) {
      const a = i * 2.3, rr = .35 + (i % 3) * .38;
      m.compose(new THREE.Vector3(HOP.x + Math.cos(a) * rr, HOP.y + 1.2 + (i % 4) * .14, Math.sin(a) * rr),
        new THREE.Quaternion().setFromEuler(new THREE.Euler(.5 * Math.sin(i), a, .5 * Math.cos(i * 1.7))), new THREE.Vector3(1, 1, 1));
      rest.setMatrixAt(i, m);
    }
    rest.castShadow = true; scene.add(rest);
  }

  // the clamp that seals the leak (one per lane, drops in)
  const clamps = LANES.map((z) => {
    const s = SEGS[1], u = (GAP[0] + GAP[1]) / 2;
    const g = new THREE.Group();
    g.position.set(s[0][0] + (s[1][0] - s[0][0]) * u, s[0][1] + (s[1][1] - s[0][1]) * u, z);
    g.rotation.z = Math.atan2(s[1][1] - s[0][1], s[1][0] - s[0][0]);
    const sleeve = shadowy(new THREE.Mesh(new THREE.BoxGeometry(1.75, .16, 1.32), mat.sig)); sleeve.position.y = -.07;
    const w1 = shadowy(new THREE.Mesh(new THREE.BoxGeometry(1.75, .3, .1), mat.sig)); w1.position.set(0, .12, .64);
    const w2 = w1.clone(); w2.position.z = -.64;
    const bolt = new THREE.Mesh(new THREE.CylinderGeometry(.09, .09, 1.5, 12), mat.ink); bolt.rotation.x = Math.PI / 2; bolt.position.y = .34;
    g.add(sleeve, w1, w2, bolt); g.userData.base = g.position.y; scene.add(g); return g;
  });

  // register (multiplier) + display + spout + tray
  box(3.2, 2.4, 7.4, mat.ink, 5.6, 1.2, 0);
  box(1.3, .06, 6.6, mat.hole, 4.75, 2.42, 0);                               // coin mouth
  const screen = box(.06, .9, 2.6, new THREE.MeshStandardMaterial({ color: 0x0b2a1e, emissive: 0x0d6b47, emissiveIntensity: .6, roughness: .4 }), 7.22, 1.55, 2.1);
  const spout = shadowy(new THREE.Mesh(new THREE.CylinderGeometry(.42, .55, .9, 24, 1, true), new THREE.MeshStandardMaterial({ color: C.sig, roughness: .4, side: THREE.DoubleSide })));
  spout.rotation.z = Math.PI / 2; spout.position.copy(SPOUT).add(new THREE.Vector3(-.15, 0, 0)); scene.add(spout);
  box(4.4, .14, 7.2, mat.board, 10.1, .07, 0);                                // tray
  const STACKS = []; [8.7, 10.0, 11.3].forEach((x) => [-2.5, -.85, .85, 2.5].forEach((z) => STACKS.push(new THREE.Vector3(x, .14, z))));

  /* ---------- coins ---------- */
  const coinGeo = new THREE.CylinderGeometry(R, R, T, 32);
  const MAXA = 180, MAXG = 160, MAXS = 12 * 9;
  const amber = new THREE.InstancedMesh(coinGeo, mat.amberCoin, MAXA); amber.castShadow = true; amber.frustumCulled = false;
  const green = new THREE.InstancedMesh(coinGeo, mat.greenCoin, MAXG); green.castShadow = true; green.frustumCulled = false;
  const stack = new THREE.InstancedMesh(coinGeo, mat.greenCoin, MAXS); stack.castShadow = true; stack.receiveShadow = true;
  [amber, green, stack].forEach((m) => { m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); scene.add(m); });

  // a lane route: list of legs {kind:'fall'|'roll', A, B, dur}
  function legFall(A, B, hop) { return { kind: 'fall', A, B, hop: hop || .25, dur: .32 + Math.sqrt(Math.max(.05, A.y - B.y)) * .2 }; }
  function legRoll(A, B, seg) { return { kind: 'roll', A, B, seg, dur: A.distanceTo(B) / 3.4 }; }
  const routes = LANES.map((z) => {
    const L = [];
    const v = (p, dy = 0) => new THREE.Vector3(p[0], p[1] + R + dy, z);
    L.push(legFall(HOP.clone().setY(HOP.y + .2), v(SEGS[0][0]), .5));
    SEGS.forEach((s, i) => {
      L.push(legRoll(v(s[0]), v(s[1]), i));
      const next = SEGS[i + 1];
      if (next) L.push(legFall(v([s[1][0] + Math.sign(s[1][0]) * .35, s[1][1]]), v(next[0]), .15));
    });
    const end = SEGS[2][1];
    L.push(legFall(v([end[0] + .3, end[1]]), new THREE.Vector3(MOUTH.x, MOUTH.y, z * .9), .35));
    let t = 0; L.forEach((l) => { l.t0 = t; t += l.dur; }); L.total = t;
    return L;
  });

  const coins = [], greens = [];
  let lost = 0, dropped = 0;
  function spawn(byUser) {
    if (coins.length >= MAXA) return;
    const lane = Math.floor(Math.random() * 3);
    coins.push({ lane, t: 0, leak: Math.random() < state.leakProb, spin: Math.random() * 6, falling: null, user: !!byUser });
    if (byUser) dropped++;
  }
  function emitGreen() {
    if (greens.length >= MAXG) return;
    const si = Math.floor(Math.random() * STACKS.length), to = STACKS[si].clone();
    to.y = .2 + stackHeights[si] * T;
    greens.push({ t: 0, A: SPOUT.clone().add(new THREE.Vector3(.5, 0, (Math.random() - .5) * .4)), B: to, dur: .55 + Math.random() * .2, spin: Math.random() * 6 });
  }

  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), P = new THREE.Vector3(), S1 = new THREE.Vector3(1, 1, 1), S0 = new THREE.Vector3(0, 0, 0);
  const upright = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.PI / 2, 0, 0));   // coin face toward z, rolls along x
  function placeRolling(inst, i, pos, angle, tilt) {
    E.set(0, 0, angle); Q.setFromEuler(E).multiply(upright);
    if (tilt) Q.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), tilt));
    M.compose(pos, Q, S1); inst.setMatrixAt(i, M);
  }

  /* ---------- story state (driven by scroll) ---------- */
  const state = { s: 0, patch: 0, spend: 18, roas: 1.4, leakProb: .38, rate: 1.6 };
  const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  const lerp = (a, b, t) => a + (b - a) * t;
  function applyStory(s) {
    state.s = s;
    state.patch = smooth(3.35, 3.8, s);
    const grow = smooth(4.1, 4.75, s);
    state.spend = lerp(18, 55, grow);
    state.roas = lerp(1.4, 3.8, grow);
    state.leakProb = .38 * (1 - state.patch);
    state.rate = 2.2 + state.spend / 55 * 4.6;
  }

  // camera keyframes: [s, target x,y,z, frustum height]
  const KF = [
    [0.0, 2.8, 7.1, 0, 23],
    [0.8, 2.8, 7.1, 0, 23],
    [1.55, -2.4, 11.2, 0, 11],
    [2.55, -.2, 8.4, 0, 12],
    [3.55, .2, 6.5, .6, 11.5],
    [4.5, 7.4, 2.2, 0, 10.5],
    [5.2, 3.2, 6.2, 0, 20],
  ];
  const camDir = new THREE.Vector3(1, .74, 1.18).normalize();
  const camera = new THREE.OrthographicCamera(-10, 10, 10, -10, .1, 300);
  const target = new THREE.Vector3(); let frustH = 20;
  function cameraAt(s) {
    let i = 0; while (i < KF.length - 2 && s > KF[i + 1][0]) i++;
    const a = KF[i], b = KF[i + 1];
    const t = smooth(a[0], b[0], s);
    target.set(lerp(a[1], b[1], t), lerp(a[2], b[2], t), lerp(a[3], b[3], t));
    frustH = lerp(a[4], b[4], t);
  }
  let W = 1, H = 1, mobile = false;
  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  function updateCamera() {
    const aspect = W / H, hh = frustH / 2, hw = hh * aspect;
    let sx = 0, sy = 0;
    if (!mobile) sx = -hw * .42; else sy = -hh * .28;         // leave room for the text column / cards
    if (PART) { sx = 0; sy = 0; }
    camera.left = -hw + sx; camera.right = hw + sx; camera.top = hh + sy; camera.bottom = -hh + sy;
    const par = new THREE.Vector3(pointer.sx * 1.2, pointer.sy * .5, -pointer.sx * 1.2);
    camera.position.copy(target).add(camDir.clone().multiplyScalar(80)).add(par);
    camera.lookAt(target);
    camera.updateProjectionMatrix();
  }
  function resize() {
    const r = canvas.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height); mobile = W < 861;
    renderer.setSize(W, H, false);
  }
  addEventListener('resize', resize); resize();

  /* ---------- labels (HTML, projected) ---------- */
  const tags = {};
  document.querySelectorAll('[data-tag]').forEach((el) => { tags[el.dataset.tag] = el; });
  const anchors = {
    spend: new THREE.Vector3(HOP.x, HOP.y + 2.9, 0),
    meta: new THREE.Vector3(-3.2, 10.9, LANES[0]), google: new THREE.Vector3(-3.2, 10.9, LANES[1]), microsoft: new THREE.Vector3(-3.2, 10.9, LANES[2]),
    leak: new THREE.Vector3(0, 7.2, LANES[2] + .4),
    ret: new THREE.Vector3(5.6, 3.3, 3.2),
  };
  const meterBox = document.querySelector('.meter');
  const meter = { spend: document.querySelector('[data-m="spend"]'), roas: document.querySelector('[data-m="roas"]'), lost: document.querySelector('[data-m="lost"]') };
  function updateTags() {
    const v = new THREE.Vector3();
    for (const k in anchors) {
      const el = tags[k]; if (!el) continue;
      v.copy(anchors[k]).project(camera);
      const x = (v.x * .5 + .5) * W, y = (-v.y * .5 + .5) * H;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      el.classList.toggle('off', x < 8 || x > W - 8 || y < 70 || y > H - 8);
    }
    const sp = '$' + Math.round(state.spend) + 'K/mo', ro = state.roas.toFixed(1) + '×';
    if (tags.spend) tags.spend.querySelector('b').textContent = sp;
    if (tags.ret) tags.ret.querySelector('b').textContent = ro;
    if (tags.leak) tags.leak.classList.toggle('sealed', state.patch > .6);
    if (meter.spend) meter.spend.textContent = sp;
    if (meter.roas) meter.roas.textContent = ro;
    if (meter.lost) meter.lost.textContent = lost;
    if (meterBox) meterBox.classList.toggle('early', state.s < .9);
  }

  /* ---------- scroll -> story position ---------- */
  const steps = [...story.querySelectorAll('.beat')];
  function readScroll() {
    const mid = innerHeight * .55; let s = 0;
    steps.forEach((el) => { const r = el.getBoundingClientRect(); s += Math.min(1, Math.max(0, (mid - r.top) / r.height)); });
    if (POSTER) s = parseFloat(params.get('poster')) || 4.9;
    applyStory(s);
  }
  addEventListener('scroll', readScroll, { passive: true });

  if (matchMedia('(pointer: fine)').matches) {
    addEventListener('pointermove', (e) => { pointer.x = e.clientX / innerWidth - .5; pointer.y = e.clientY / innerHeight - .5; }, { passive: true });
  }
  canvas.addEventListener('pointerdown', () => { for (let i = 0; i < 3; i++) setTimeout(() => spawn(true), i * 90); hintDone(); });
  const hint = document.querySelector('.drop-hint');
  function hintDone() { if (hint) hint.classList.add('used'); }
  document.querySelector('.drop-btn')?.addEventListener('click', () => { for (let i = 0; i < 5; i++) setTimeout(() => spawn(true), i * 110); hintDone(); });

  /* ---------- simulation ---------- */
  const stackHeights = STACKS.map(() => 0);
  let shown = 0, spawnAcc = 0, greenAcc = 0;
  function stackTarget() { return Math.round(state.roas * 9); }   // 13 at 1.4×, 34 at 3.8×

  function sim(dt) {
    spawnAcc += dt * state.rate;
    while (spawnAcc > 1) { spawn(); spawnAcc -= 1; }

    let ai = 0;
    for (let k = coins.length - 1; k >= 0; k--) {
      const c = coins[k];
      if (c.falling) {                         // lost through the leak
        const f = c.falling; f.t += dt; f.v.y -= 22 * dt;
        f.p.addScaledVector(f.v, dt); c.spin += dt * 9;
        if (f.p.y < -6) { coins.splice(k, 1); continue; }
        placeRolling(amber, ai++, f.p, c.spin, c.spin * .7); continue;
      }
      c.t += dt;
      const route = routes[c.lane];
      if (c.t >= route.total) {                // into the register
        coins.splice(k, 1); greenAcc += state.roas; continue;
      }
      let leg = route[0]; for (let j = 0; j < route.length; j++) if (c.t >= route[j].t0) leg = route[j];
      const u = (c.t - leg.t0) / leg.dur;
      if (leg.kind === 'roll') {
        P.lerpVectors(leg.A, leg.B, u);
        if (leg.seg === 1 && u > GAP[0] && u < GAP[1]) {
          if (c.leak && state.patch < .5) {    // falls through the hole
            c.falling = { t: 0, p: P.clone(), v: new THREE.Vector3(-1.4, -1, (Math.random() - .5) * 1.5) }; lost++;
            placeRolling(amber, ai++, P, 0); continue;
          }
          if (state.patch < .5) P.y += Math.sin(Math.PI * (u - GAP[0]) / (GAP[1] - GAP[0])) * .22;  // hop the gap
        }
        const dist = (c.t - leg.t0) * 3.4;
        placeRolling(amber, ai++, P, -Math.sign(leg.B.x - leg.A.x) * dist / R + c.spin);
      } else {
        P.lerpVectors(leg.A, leg.B, u);
        P.y = leg.A.y + (leg.B.y - leg.A.y) * u * u + leg.hop * 4 * u * (1 - u);
        placeRolling(amber, ai++, P, c.spin + u * 4, Math.sin(u * Math.PI) * .25);
      }
    }
    amber.count = ai; amber.instanceMatrix.needsUpdate = true;

    while (greenAcc >= 1) { emitGreen(); greenAcc -= 1; }
    let gi = 0;
    for (let k = greens.length - 1; k >= 0; k--) {
      const g = greens[k]; g.t += dt; const u = g.t / g.dur;
      if (u >= 1) { greens.splice(k, 1); continue; }
      P.lerpVectors(g.A, g.B, u); P.y = g.A.y + (g.B.y - g.A.y) * u + 1.6 * 4 * u * (1 - u);
      E.set(g.spin + u * 9, 0, u * 3); Q.setFromEuler(E); M.compose(P, Q, S1); green.setMatrixAt(gi++, M);
    }
    green.count = gi; green.instanceMatrix.needsUpdate = true;

    // stacks ease toward the target total (mechanical: one coin at a time)
    const tgt = stackTarget();
    if (shown < tgt) shown = Math.min(tgt, shown + dt * 14); else if (shown > tgt) shown = Math.max(tgt, shown - dt * 20);
    const n = Math.floor(shown);
    STACKS.forEach((_, i) => { stackHeights[i] = Math.floor(n / STACKS.length) + (i < n % STACKS.length ? 1 : 0); });
    let si = 0;
    STACKS.forEach((base, i) => {
      for (let h = 0; h < stackHeights[i]; h++) {
        P.set(base.x + Math.sin(h * 1.7 + i) * .03, base.y + T / 2 + h * T, base.z + Math.cos(h * 2.3 + i) * .03);
        E.set(0, h * .7 + i, 0); Q.setFromEuler(E); M.compose(P, Q, S1); stack.setMatrixAt(si++, M);
      }
    });
    stack.count = si; stack.instanceMatrix.needsUpdate = true;

    // clamp drops in with a mechanical snap (overshoot then settle)
    const p = state.patch;
    const drop = p >= 1 ? 0 : (1 - p) * 4.5 - Math.sin(p * Math.PI) * .25;
    clamps.forEach((g, i) => { g.position.y = g.userData.base + Math.max(-.08, drop + i * .25 * (1 - p)); g.visible = p > .02; });
    screen.material.emissiveIntensity = .45 + state.roas * .12;
  }

  /* ---------- loop ---------- */
  let running = false, last = 0, visible = true;
  function frame(now) {
    if (!running) return;
    const dt = Math.min(.05, (now - last) / 1000 || .016); last = now;
    pointer.sx += (pointer.x - pointer.sx) * .05; pointer.sy += (pointer.y - pointer.sy) * .05;
    cameraAt(state.s); updateCamera();
    sim(dt);
    renderer.render(scene, camera);
    updateTags();
    requestAnimationFrame(frame);
  }
  function play() { if (POSTER || PART || running || !visible || document.hidden) return; running = true; last = performance.now(); requestAnimationFrame(frame); }
  function pause() { running = false; }
  new IntersectionObserver((en) => { visible = en[0].isIntersecting; visible ? play() : pause(); }).observe(story);
  document.addEventListener('visibilitychange', () => (document.hidden ? pause() : play()));

  readScroll();
  // warm the scene so the first paint is a running machine, not an empty one
  for (let i = 0; i < 240; i++) sim(1 / 60);

  if (PART) { renderPart(PART); return; }
  if (POSTER) { cameraAt(state.s); updateCamera(); renderer.render(scene, camera); updateTags(); document.documentElement.classList.add('poster-ready'); return; }
  story.classList.add('live');
  if (params.has('debug')) window.__m = { coins, state, get lost() { return lost; } };
  play();

  /* ---------- part renders (icons for inner pages) ---------- */
  function renderPart(name) {
    const views = {
      hopper: [-3.3, 11.4, 0, 8.4], lanes: [-.4, 8.4, 0, 9.5], leak: [.2, 6.4, .6, 8.5], tray: [8.4, 1.5, 0, 11], register: [7.6, 1.4, 0, 8.5],
      stacks: [10.1, .9, 0, 6.2], machine: [3.4, 7.2, 0, 24],
    };
    const v = views[name] || views.machine;
    applyStory(name === 'leak' ? 2 : 4.9);
    for (let i = 0; i < 200; i++) sim(1 / 60);
    if (name === 'leak') { state.patch = 1; sim(.016); }
    target.set(v[0], v[1], v[2]); frustH = v[3]; updateCamera();
    renderer.render(scene, camera);
    document.documentElement.classList.add('poster-ready');
  }
}
