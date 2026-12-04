(function (g) {
const T = g.THREE;
const clip = new T.Plane(new T.Vector3(0, 0, -1), 0);
const std = (o) => new T.MeshStandardMaterial(Object.assign({ roughness: 0.5, metalness: 0.2 }, o));
const M = {
  housing: std({ color: 0x4a525e, side: T.DoubleSide, clippingPlanes: [clip] }),
  plasticSolid: std({ color: 0x4a525e }),
  blade: std({ color: 0x8a95a6 }),
  motor: std({ color: 0x2c323a, metalness: 0.6, roughness: 0.4 }),
  steel: std({ color: 0xb6c0cb, metalness: 0.3, roughness: 0.48, side: T.DoubleSide, clippingPlanes: [clip] }),
  ghost: std({ color: 0xb6c0cb, metalness: 0.25, roughness: 0.5, side: T.DoubleSide, transparent: true, opacity: 0.2, depthWrite: false, clippingPlanes: [clip] }),
  steelSolid: std({ color: 0xc2cbd5, metalness: 0.3, roughness: 0.46, side: T.DoubleSide }),
  copper: std({ color: 0xb87333, metalness: 0.8, roughness: 0.3 }),
  brass: std({ color: 0xc9a227, metalness: 0.8, roughness: 0.3 }),
  gasket: std({ color: 0xe6dfca, roughness: 0.9, metalness: 0 }),
  black: std({ color: 0x15181c, roughness: 0.8 }),
  red: std({ color: 0xc0392b }),
  blue: std({ color: 0x2f6fd1 }),
  yellow: std({ color: 0xf1c40f }),
  glow: new T.MeshBasicMaterial({ color: 0xffa545 }),
  flameO: new T.MeshBasicMaterial({ color: 0xff6a1a, transparent: true, opacity: 0.24, depthWrite: false, side: T.DoubleSide }),
  flameI: new T.MeshBasicMaterial({ color: 0xffc233, transparent: true, opacity: 0.34, depthWrite: false, side: T.DoubleSide }),
  jet: new T.MeshBasicMaterial({ color: 0x8fd0ff, transparent: true, opacity: 0.7 }),
  tank: std({ color: 0xe8e8e2, roughness: 0.4 }),
  printed: std({ color: 0x939dac, roughness: 0.9, metalness: 0.02, side: T.DoubleSide, clippingPlanes: [clip] }),
  silicone: std({ color: 0x2b3036, roughness: 0.72, metalness: 0.0, side: T.DoubleSide, clippingPlanes: [clip] }),
  bucket: std({ color: 0x2f6fd1, transparent: true, opacity: 0.22, depthWrite: false, side: T.DoubleSide }),
};

function b64buf(s) {
  const str = atob(s), b = new Uint8Array(str.length);
  for (let i = 0; i < str.length; i++) b[i] = str.charCodeAt(i);
  return b.buffer;
}
function cadMesh(key, mat) {
  const d = (g.CADMESH || {})[key];
  if (!d) return null;
  const q = new Uint16Array(b64buf(d.pos)), idx = new Uint16Array(b64buf(d.idx));
  const pos = new Float32Array(d.nv * 3);
  for (let i = 0; i < d.nv; i++) for (let k = 0; k < 3; k++) pos[i * 3 + k] = d.lo[k] + (q[i * 3 + k] / 65535) * d.rng[k];
  let geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setIndex(new T.BufferAttribute(idx, 1));
  geo = geo.toNonIndexed();
  geo.computeVertexNormals();
  return new T.Mesh(geo, mat);
}
function lathe(pts, mat) {
  const m = new T.Mesh(new T.LatheGeometry(pts.map((p) => new T.Vector2(p[0], p[1])), 64), mat);
  m.rotation.z = -Math.PI / 2;
  return m;
}
function loop(r0, r1, x0, t, mat) {
  return lathe([[r0, x0], [r1, x0], [r1, x0 + t], [r0, x0 + t], [r0, x0]], mat);
}
function cylX(r, x0, len, mat, seg) {
  const m = new T.Mesh(new T.CylinderGeometry(r, r, len, seg || 32), mat);
  m.rotation.z = -Math.PI / 2;
  m.position.x = x0 + len / 2;
  return m;
}
function radial(len, r, rin, phi, x, mat, seg) {
  const m = new T.Mesh(new T.CylinderGeometry(r, r, len, seg || 24), mat);
  m.rotation.x = phi;
  const c = rin + len / 2;
  m.position.set(x, Math.cos(phi) * c, Math.sin(phi) * c);
  return m;
}
function arrows(grp, x, ys, len, col) {
  ys.forEach((y) => {
    grp.add(new T.ArrowHelper(new T.Vector3(1, 0, 0), new T.Vector3(x, y, 0), len, col, Math.min(0.5, len * 0.35), 0.25));
  });
}

function edf(a) {
  const grp = new T.Group();
  const RB = 4.025, RD = 3.535, RI = 3.30, RH = 1.40, RT = 3.225;
  grp.add(lathe([[RB, 0], [RB, 0.16], [RD, 0.58], [RD, 0.9],
                 [RI, 0.9], [RI, 0.6], [3.42, 0.3], [3.62, 0], [RB, 0]], M.housing));
  grp.add(lathe([[RD, 0.9], [RD, 5.0], [RI, 5.0], [RI, 0.9], [RD, 0.9]], M.housing));
  for (const ang of [0, Math.PI]) {
    const lug = new T.Mesh(new T.BoxGeometry(0.72, 0.54, 1.0), M.plasticSolid);
    lug.position.set(2.5, Math.cos(ang) * (RD + 0.27), Math.sin(ang) * (RD + 0.27));
    if (ang) lug.rotation.x = ang;
    grp.add(lug);
    const hole = new T.Mesh(new T.CircleGeometry(0.155, 14), M.black);
    hole.rotation.x = -Math.PI / 2 - ang;
    hole.position.set(2.5, Math.cos(ang) * (RD + 0.555), Math.sin(ang) * (RD + 0.555));
    grp.add(hole);
  }
  const boss = new T.Mesh(new T.BoxGeometry(0.95, 0.7, 1.5), M.plasticSolid);
  boss.position.set(4.35, 0, RD + 0.35);
  boss.rotation.x = Math.PI / 2;
  grp.add(boss);
  const spin = new T.Mesh(new T.ConeGeometry(RH, 0.75, 32), M.motor);
  spin.rotation.z = Math.PI / 2;
  spin.position.x = 1.15;
  grp.add(spin);
  const rotor = new T.Group();
  rotor.position.x = 1.72;
  for (let i = 0; i < 11; i++) {
    const piv = new T.Group();
    piv.rotation.x = (i * 2 * Math.PI) / 11;
    const b = new T.Mesh(new T.BoxGeometry(0.92, RT - RH - 0.06, 0.07), M.blade);
    b.position.y = (RH + RT) / 2;
    b.rotation.y = 0.62;
    piv.add(b);
    rotor.add(piv);
  }
  grp.add(rotor);
  grp.add(cylX(RH, 1.9, 1.5, M.motor, 36));
  for (let i = 0; i < 7; i++) {
    const piv = new T.Group();
    piv.rotation.x = (i * 2 * Math.PI) / 7;
    const s = new T.Mesh(new T.BoxGeometry(0.7, RI - RH - 0.04, 0.06), M.motor);
    s.position.set(3.58, (RH + RI) / 2, 0);
    s.rotation.y = -0.25;
    piv.add(s);
    grp.add(piv);
  }
  grp.add(cylX(RH, 3.4, 5.2, M.motor, 36));
  grp.add(cylX(1.1, 8.6, 0.7, M.motor, 28));
  [[M.red, -0.26], [M.black, 0], [M.blue, 0.26]].forEach(([m, dx]) => {
    grp.add(radial(1.9, 0.075, RD + 0.6, Math.PI / 2, 4.35 + dx, m, 8));
  });
  a.push((t) => { rotor.rotation.x = t * 14; });
  return grp;
}

function carrier(a, withFan) {
  const grp = new T.Group();
  const cad = cadMesh('carrier', M.printed);
  if (cad) grp.add(cad);
  else grp.add(lathe([[4.11, 0], [4.11, 4.8], [5.5, 5.4], [5.5, 6.0], [3.81, 6.0], [3.81, 10.6],
                      [3.46, 10.6], [3.46, 6.0], [3.56, 4.8], [3.56, 0], [4.11, 0]], M.printed));
  if (withFan !== false) {
    const f = edf(a);
    f.position.x = -0.9;
    grp.add(f);
  }
  return grp;
}

function brk(a) {
  const grp = new T.Group();
  grp.add(lathe([[3.81, 0], [3.81, 3.6], [3.93, 3.75], [3.93, 4.15], [3.81, 4.3], [3.81, 4.6],
                 [3.46, 4.6], [3.46, 0], [3.81, 0]], M.printed));
  grp.add(lathe([[3.81, 6.6], [3.81, 13.6], [3.66, 13.6], [3.66, 6.6], [3.81, 6.6]], M.steel));
  grp.add(lathe([[4.16, 1.8], [4.16, 9.4], [3.82, 9.4], [3.82, 1.8], [4.16, 1.8]], M.silicone));
  [3.2, 8.0].forEach((cx) => {
    const band = new T.Mesh(new T.TorusGeometry(4.2, 0.1, 10, 48), M.steelSolid);
    band.rotation.y = Math.PI / 2;
    band.position.x = cx;
    grp.add(band);
  });
  arrows(grp, 0.4, [-2.2, 0, 2.2], 1.3, 0x4aa3ff);
  grp.userData.len = 13.6;
  return grp;
}

function diffuser(a) {
  const grp = new T.Group();
  grp.add(lathe([[3.2, 0], [5.0, 14], [5.06, 14], [3.26, 0], [3.2, 0]], M.steel));
  grp.add(loop(3.2, 4.2, 0, 0.35, M.steelSolid));
  grp.add(loop(5.0, 5.9, 13.65, 0.35, M.steelSolid));
  arrows(grp, 0.5, [-2.6, -1.3, 0, 1.3, 2.6], 3.0, 0xff8a3a);
  arrows(grp, 9.5, [-4, -2, 0, 2, 4], 1.1, 0x4aa3ff);
  return grp;
}

function ring(a, bare) {
  const grp = new T.Group();
  const R = 3.75, r = 0.318, phiS = Math.PI + 0.6, span = 2 * Math.PI - 1.2;
  class Arc extends T.Curve {
    getPoint(t, o) {
      const p = phiS + t * span;
      return (o || new T.Vector3()).set(0, Math.cos(p) * R, Math.sin(p) * R);
    }
  }
  const arc = new Arc();
  grp.add(new T.Mesh(new T.TubeGeometry(arc, 120, r, 16, false), M.copper));
  const e = arc.getPoint(1);
  const cap = new T.Mesh(new T.SphereGeometry(r, 16, 12), M.copper);
  cap.position.copy(e);
  grp.add(cap);
  grp.add(radial(1.9, r, R, phiS, 0, M.copper, 16));
  grp.add(radial(0.55, 0.5, 5.1, phiS, 0, M.brass, 6));
  for (let i = 0; i < 12; i++) {
    const p = phiS + (0.07 + (i * 0.86) / 11) * span;
    const y = Math.cos(p) * R, z = Math.sin(p) * R;
    const hole = new T.Mesh(new T.CircleGeometry(0.07, 12), M.black);
    hole.rotation.y = Math.PI / 2;
    hole.position.set(r + 0.01, y, z);
    grp.add(hole);
    const jet = new T.Mesh(new T.ConeGeometry(0.08, 0.8, 10), M.jet);
    jet.userData.isFuel = true;
    jet.rotation.z = -Math.PI / 2;
    jet.position.set(r + 0.4, y, z);
    grp.add(jet);
  }
  if (!bare) grp.add(lathe([[5.0, -2], [5.0, 2], [5.07, 2], [5.07, -2], [5.0, -2]], M.ghost));
  return grp;
}

function holder(a, bare) {
  const grp = new T.Group();
  grp.add(lathe([[4.4, 1.2], [3.8, 0], [3.2, 1.2]], M.steelSolid));
  [Math.PI / 2, Math.PI / 2 + (2 * Math.PI) / 3, Math.PI / 2 + (4 * Math.PI) / 3].forEach((p) => {
    grp.add(radial(0.62, 0.08, 4.4, p, 0.6, M.steelSolid, 8));
  });
  const vort = new T.Mesh(new T.TorusGeometry(3.8, 0.28, 12, 64), M.flameO);
  vort.rotation.y = Math.PI / 2;
  vort.position.x = 1.9;
  grp.add(vort);
  a.push((t) => { const k = 1 + 0.08 * Math.sin(t * 8); vort.scale.set(1, 1, k); vort.scale.x = k; });
  if (!bare) grp.add(lathe([[5.0, -1.5], [5.0, 4.5], [5.07, 4.5], [5.07, -1.5], [5.0, -1.5]], M.ghost));
  return grp;
}

function ghostCan(lo, hi) {
  return lathe([[5.0, lo], [5.0, hi], [5.07, hi], [5.07, lo], [5.0, lo]], M.ghost);
}

// Alternative A2: flat cruciform. Two straight strips, no forming but the feet.
function holderCross(a, bare) {
  const grp = new T.Group();
  const TH = 0.12, W = 1.5, SPAN = 9.86, FOOT = 0.8;
  const bar = (w, h, d, x, y, z) => {
    const m = new T.Mesh(new T.BoxGeometry(w, h, d), M.steelSolid);
    m.position.set(x, y, z); return m;
  };
  grp.add(bar(TH, SPAN, W, 0, 0, 0));
  grp.add(bar(TH, W, SPAN, 0, 0, 0));
  const fx = TH / 2 + FOOT / 2, fr = SPAN / 2 - TH / 2;
  grp.add(bar(FOOT, TH, W, fx, fr, 0));
  grp.add(bar(FOOT, TH, W, fx, -fr, 0));
  grp.add(bar(FOOT, W, TH, fx, 0, fr));
  grp.add(bar(FOOT, W, TH, fx, 0, -fr));
  const wake = [];
  [[1.5, SPAN - 1.4, W + 0.2], [1.5, W + 0.2, SPAN - 1.4]].forEach((d) => {
    const m = new T.Mesh(new T.BoxGeometry(d[0], d[1], d[2]), M.flameO);
    m.position.x = 1.55; grp.add(m); wake.push(m);
  });
  a.push((t) => { const k = 1 + 0.09 * Math.sin(t * 8); wake.forEach((m) => m.scale.set(k, 1, 1)); });
  if (!bare) grp.add(ghostCan(-1.5, 4.5));
  return grp;
}

// Alternative A3: flat annular ring, cut with two hole saws.
function holderFlat(a, bare) {
  const grp = new T.Group();
  grp.add(loop(3.175, 4.445, -0.06, 0.12, M.steelSolid));
  [Math.PI / 2, Math.PI / 2 + (2 * Math.PI) / 3, Math.PI / 2 + (4 * Math.PI) / 3].forEach((p) => {
    grp.add(radial(0.52, 0.08, 4.445, p, 0.45, M.steelSolid, 8));
  });
  const vort = new T.Mesh(new T.TorusGeometry(3.81, 0.3, 12, 64), M.flameO);
  vort.rotation.y = Math.PI / 2;
  vort.position.x = 1.6;
  grp.add(vort);
  a.push((t) => { const k = 1 + 0.08 * Math.sin(t * 8); vort.scale.set(1, 1, k); vort.scale.x = k; });
  if (!bare) grp.add(ghostCan(-1.5, 4.5));
  return grp;
}

// Alternative B2: spark electrode, the igniter option that was rejected.
function igniterSpark(a, bare) {
  const grp = new T.Group();
  const up = Math.PI / 2;
  grp.add(radial(0.9, 0.45, 5.0, up, 0.3, M.brass, 6));
  grp.add(radial(0.55, 0.3, 4.45, up, 0.3, M.ghost, 16));
  grp.add(radial(1.5, 0.05, 5.9, up, 0.3, M.copper, 8));
  const rod = radial(1.35, 0.1, 3.55, up, 0.3, M.steelSolid, 10);
  grp.add(rod);
  const gnd = new T.Mesh(new T.BoxGeometry(0.12, 0.9, 0.5), M.steelSolid);
  gnd.position.set(0.3, 4.05, 0);
  grp.add(gnd);
  const arc = new T.Mesh(new T.SphereGeometry(0.16, 10, 10), M.glow);
  arc.position.set(0.3, 3.72, 0);
  grp.add(arc);
  a.push((t) => { const on = Math.sin(t * 22) > 0.4 ? 1 : 0.15; arc.scale.set(on, on, on); });
  if (!bare) { grp.add(ghostCan(-2.5, 2.5)); grp.add(lathe([[4.4, -1.5], [3.8, -2.7], [3.2, -1.5]], M.ghost)); }
  return grp;
}

// Alternative C2: the two-cone diffuser actually being built, 80 + 80 mm.
function diffuserTwo(a) {
  const grp = new T.Group();
  grp.add(lathe([[3.81, 0], [4.445, 8], [4.445, 8.15], [3.81, 0.15], [3.81, 0]], M.steel));
  grp.add(lathe([[4.445, 8.2], [5.08, 16.2], [5.08, 16.35], [4.445, 8.35], [4.445, 8.2]], M.steel));
  grp.add(loop(4.445, 4.75, 7.9, 0.5, M.steelSolid));
  arrows(grp, -1.6, [0, 1.8, -1.8], 1.3, 0x4f8ef7);
  arrows(grp, 17.0, [0, 2.4, -2.4], 1.0, 0x6fa8ff);
  return grp;
}

function igniter(a, bare) {
  const grp = new T.Group();
  const up = Math.PI / 2;
  grp.add(radial(0.9, 0.45, 5.0, up, 0.3, M.brass, 6));
  grp.add(radial(0.75, 0.28, 4.3, up, 0.3, M.steelSolid, 16));
  grp.add(radial(1.5, 0.05, 5.9, up, 0.3, M.copper, 8));
  const tip = new T.Mesh(new T.TorusGeometry(0.3, 0.08, 10, 20), M.glow);
  tip.position.set(0.3, 4.25, 0);
  grp.add(tip);
  a.push((t) => { const k = 1 + 0.2 * Math.sin(t * 6); tip.scale.set(k, k, k); });
  if (!bare) {
    grp.add(lathe([[5.0, -2.5], [5.0, 2.5], [5.07, 2.5], [5.07, -2.5], [5.0, -2.5]], M.ghost));
    grp.add(lathe([[4.4, -1.5], [3.8, -2.7], [3.2, -1.5]], M.ghost));
  }
  return grp;
}

function flame(a, len) {
  const grp = new T.Group();
  grp.userData.isFlame = true;
  const outer = lathe([[0.0, 0], [2.0, len * 0.02], [3.6, len * 0.25], [4.0, len * 0.55], [3.2, len * 0.8], [0.6, len]], M.flameO);
  const inner = lathe([[0.0, 0], [1.0, len * 0.04], [1.8, len * 0.3], [2.0, len * 0.5], [1.2, len * 0.75], [0, len * 0.9]], M.flameI);
  grp.add(outer);
  grp.add(inner);
  a.push((t) => {
    const s = Math.sin(t * 9), c = Math.sin(t * 7 + 1);
    outer.scale.set(1 + 0.05 * s, 1 + 0.03 * c, 1 + 0.05 * s);
    inner.scale.set(1 + 0.07 * c, 1 + 0.05 * s, 1 + 0.07 * c);
  });
  return grp;
}

function can(a, o) {
  o = o || {};
  const grp = new T.Group();
  const L = 28;
  grp.add(lathe([[5.0, 0], [5.0, L], [5.07, L], [5.07, 0], [5.0, 0]], M.steel));
  grp.add(loop(5.0, 5.9, 0, 0.35, M.steelSolid));
  grp.add(loop(5.0, 5.9, L - 0.35, 0.35, M.steelSolid));
  const r1 = ring(a, true); r1.position.x = 4; grp.add(r1);
  const h = holder(a, true); h.position.x = 16; grp.add(h);
  const ig = igniter(a, true); ig.position.x = 17.5; grp.add(ig);
  if (o.flame !== false) { const f = flame(a, 11.2); f.position.x = 16.8; grp.add(f); }
  return grp;
}

function nozzle(a, o) {
  o = o || {};
  const grp = new T.Group();
  grp.add(lathe([[5.0, 0], [4.3, 10], [4.37, 10], [5.07, 0], [5.0, 0]], M.steel));
  grp.add(loop(5.0, 5.9, 0, 0.35, M.steelSolid));
  grp.add(radial(1.5, 0.05, 3.5, Math.PI / 2, 8.2, M.black, 8));
  if (o.flame !== false) { const f = flame(a, 18); f.position.x = -5; grp.add(f); }
  return grp;
}

function fuel(a) {
  const grp = new T.Group();
  const tank = new T.Mesh(new T.CylinderGeometry(15, 15, 46, 40), M.tank);
  tank.position.y = 23;
  grp.add(tank);
  const dome = new T.Mesh(new T.SphereGeometry(15, 40, 12, 0, Math.PI * 2, 0, Math.PI / 5), M.tank);
  dome.position.y = 46 - 15 * Math.cos(Math.PI / 5) + 15 * 0 ;
  dome.position.y = 46 - 15 * Math.cos(Math.PI / 5);
  grp.add(dome);
  const bucket = new T.Mesh(new T.CylinderGeometry(19, 19, 26, 40, 1, true), M.bucket);
  bucket.position.y = 13;
  grp.add(bucket);
  const valve = new T.Mesh(new T.CylinderGeometry(2, 2, 5, 16), M.brass);
  valve.position.y = 46;
  grp.add(valve);
  const reg = cylX(2.4, 3, 11, M.brass, 24);
  reg.position.y = 49;
  grp.add(reg);
  const pts = [[14, 49], [26, 55], [44, 51], [80, 51], [112, 51], [132, 46], [142, 34]].map((p) => new T.Vector3(p[0], p[1], 0));
  grp.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), 80, 0.7, 10, false), M.black));
  const sol = new T.Mesh(new T.BoxGeometry(11, 8, 8), M.brass);
  sol.position.set(54, 51, 0);
  grp.add(sol);
  const coil = new T.Mesh(new T.CylinderGeometry(3.6, 3.6, 7, 24), M.black);
  coil.position.set(54, 58.5, 0);
  grp.add(coil);
  const nb = cylX(2, 86, 9, M.brass, 20);
  nb.position.y = 51;
  grp.add(nb);
  const stem = new T.Mesh(new T.CylinderGeometry(0.5, 0.5, 4, 10), M.steelSolid);
  stem.position.set(90, 55, 0);
  grp.add(stem);
  const knob = new T.Mesh(new T.CylinderGeometry(2.6, 2.6, 2.6, 20), M.red);
  knob.position.set(90, 58, 0);
  grp.add(knob);
  const dm = new T.Mesh(new T.BoxGeometry(7, 4, 6), M.black);
  dm.position.set(54, 51, -18);
  grp.add(dm);
  const dmb = new T.Mesh(new T.CylinderGeometry(1.4, 1.4, 1.6, 16), M.blue);
  dmb.position.set(54, 53.8, -18);
  grp.add(dmb);
  const es = new T.Mesh(new T.CylinderGeometry(2.4, 2.4, 2.4, 20), M.red);
  es.position.set(68, 52.2, -18);
  grp.add(es);
  const esb = new T.Mesh(new T.BoxGeometry(7, 4, 6), M.yellow);
  esb.position.set(68, 51, -18);
  grp.add(esb);
  const wire = new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(54, 51, -15), new T.Vector3(54, 51, -4)]), new T.LineBasicMaterial({ color: 0x888888 }));
  grp.add(wire);
  grp.add(new T.ArrowHelper(new T.Vector3(0.45, -1, 0).normalize(), new T.Vector3(142, 34, 0), 14, 0xff8a3a, 5, 3));
  return grp;
}

function rig(a) {
  const grp = new T.Group();
  grp.add(carrier(a, true));
  const cp = lathe([[4.16, 7.8], [4.16, 15.4], [3.82, 15.4], [3.82, 7.8], [4.16, 7.8]], M.silicone);
  grp.add(cp);
  [9.2, 14.0].forEach((cx) => {
    const band = new T.Mesh(new T.TorusGeometry(4.2, 0.1, 10, 48), M.steelSolid);
    band.rotation.y = Math.PI / 2;
    band.position.x = cx;
    grp.add(band);
  });
  const d = diffuser(a); d.position.x = 12.6; grp.add(d);
  const c = can(a, { flame: false }); c.position.x = 27.6; grp.add(c);
  const n = nozzle(a, { flame: false }); n.position.x = 55.6; grp.add(n);
  const f = flame(a, 30); f.position.x = 44.4; grp.add(f);
  return grp;
}

// ---- flow particles for the 3D views ----
const VS = 0.18;
const FSPEC = {
  rig: { x0: -6, x1: 72, n: 640,
    rOut: [[-99, 3.3], [10.6, 3.3], [12.6, 3.46], [27.6, 4.93], [55.6, 4.93], [65.6, 4.3], [72, 5.8]],
    hub: [2.3, 8.4, 1.45], ring: 31.6, hold: 43.6,
    v: [[-99, 20], [-0.9, 20], [4.1, 100], [12.6, 100], [27.6, 30], [43.6, 30], [50, 67], [55.6, 67], [65.6, 90], [99, 90]],
    vCold: [[-99, 20], [-0.9, 20], [4.1, 100], [12.6, 100], [27.6, 30], [55.6, 30], [65.6, 40], [99, 40]] },
  edf: { x0: -4, x1: 14, n: 360, rOut: [[-99, 3.3], [4.8, 3.3], [6, 3.46], [99, 3.46]], hub: [2.3, 8.4, 1.45],
    v: [[-99, 20], [-0.9, 20], [4.1, 100], [99, 100]] },
  gasket: { x0: -3, x1: 17, n: 300, rOut: [[-99, 3.46], [4.6, 3.46], [6.6, 3.66], [99, 3.66]], v: [[-99, 100], [99, 100]] },
  diffuser: { x0: -2, x1: 17, n: 420, rOut: [[-99, 3.2], [0, 3.2], [14, 5.0], [99, 5.0]],
    v: [[-99, 100], [0, 100], [14, 30], [99, 30]] },
  ring: { x0: -4, x1: 7, n: 320, rOut: [[-99, 5.0], [99, 5.0]], ring: 0, v: [[-99, 30], [99, 30]] },
  holder: { x0: -5, x1: 10, n: 380, rOut: [[-99, 5.0], [99, 5.0]], start: 'mix', hold: 1.9,
    v: [[-99, 30], [1.9, 30], [8, 67], [99, 67]], vCold: [[-99, 30], [99, 30]] },
  igniter: { x0: -5, x1: 8, n: 340, rOut: [[-99, 5.0], [99, 5.0]], start: 'mix', hold: 0.6,
    v: [[-99, 30], [0.6, 30], [7, 67], [99, 67]], vCold: [[-99, 30], [99, 30]] },
  can: { x0: -2, x1: 33, n: 580, rOut: [[-99, 5.0], [99, 5.0]], ring: 4, hold: 16,
    v: [[-99, 30], [16, 30], [23, 67], [99, 67]], vCold: [[-99, 30], [99, 30]] },
  nozzle: { x0: -5, x1: 18, n: 400, rOut: [[-99, 5.0], [0, 5.0], [10, 4.3], [18, 5.6]], start: 'hot',
    v: [[-99, 67], [0, 67], [10, 90], [99, 90]], vCold: [[-99, 30], [0, 30], [10, 40], [99, 40]] },
  fuel: { hose: true, n: 22 },
};
const CC = { air: [0.35, 0.66, 0.92], mix: [0.82, 0.62, 0.36], burn: [1.0, 0.74, 0.28], hot: [1.0, 0.44, 0.18] };

let dotTex = null;
function dotTexture() {
  if (dotTex) return dotTex;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const x = c.getContext('2d');
  const gr = x.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0, 'rgba(255,255,255,1)');
  gr.addColorStop(0.4, 'rgba(255,255,255,0.78)');
  gr.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = gr;
  x.fillRect(0, 0, 64, 64);
  dotTex = new T.CanvasTexture(c);
  return dotTex;
}
function lerpAt(tbl, x) {
  for (let i = 1; i < tbl.length; i++) {
    if (x <= tbl[i][0]) {
      const a = tbl[i - 1], b = tbl[i];
      const d = b[0] - a[0];
      const t = d ? Math.max(0, Math.min(1, (x - a[0]) / d)) : 0;
      return a[1] + t * (b[1] - a[1]);
    }
  }
  return tbl[tbl.length - 1][1];
}
function pts(n, size, additive) {
  const geo = new T.BufferGeometry();
  const pos = new Float32Array(n * 3), col = new Float32Array(n * 3);
  geo.setAttribute('position', new T.BufferAttribute(pos, 3));
  geo.setAttribute('color', new T.BufferAttribute(col, 3));
  const mat = new T.PointsMaterial({
    size: size, map: dotTexture(), vertexColors: true, transparent: true,
    opacity: 0.95, depthWrite: false, sizeAttenuation: true,
    clippingPlanes: [clip], blending: additive ? T.AdditiveBlending : T.NormalBlending,
  });
  const o = new T.Points(geo, mat);
  o.frustumCulled = false;
  o.renderOrder = 3;
  return { o: o, pos: pos, col: col, geo: geo, mat: mat, base: size };
}

function hoseFlow(s) {
  const curve = new T.CatmullRomCurve3([[14, 49], [26, 55], [44, 51], [80, 51], [112, 51], [132, 46], [142, 34]]
    .map((p) => new T.Vector3(p[0], p[1], 0)));
  const P = pts(s.n, 4.6, false);
  P.mat.clippingPlanes = [];
  P.mat.depthTest = false;
  P.o.renderOrder = 9;
  const obj = new T.Group();
  obj.add(P.o);
  const ts = [];
  for (let i = 0; i < s.n; i++) ts.push(i / s.n);
  const v = new T.Vector3();
  return {
    obj: obj,
    setSize: function (r) { P.mat.size = P.base * (r / 90); },
    update: function (dt, fuelOn) {
      obj.visible = fuelOn;
      if (!fuelOn) return;
      for (let i = 0; i < ts.length; i++) {
        ts[i] += dt * 0.085;
        if (ts[i] > 1) ts[i] -= 1;
        curve.getPoint(ts[i], v);
        P.pos[i * 3] = v.x; P.pos[i * 3 + 1] = v.y; P.pos[i * 3 + 2] = v.z;
        const f = 0.55 + 0.45 * Math.min(1, ts[i] * 16);
        P.col[i * 3] = 1.0 * f; P.col[i * 3 + 1] = 0.80 * f; P.col[i * 3 + 2] = 0.30 * f;
      }
      P.geo.setDrawRange(0, ts.length);
      P.geo.attributes.position.needsUpdate = true;
      P.geo.attributes.color.needsUpdate = true;
    },
  };
}

function makeFlow(id) {
  const s = FSPEC[id];
  if (!s) return null;
  if (s.hose) return hoseFlow(s);
  const N = s.n, span = s.x1 - s.x0;
  const C = pts(N, 0.4, false), H = pts(N, 0.82, true);
  const obj = new T.Group();
  obj.add(C.o); obj.add(H.o);
  const ps = [];
  function reset(p, seed) {
    p.x = seed ? s.x0 + Math.random() * span : s.x0 - Math.random() * 2.5;
    p.a = Math.random() * 6.2832;
    p.fr = 0.05 + Math.random() * 0.9;
    p.st = 'air';
    p.ig = (s.hold || 0) + Math.random() * 2.4;
  }
  for (let i = 0; i < N; i++) { const p = {}; reset(p, true); p.px = p.x; ps.push(p); }
  let primed = false;
  return {
    obj: obj,
    setSize: function (r) { C.mat.size = C.base * (r / 12); H.mat.size = H.base * (r / 12); },
    update: function (dt, fuelOn, burning) {
      const vt = burning ? s.v : (s.vCold || s.v);
      let start = 'air';
      if (s.start === 'hot') start = burning ? 'hot' : (fuelOn ? 'mix' : 'air');
      else if (s.start) start = fuelOn ? s.start : 'air';
      if (!primed) {
        primed = true;
        for (let i = 0; i < ps.length; i++) {
          const p = ps[i];
          if (start !== 'air') p.st = start;
          if (fuelOn && s.ring != null && p.x > s.ring) p.st = 'mix';
          if (burning && s.hold != null && p.st === 'mix' && p.x > p.ig) p.st = p.x > p.ig + 7.5 ? 'hot' : 'burn';
        }
      }
      let nc = 0, nh = 0;
      for (let i = 0; i < ps.length; i++) {
        const p = ps[i];
        if (p.st === 'air' && start !== 'air' && p.px <= s.x0 + 1 && p.x > s.x0 + 1) p.st = start;
        p.px = p.x;
        p.x += lerpAt(vt, p.x) * VS * dt;
        if (fuelOn && s.ring != null && p.st === 'air' && p.px <= s.ring && p.x > s.ring) p.st = 'mix';
        if (burning) {
          if (s.hold != null && p.st === 'mix' && p.x > p.ig) p.st = 'burn';
          if (p.st === 'burn' && p.x > p.ig + 7.5) p.st = 'hot';
        }
        if (p.st === 'burn' || p.st === 'hot') {
          p.fr += (Math.random() - 0.5) * 1.3 * dt;
          p.a += (Math.random() - 0.5) * 1.6 * dt;
          p.fr = Math.max(0.03, Math.min(0.99, p.fr));
        }
        if (p.x > s.x1) { reset(p, false); p.st = start; }
        const ro = lerpAt(s.rOut, p.x);
        let ri = 0;
        if (s.hub && p.x > s.hub[0] && p.x < s.hub[1]) ri = s.hub[2];
        const rad = ri + p.fr * (ro - ri);
        const y = Math.cos(p.a) * rad, z = Math.sin(p.a) * rad;
        const c = CC[p.st];
        if (p.st === 'burn' || p.st === 'hot') {
          const f = Math.max(0, Math.min(1, (s.x1 - p.x) / 6));
          H.pos[nh * 3] = p.x; H.pos[nh * 3 + 1] = y; H.pos[nh * 3 + 2] = z;
          H.col[nh * 3] = c[0] * f; H.col[nh * 3 + 1] = c[1] * f; H.col[nh * 3 + 2] = c[2] * f;
          nh++;
        } else {
          C.pos[nc * 3] = p.x; C.pos[nc * 3 + 1] = y; C.pos[nc * 3 + 2] = z;
          C.col[nc * 3] = c[0]; C.col[nc * 3 + 1] = c[1]; C.col[nc * 3 + 2] = c[2];
          nc++;
        }
      }
      C.geo.setDrawRange(0, nc); H.geo.setDrawRange(0, nh);
      C.geo.attributes.position.needsUpdate = true; C.geo.attributes.color.needsUpdate = true;
      H.geo.attributes.position.needsUpdate = true; H.geo.attributes.color.needsUpdate = true;
    },
  };
}

g.EDF = {
  M, clip, makeFlow,
  build(id, a) {
    switch (id) {
      case 'edf': return carrier(a, true);
      case 'gasket': return brk(a);
      case 'diffuser': return diffuser(a);
      case 'ring': return ring(a, false);
      case 'holder': return holder(a, false);
      case 'igniter': return igniter(a, false);
      case 'alt_hold_v': return holder(a, false);
      case 'alt_hold_cross': return holderCross(a, false);
      case 'alt_hold_flat': return holderFlat(a, false);
      case 'alt_ign_glow': return igniter(a, false);
      case 'alt_ign_spark': return igniterSpark(a, false);
      case 'alt_diff_one': return diffuser(a);
      case 'alt_diff_two': return diffuserTwo(a);
      case 'can': return can(a);
      case 'nozzle': return nozzle(a);
      case 'fuel': return fuel(a);
      default: return rig(a);
    }
  },
};
})(typeof window !== 'undefined' ? window : globalThis);
