// Previs viewer: builds a blockout from /scene.json. render.mjs drives window.previs to export PNGs.
// Units are metres. Map convention: +X = right, -Z = up on the overhead map. Angles: 0 = up the map (-Z), 90 = right (+X).
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const DEG = Math.PI / 180;
const $ = (id) => document.getElementById(id);
const fail = (m) => { throw new Error(m); };
const dirOf = (deg) => new THREE.Vector3(Math.sin(deg * DEG), 0, -Math.cos(deg * DEG));

function vfov(lens, aspect) { // full-frame: 36 mm along the long side of the picture
  const halfLong = Math.atan(18 / lens);
  return 2 * (aspect >= 1 ? Math.atan(Math.tan(halfLong) / aspect) : halfLong) / DEG;
}

function label(text, color) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 96;
  const g = c.getContext("2d"); g.font = "bold 60px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineWidth = 12; g.strokeStyle = "#000"; g.strokeText(text, 256, 48, 500); g.fillStyle = color; g.fillText(text, 256, 48, 500);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), depthTest: false }));
  s.renderOrder = 10; return s;
}

function geometry(o) {
  const s = o.size;
  const need = (n) => (Array.isArray(s) && s.length === n && s.every((v) => v > 0)) || fail(`object "${o.id}": ${o.shape} needs size with ${n} positive number(s)`);
  switch (o.shape) {
    case "box": need(3); return [new THREE.BoxGeometry(...s), s[1]];
    case "cylinder": need(2); return [new THREE.CylinderGeometry(s[0], s[0], s[1], 32), s[1]]; // radius, height
    case "cone": need(2); return [new THREE.ConeGeometry(s[0], s[1], 32), s[1]];
    case "sphere": need(1); return [new THREE.SphereGeometry(s[0], 32, 24), s[0] * 2];
    default: return fail(`object "${o.id}": unknown shape "${o.shape}" (box, cylinder, cone, sphere)`);
  }
}

const mat = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.9 });
const data = await (await fetch("/scene.json")).json();
if (data.error) fail(data.error);

const scene = new THREE.Scene();
scene.background = new THREE.Color(data.background ?? "#9aa7b5");
scene.add(new THREE.HemisphereLight("#ffffff", "#777777", 1.6));
const sun = new THREE.DirectionalLight("#ffffff", 2.2);
sun.position.set(8, 16, 10); sun.castShadow = true;
const [gw, gd] = data.ground ?? [20, 20];
const reach = Math.max(gw, gd) * 0.75;
Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, far: 80 });
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.001;
scene.add(sun);

const ground = new THREE.Mesh(new THREE.PlaneGeometry(gw, gd), mat(data.groundColor ?? "#7c7c78"));
ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
const mapOnly = new THREE.Group(); // grid, labels and arrows: drawn on the overhead map only
const grid = new THREE.GridHelper(Math.max(gw, gd), Math.max(gw, gd), "#555555", "#666666");
grid.position.y = 0.005; mapOnly.add(grid); scene.add(mapOnly);

const anchors = {}, characters = {}, hiddenOnMap = [];
const addAnchor = (id, v) => {
  if (!id) fail("every object and character needs an id");
  if (anchors[id]) fail(`duplicate id "${id}"`);
  anchors[id] = v;
};
const addArrow = (dir, x, y, z, len, color) => {
  const a = new THREE.ArrowHelper(dir, new THREE.Vector3(x, y, z), len, color, 0.45, 0.35);
  a.line.material.depthTest = a.cone.material.depthTest = false; mapOnly.add(a);
};
const addLabel = (text, color, x, y, z) => {
  const t = label(text, color); t.position.set(x, y, z); t.scale.set(2.4, 0.45, 1); mapOnly.add(t);
};

for (const o of data.objects ?? []) {
  const [geo, h] = geometry(o);
  const m = new THREE.Mesh(geo, mat(o.color ?? "#b9b4aa"));
  const [x, y, z] = o.pos ?? [0, 0, 0]; // y = height of the base
  m.position.set(x, y + h / 2, z); m.rotation.y = -(o.rotate ?? 0) * DEG;
  m.castShadow = m.receiveShadow = true; scene.add(m);
  addAnchor(o.id, m.position.clone());
  if (o.hideOnMap) hiddenOnMap.push(m);
}

for (const c of data.characters ?? []) {
  const h = c.height ?? 1.75, g = new THREE.Group(), color = c.color ?? "#e67e22";
  const [x, z] = c.pos ?? fail(`character "${c.id}" needs pos [x, z]`);
  const add = (geo, y, zOff = 0) => {
    const m = new THREE.Mesh(geo, mat(color)); m.position.set(0, y, zOff); m.castShadow = true; g.add(m);
  };
  add(new THREE.CylinderGeometry(h * 0.1, h * 0.085, h * 0.86, 20), h * 0.43);
  add(new THREE.SphereGeometry(h * 0.075, 20, 16), h * 0.92);
  add(new THREE.BoxGeometry(h * 0.03, h * 0.03, h * 0.09), h * 0.92, -h * 0.09); // nose shows facing
  g.position.set(x, 0, z); g.rotation.y = -(c.facing ?? 0) * DEG; scene.add(g);
  characters[c.id] = { ...c, group: g };
  addAnchor(c.id, new THREE.Vector3(x, h * 0.92, z));
  addArrow(dirOf(c.facing ?? 0), x, 6, z, 1.2, color);
  addLabel(c.id, color, x, 8, z + 0.8);
}

const point = (p, who) => Array.isArray(p) ? new THREE.Vector3(...p) : anchors[p]?.clone() ?? fail(`camera "${who}": unknown target "${p}"`);
const cams = data.cameras?.length ? data.cameras : fail("scene needs at least one camera");

function build(c, aspect) {
  if (c.type === "overhead") {
    const half = Math.max(gd / 2, gw / 2 / aspect) * 1.05;
    const cam = new THREE.OrthographicCamera(-half * aspect, half * aspect, half, -half, 0.1, 200);
    cam.position.set(0, 100, 0); cam.up.set(0, 0, -1); cam.lookAt(0, 0, 0);
    return { cam };
  }
  const lens = c.lens ?? 35;
  if (!(lens >= 8 && lens <= 300)) fail(`camera "${c.id}": lens must be 8-300 mm`);
  const cam = new THREE.PerspectiveCamera(vfov(lens, aspect), aspect, 0.05, 500);
  let target, hide;
  if (c.type === "pov") {
    const who = characters[c.character] ?? fail(`camera "${c.id}": unknown character "${c.character}"`);
    cam.position.copy(anchors[c.character]).addScaledVector(dirOf(who.facing ?? 0), 0.12);
    target = c.lookAt ? point(c.lookAt, c.id) : cam.position.clone().add(dirOf(who.facing ?? 0));
    hide = who.group;
  } else if (c.type) {
    fail(`camera "${c.id}": unknown type "${c.type}" (overhead, pov, or leave it out)`);
  } else {
    cam.position.copy(point(c.pos ?? fail(`camera "${c.id}" needs pos`), c.id));
    target = point(c.lookAt ?? [0, 1.5, 0], c.id);
  }
  cam.lookAt(target);
  if (c.roll) cam.rotateZ(c.roll * DEG);
  return { cam, target, hide, lens };
}

const ids = new Set();
for (const c of cams) {
  if (!c.id || !/^[\w-]+$/.test(c.id)) fail("camera ids may only use letters, numbers, _ and -");
  if (ids.has(c.id)) fail(`duplicate camera id "${c.id}"`);
  ids.add(c.id);
  const { cam, target } = build(c, 16 / 9);
  if (c.type) continue;
  const d = target.clone().sub(cam.position).setY(0);
  if (d.length() < 0.01) d.set(0, 0, -1);
  addArrow(d.normalize(), cam.position.x, 7, cam.position.z, 1.5, "#ffe100");
  addLabel(c.id, "#ffe100", cam.position.x, 9, cam.position.z + 0.5);
}

const renderer = new THREE.WebGLRenderer({ canvas: $("view"), antialias: true, preserveDrawingBuffer: true });
renderer.shadowMap.enabled = true;
const depthMat = new THREE.ShaderMaterial({ // linear depth: white = near, black = far
  side: THREE.DoubleSide,
  uniforms: { near: { value: 0.3 }, far: { value: 30 } },
  vertexShader: "varying float d; void main(){ vec4 p = modelViewMatrix*vec4(position,1.); d = -p.z; gl_Position = projectionMatrix*p; }",
  fragmentShader: "uniform float near; uniform float far; varying float d; void main(){ gl_FragColor = vec4(vec3(1. - clamp((d-near)/(far-near),0.,1.)),1.); }",
});
scene.updateMatrixWorld(true);
const bounds = new THREE.Box3();
for (const o of scene.children) if (o.isMesh || (o.isGroup && o !== mapOnly)) bounds.expandByObject(o);

function draw(built, overhead, pass = "beauty") {
  mapOnly.visible = overhead;
  hiddenOnMap.forEach((m) => { m.visible = !overhead; });
  if (built.hide) built.hide.visible = false;
  const bg = scene.background;
  if (pass === "depth") {
    built.cam.updateMatrixWorld();
    let far = 1;
    for (let i = 0; i < 8; i++) {
      const v = new THREE.Vector3(i & 1 ? bounds.max.x : bounds.min.x, i & 2 ? bounds.max.y : bounds.min.y, i & 4 ? bounds.max.z : bounds.min.z);
      far = Math.max(far, -v.applyMatrix4(built.cam.matrixWorldInverse).z);
    }
    depthMat.uniforms.far.value = far;
    scene.overrideMaterial = depthMat; scene.background = new THREE.Color("#000000");
  }
  renderer.render(scene, built.cam);
  scene.overrideMaterial = null; scene.background = bg;
  if (built.hide) built.hide.visible = true;
}

function describe(c, aspect) {
  if (c.type === "overhead") return "Overhead map, camera straight above, does not move.";
  const b = build(c, aspect), p = b.cam.position, dist = p.distanceTo(b.target);
  const pitch = Math.asin((b.target.y - p.y) / (dist || 1)) / DEG;
  const tilt = Math.abs(pitch) < 3 ? "level" : `${Math.abs(pitch).toFixed(0)} deg ${pitch > 0 ? "up" : "down"}`;
  const what = c.type === "pov" ? `POV of ${c.character}` : "Camera";
  const at = c.lookAt && !Array.isArray(c.lookAt) ? `, ${dist.toFixed(1)} m from ${c.lookAt}` : "";
  return `${what}: ${b.lens}mm lens, ${p.y.toFixed(1)} m high, ${tilt}${at}${c.roll ? `, ${c.roll} deg Dutch roll` : ""}.`;
}

const byId = (id) => cams.find((c) => c.id === id);
window.previs = {
  name: data.name ?? "scene",
  cameras: cams.map((c) => ({ id: c.id, type: c.type ?? "free" })),
  shot(id, w, h, pass) {
    const c = byId(id);
    renderer.setPixelRatio(1); renderer.setSize(w, h, false);
    draw(build(c, w / h), c.type === "overhead", pass);
    return $("view").toDataURL("image/png").split(",")[1];
  },
  describe: (id, w, h) => describe(byId(id), w / h),
};

if (!new URLSearchParams(location.search).has("export")) { // interactive viewer
  const free = new THREE.PerspectiveCamera(), ctl = new OrbitControls(free, $("view"));
  let locked = null; // fixed camera being shown: the overhead map, or a POV until the user drags
  const aspect = () => innerWidth / innerHeight;
  const fit = () => {
    renderer.setSize(innerWidth, innerHeight, false);
    free.aspect = aspect(); free.fov = vfov(Number($("lens").value) || 35, free.aspect); free.updateProjectionMatrix();
    if (locked?.overhead) locked.built = build(locked.c, aspect());
  };
  const select = () => {
    const c = byId($("cams").value), built = build(c, aspect()), overhead = c.type === "overhead";
    locked = c.type ? { c, built, overhead } : null;
    ctl.enabled = !overhead;
    if (!overhead) { $("lens").value = built.lens; free.position.copy(built.cam.position); ctl.target.copy(built.target); ctl.update(); }
    fit(); $("msg").textContent = describe(c, aspect());
  };
  for (const c of cams) $("cams").add(new Option(c.id + (c.type ? ` (${c.type})` : ""), c.id));
  $("cams").onchange = select; $("lens").onchange = fit; addEventListener("resize", fit);
  ctl.addEventListener("start", () => { if (locked && !locked.overhead) locked = null; });
  $("copy").onclick = () => {
    if (locked?.overhead) { $("msg").textContent = "Pick a normal camera first."; return; }
    const r = (v) => v.toArray().map((n) => Number(n.toFixed(2)));
    const json = JSON.stringify({ id: "new_cam", lens: Number($("lens").value), pos: r(free.position), lookAt: r(ctl.target) });
    navigator.clipboard?.writeText(json).catch(() => {}); $("msg").textContent = json;
  };
  select();
  renderer.setAnimationLoop(() => {
    if (locked?.overhead) draw(locked.built, true);
    else { ctl.update(); draw({ cam: free, hide: locked?.built.hide }, false); }
  });
}
window.previsReady = true;
