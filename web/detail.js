(function () {
const W = 980;
const E = (s) => String(s);
const txt = (x, y, t, c, a) => '<text class="' + (c || 'dt') + '" x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + '>' + E(t) + '</text>';
const line = (x1, y1, x2, y2, c) => '<line class="' + (c || 'obj') + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '"/>';
const rect = (x, y, w, h, c, rx) => '<rect class="' + (c || 'obj') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '"' + (rx ? ' rx="' + rx + '"' : '') + '/>';
const circ = (cx, cy, r, c) => '<circle class="' + (c || 'obj') + '" cx="' + cx + '" cy="' + cy + '" r="' + r + '"/>';
const path = (d, c) => '<path class="' + (c || 'obj') + '" d="' + d + '"/>';

function hd(x1, x2, y, label, ey) {
  let s = line(x1, ey, x1, y + 6, 'ext') + line(x2, ey, x2, y + 6, 'ext');
  if (Math.abs(x2 - x1) > 54) {
    s += '<line class="dim" x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" marker-start="url(#da)" marker-end="url(#da)"/>';
    s += txt((x1 + x2) / 2, y - 6, label, 'dt', 'middle');
  } else {
    s += '<line class="dim" x1="' + (x1 - 20) + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" marker-start="url(#da)"/>';
    s += '<line class="dim" x1="' + x2 + '" y1="' + y + '" x2="' + (x2 + 20) + '" y2="' + y + '" marker-end="url(#da)"/>';
    s += txt((x1 + x2) / 2, y - 8, label, 'dt', 'middle');
  }
  return s;
}
function vd(y1, y2, x, label, ex) {
  let s = line(ex, y1, x + 6, y1, 'ext') + line(ex, y2, x + 6, y2, 'ext');
  if (Math.abs(y2 - y1) > 44) {
    s += '<line class="dim" x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" marker-start="url(#da)" marker-end="url(#da)"/>';
    s += '<text class="dt" x="' + (x - 7) + '" y="' + ((y1 + y2) / 2) + '" text-anchor="end" dominant-baseline="central">' + E(label) + '</text>';
  } else {
    s += '<line class="dim" x1="' + x + '" y1="' + (y1 - 18) + '" x2="' + x + '" y2="' + y1 + '" marker-start="url(#da)"/>';
    s += '<line class="dim" x1="' + x + '" y1="' + y2 + '" x2="' + x + '" y2="' + (y2 + 18) + '" marker-end="url(#da)"/>';
    s += '<text class="dt" x="' + (x - 7) + '" y="' + ((y1 + y2) / 2) + '" text-anchor="end" dominant-baseline="central">' + E(label) + '</text>';
  }
  return s;
}
function lead(x, y, tx, ty, label, anchor) {
  return line(x, y, tx, ty, 'ext') + circ(x, y, 1.6, 'dotm') + txt(tx + (anchor === 'end' ? -5 : 5), ty + 4, label, 'dt', anchor || 'start');
}
function head(x, y, t) { return txt(x, y, t, 'vh'); }
function notes(x, y, arr, max) {
  max = max || 150;
  let s = '', yy = y;
  for (const n of arr) {
    let ln = '';
    for (const wd of String(n).split(' ')) {
      if ((ln + ' ' + wd).trim().length > max) { s += txt(x, yy, ln, 'note'); yy += 18; ln = wd; }
      else ln = ln ? ln + ' ' + wd : wd;
    }
    if (ln) { s += txt(x, yy, ln, 'note'); yy += 18; }
    yy += 5;
  }
  return { s: s, y: yy };
}

function wrap(h, body) {
  return '<svg class="dwg" viewBox="0 0 ' + W + ' ' + h + '" role="img" aria-label="Detail drawing with dimensions in millimetres">' + body + '</svg>';
}

// ---- generic duct part: side section + end view ----
function duct(o) {
  const S = o.scale, L = o.len * S;
  const x0 = 150, cy = o.cy || 180;
  const r1o = o.od1 / 2 * S, r2o = o.od2 / 2 * S;
  const r1i = (o.od1 / 2 - o.wall) * S, r2i = (o.od2 / 2 - o.wall) * S;
  const x1 = x0 + L;
  let s = '';
  s += head(40, 34, o.title);
  s += line(x0 - 34, cy, x1 + 34, cy, 'ctr');
  const poly = (sgn) => '<polygon class="wall" points="' +
    x0 + ',' + (cy + sgn * r1o) + ' ' + x1 + ',' + (cy + sgn * r2o) + ' ' +
    x1 + ',' + (cy + sgn * r2i) + ' ' + x0 + ',' + (cy + sgn * r1i) + '"/>';
  s += poly(-1) + poly(1);
  s += line(x0, cy - r1o, x0, cy - r1i) + line(x0, cy + r1i, x0, cy + r1o);
  s += line(x1, cy - r2o, x1, cy - r2i) + line(x1, cy + r2i, x1, cy + r2o);

  (o.marks || []).forEach((m) => {
    const mx = x0 + m.at * S;
    s += line(mx, cy - r1o - 14, mx, cy + r1o + 14, 'ctr');
  });
  (o.holes || []).forEach((hl) => {
    const mx = x0 + hl.at * S, hw = hl.dia * S / 2;
    if (hl.ang === 90 || hl.ang === 270) return;
    const up = hl.ang < 90 || hl.ang > 270;
    const ro = up ? -r1o : r1o, ri = up ? -r1i : r1i;
    s += rect(mx - hw, cy + Math.min(ro, ri), hw * 2, Math.abs(ro - ri) + 0.5, 'holegap');
  });

  const topY = cy - Math.max(r1o, r2o), botY = cy + Math.max(r1o, r2o);
  s += vd(cy - r1o, cy + r1o, x0 - 54, 'Ø' + o.od1, x0 - 6);
  if (o.od2 !== o.od1) s += vd(cy - r2o, cy + r2o, x1 + 84, 'Ø' + o.od2, x1 + 6);
  if (o.bore1) s += lead(x0 + 10, cy - r1i, x0 - 20, topY - 34, 'Ø' + o.bore1 + ' bore', 'end');
  if (o.bore2) s += lead(x1 - 10, cy - r2i, x1 + 20, topY - 34, 'Ø' + o.bore2 + ' bore', 'start');

  let y = botY + 46;
  s += hd(x0, x1, y, String(o.len), botY + 10);
  (o.chain || []).forEach((c) => { y += 26; s += hd(x0 + c[0] * S, x0 + c[1] * S, y, c[2], botY + 10); });
  (o.stations || []).forEach((st) => {
    y += 26;
    s += line(x0 + st.at * S, botY + 10, x0 + st.at * S, y + 6, 'ext');
    s += '<line class="dim" x1="' + x0 + '" y1="' + y + '" x2="' + (x0 + st.at * S) + '" y2="' + y + '" marker-start="url(#da)" marker-end="url(#da)"/>';
    s += txt(x0 + st.at * S + 8, y + 4, st.at + ' · ' + st.label);
  });
  if ((o.stations || []).length) s += line(x0, botY + 10, x0, y - 20, 'ext');

  // end view
  if (o.endView !== false) {
    const R = Math.max(r1o, r2o);
    const ecx = o.ecx || Math.min(W - 46 - R - 34, x1 + 120 + R), ecy = cy;
    s += circ(ecx, ecy, R) + circ(ecx, ecy, Math.max(r1i, r2i));
    s += line(ecx - R - 16, ecy, ecx + R + 16, ecy, 'ctr') + line(ecx, ecy - R - 16, ecx, ecy + R + 16, 'ctr');
    (o.holes || []).forEach((hl) => {
      const a = (hl.ang - 90) * Math.PI / 180;
      const rr = (o.od1 / 2 - o.wall / 2) * S;
      const hx = ecx + Math.cos(a) * rr, hy = ecy + Math.sin(a) * rr;
      s += circ(hx, hy, Math.max(2.2, hl.dia * S / 2), 'hole');
      if (hl.tag) s += txt(ecx + Math.cos(a) * (R + 22), ecy + Math.sin(a) * (R + 22) + 4, hl.tag, 'dt', Math.cos(a) < -0.2 ? 'end' : (Math.cos(a) > 0.2 ? 'start' : 'middle'));
    });
    s += txt(ecx, ecy + R + 66, 'end view, looking downstream', 'lbl', 'middle');
  }
  const nb = notes(40, y + 50, o.notes || []);
  s += nb.s;
  const h = Math.max(nb.y + 14, cy + Math.max(r1o, r2o) + 100);
  return wrap(h, s);
}

const D = {};

D.rig = () => {
  let s = head(40, 34, 'Whole rig, mounting and envelope');
  const y = 120;
  s += notes(40, 70, ['The assembly drawing above carries the full station layout. These are the numbers you need to hold it on a stand.']).s;
  const rows = [
    ['Overall length', '650 mm, datum at the fan duct inlet face'],
    ['Maximum OD', '101.6 mm over the burner can and nozzle'],
    ['Clamp bands', '4 in stainless band clamps at x = 270 and x = 550'],
    ['Suggested stand straps', 'Two, around the can at x = 300 and x = 520'],
    ['Strap bolt slots', '8 × 20 mm slots, so hot steel can grow'],
    ['Thrust line', 'On the axis, 0 mm offset'],
    ['Estimated dry mass', 'About 2.7 kg in 304 stainless'],
    ['Centre of mass', 'Roughly x = 330, near the can inlet'],
  ];
  rows.forEach((r, i) => {
    s += txt(40, y + i * 26, r[0], 'lbl');
    s += txt(250, y + i * 26, r[1], 'dt');
  });
  const rn = notes(40, y + rows.length * 26 + 24, ['Click any other part in the drawing above, or in the row of buttons, to see its own detail drawing.']);
  s += rn.s;
  return wrap(rn.y + 14, s);
};

D.edf = () => {
  const S = 2.2, x0 = 150, cy = 212;
  const X = (mm) => x0 + mm * S, R = (mm) => mm * S;
  const OUT = [[0,41.1],[40,41.1],[54,55],[60,55],[60,38.1],[96,38.1],[98,39.3],[100,39.3],[102,38.1],[106,38.1]];
  const IN = [[0,37.1],[1.5,35.6],[48,35.6],[52,34.6],[106,34.6]];
  let s = head(40, 34, '3D printed fan carrier, section taken clear of the slots');
  s += line(X(-18), cy, X(124), cy, 'ctr');
  [-1, 1].forEach((sg) => {
    let p = 'M';
    OUT.forEach((o, k) => { p += (k ? 'L' : '') + X(o[0]) + ' ' + (cy + sg * R(o[1])); });
    for (let k = IN.length - 1; k >= 0; k--) p += 'L' + X(IN[k][0]) + ' ' + (cy + sg * R(IN[k][1]));
    s += path(p + 'Z', 'sheet');
    s += rect(X(0), cy + sg * R(41.1) - (sg < 0 ? 0 : R(5.5)), X(44) - X(0), R(5.5), 'hid');
    s += circ(X(30), cy + sg * R(38.4), R(1.7), 'hole');
  });
  s += vd(cy - R(55), cy + R(55), x0 - 86, 'Ø110', X(42));
  s += vd(cy - R(41.1), cy + R(41.1), x0 - 26, 'Ø82.2', X(4));
  s += vd(cy - R(38.1), cy + R(38.1), X(106) + 46, 'Ø76.2', X(104));
  s += lead(X(24), cy - R(35.6), 452, 104, 'Ø71.2 socket bore, 1.5 lead-in', 'start');
  s += lead(X(22), cy - R(41.1), 452, 136, 'slots through the wall, dashed', 'start');
  s += lead(X(30), cy - R(38.4), 452, 168, '2 × M3 set screws at z = 30', 'start');
  s += lead(X(1), cy + R(39), 452, 288, 'front face is the thrust stop', 'start');
  s += lead(X(99), cy + R(39.3), 452, 320, 'Ø78.6 bead holds the coupler', 'start');

  const by = cy + R(55) + 42;
  s += hd(X(0), X(44), by, '44 slots', cy + R(41.1) + 8);
  s += hd(X(54), X(60), by, '6', cy + R(55) + 8);
  s += hd(X(0), X(48), by + 38, '48 socket', cy + R(41.1) + 8);
  s += hd(X(0), X(106), by + 76, '106 overall', cy + R(41.1) + 8);

  const ecx = 730, R2 = R(55), r1 = R(35.6), r2 = R(41.1);
  s += circ(ecx, cy, R2) + circ(ecx, cy, r2) + circ(ecx, cy, r1);
  s += line(ecx - R2 - 14, cy, ecx + R2 + 14, cy, 'ctr') + line(ecx, cy - R2 - 14, ecx, cy + R2 + 14, 'ctr');
  [[0, 6.5], [180, 6.5], [90, 8.0]].forEach((sl) => {
    const a = (sl[0] - 90) * Math.PI / 180, hw = R(sl[1]);
    const px = (rr, off) => (ecx + Math.cos(a) * rr - Math.sin(a) * off) + ' ' + (cy + Math.sin(a) * rr + Math.cos(a) * off);
    s += path('M' + px(r1 - 2, hw) + 'L' + px(r2 + 2, hw) + 'L' + px(r2 + 2, -hw) + 'L' + px(r1 - 2, -hw), 'objt');
  });
  for (let k = 0; k < 4; k++) {
    const a = (45 + k * 90 - 90) * Math.PI / 180;
    s += circ(ecx + Math.cos(a) * R(48), cy + Math.sin(a) * R(48), R(2.6), 'hole');
  }
  s += txt(ecx, cy + R2 + 32, 'front view', 'lbl', 'middle');
  s += txt(ecx, cy + R2 + 50, 'lug slots 13 wide, wire slot 16 wide', 'lbl', 'middle');

  const nb = notes(40, by + 112, [
    'The lugs stand 5.4 mm off the Ø70.7 body, so both slots go right through the 5.5 wall rather than being recesses. The wire boss rides in the third, wider slot at 90°.',
    'Nothing screws into the lugs. Thrust pushes the bellmouth against the carrier front face, the lugs in their slots take the motor torque, and two M3 set screws stop it backing out.',
    'Check Ø70.7 with calipers and print the 14 mm gauge ring first. It carries all three slots, so it checks the lug and boss positions too.',
    'Print socket-end down, no supports, 4 perimeters, 30% infill. ASA preferred, PETG acceptable. About 161 cm³.',
  ]);
  s += nb.s;
  return wrap(nb.y + 14, s);
};

D.gasket = () => {
  const S = 2.6, cy = 170, x0 = 210;
  const r = 38.1 * S, ri = 34.6 * S, rs = 36.6 * S, rc = (38.1 + 3.5) * S;
  const X = (mm) => x0 + mm * S;
  let s = head(40, 34, 'Thermal break, silicone coupler bridges plastic to steel');
  s += line(X(-32), cy, X(196), cy, 'ctr');
  [-1, 1].forEach((sg) => {
    s += '<polygon class="sheet" points="' + X(-32) + ',' + (cy + sg * r) + ' ' + X(106) + ',' + (cy + sg * r) + ' ' + X(106) + ',' + (cy + sg * ri) + ' ' + X(-32) + ',' + (cy + sg * ri) + '"/>';
    s += '<polygon class="wall" points="' + X(126) + ',' + (cy + sg * r) + ' ' + X(196) + ',' + (cy + sg * r) + ' ' + X(196) + ',' + (cy + sg * rs) + ' ' + X(126) + ',' + (cy + sg * rs) + '"/>';
    s += line(X(106), cy + sg * r, X(106), cy + sg * ri, 'objt');
    s += line(X(126), cy + sg * r, X(126), cy + sg * rs, 'cap');
  });
  s += rect(X(78), cy - rc, X(154) - X(78), 2 * rc, 'coupler2', 5);
  [92, 140].forEach((c) => { s += rect(X(c) - 4, cy - rc - 5, 8, 2 * rc + 10, 'clamp', 2); });
  s += vd(cy - r, cy + r, X(-32) - 50, 'Ø76.2', X(-32) - 6);
  s += hd(X(106), X(126), cy + rc + 56, '20 gap', cy + rc + 8);
  s += hd(X(78), X(154), cy + rc + 92, '76 coupler', cy + rc + 8);
  s += hd(X(78), X(106), cy + rc + 128, '28', cy + rc + 8);
  s += hd(X(126), X(154), cy + rc + 128, '28', cy + rc + 8);
  s += lead(X(40), cy - r, X(34), 76, 'printed carrier spigot', 'end');
  s += lead(X(170), cy - r, X(176), 76, 'steel diffuser inlet', 'start');
  s += lead(X(92), cy - rc - 5, X(86), 112, 'clamp x = 92', 'end');
  s += lead(X(140), cy - rc - 5, X(146), 112, 'clamp x = 140', 'start');
  const gn = notes(40, cy + rc + 172, [
    'Nothing metal crosses the gap. The only path from the hot steel to the printed carrier is 20 mm of silicone, a poor conductor, so the plastic stays near ambient.',
    'The coupler also carries the fan’s thrust, so keep both clamps tight. Bolting the carrier flange to the stand takes that load off the joint entirely.',
    'Limits in order: PETG softens about 80 °C, ASA about 100 °C, the coupler about 180 °C. Feel all three after every burn, and add a stainless radiant shield round the diffuser if any gets warm.',
  ]);
  s += gn.s;
  return wrap(gn.y + 14, s);
};

D.diffuser = () => duct({
  title: 'Diffuser, 3 in to 4 in transition cone', scale: 2.4, len: 150, od1: 76.2, od2: 101.6, wall: 1.5,
  bore1: 73.2, bore2: 98.6, cy: 215, endView: false,
  notes: [
    'Half-angle 4.84°, included 9.7°. Anything over 8° half-angle separates and wastes the section.',
    'Area ratio 1.81, which takes about 100 m/s down to about 30 m/s.',
    'Flat pattern if you roll your own: sector 31.1° between radii 440 and 590.',
  ],
});

D.can = () => duct({
  title: 'Burner can, 4 in tube', scale: 1.55, len: 280, od1: 101.6, od2: 101.6, wall: 1.5,
  bore1: 98.6, cy: 190,
  holes: [
    { at: 40, dia: 12.7, ang: 180, tag: 'Ø12.7 fuel' },
    { at: 160, dia: 4.1, ang: 60, tag: 'Ø4.1' },
    { at: 160, dia: 4.1, ang: 180 },
    { at: 160, dia: 4.1, ang: 300 },
    { at: 175, dia: 10, ang: 0, tag: 'Ø10 plug' },
    { at: 265, dia: 5, ang: 90, tag: 'Ø5 TC' },
  ],
  stations: [
    { at: 40, label: 'fuel ring' }, { at: 160, label: 'flameholder' },
    { at: 175, label: 'glow plug' }, { at: 265, label: 'thermocouple' },
  ],
  notes: [
    'All stations measured from the inlet end, the end the diffuser joins.',
    'Flameholder rivets sit at 60°, 180° and 300° so none fouls the glow plug boss at 0°.',
    'Arc pitch for 120° on this tube is 106.4 mm. Mark it with a paper strip wrapped round.',
    'Bracket bolt holes 2 × Ø4.5 at stations 161 and 189, both at 0°.',
    'No holes within 20 mm of either end, where the band clamps grip.',
  ],
});

D.nozzle = () => duct({
  title: 'Nozzle, 4 in to 3.5 in reducer', scale: 2.4, len: 100, od1: 101.6, od2: 88.9, wall: 1.5,
  bore1: 98.6, bore2: 85.9, cy: 215, endView: false,
  notes: [
    'Half-angle 3.63°. Exit area 5796 mm², which is 0.76 of the can bore.',
    'Fit this last. Run the first burns with the can open.',
  ],
});

D.ring = () => {
  let s = head(40, 34, 'Fuel ring, 1/4 in copper');
  const fcx = 200, fcy = 185, S = 1.9;
  const Rm = 37.5 * S, rt = 3.18 * S;
  s += txt(fcx, 70, 'front view, looking upstream', 'lbl', 'middle');
  s += circ(fcx, fcy, Rm + rt) + circ(fcx, fcy, Rm - rt);
  s += circ(fcx, fcy, Rm, 'ctr');
  s += line(fcx - Rm - 26, fcy, fcx + Rm + 26, fcy, 'ctr') + line(fcx, fcy - Rm - 26, fcx, fcy + Rm + 26, 'ctr');
  for (let i = 0; i < 12; i++) {
    const a = (-80 + i * (300 / 11)) * Math.PI / 180;
    s += circ(fcx + Math.cos(a) * Rm, fcy + Math.sin(a) * Rm, 2.4, 'hole');
  }
  s += line(fcx, fcy + Rm, fcx, fcy + Rm + 52, 'objt');
  s += vd(fcy - Rm, fcy + Rm, fcx - Rm - 54, 'Ø75 mean', fcx - Rm - 8);
  s += lead(fcx + Math.cos(-0.35) * Rm, fcy + Math.sin(-0.35) * Rm, fcx + Rm + 30, fcy - 56, '12 × Ø1.0, facing downstream', 'start');
  s += lead(fcx, fcy + Rm + 40, fcx + Rm + 30, fcy + Rm + 40, 'stem, 90 long', 'start');

  const bx = 520, by = 140, BS = 1.25;
  s += txt(bx, 70, 'flat layout, drill before bending', 'lbl', 'start');
  s += rect(bx, by - 8, 350 * BS, 16, 'tube2', 8);
  for (let i = 0; i < 12; i++) s += circ(bx + (20 + i * 18) * BS, by, 2.4, 'hole');
  s += lead(bx + 29 * BS, by - 8, bx + 24, by - 48, '12 × Ø1.0 at 18 pitch, all on one side', 'start');
  s += hd(bx, bx + 20 * BS, by + 54, '20', by + 12);
  s += hd(bx + 20 * BS, bx + 218 * BS, by + 54, '198, twelve holes', by + 12);
  s += hd(bx + 218 * BS, bx + 350 * BS, by + 54, '132, bend and stem', by + 12);
  s += hd(bx, bx + 350 * BS, by + 100, '350 tube', by + 12);

  const sx = 520, sy = 290;
  s += txt(sx, sy, 'hole orientation at the ring', 'lbl', 'start');
  s += circ(sx + 44, sy + 34, rt * 1.6, 'cu3');
  s += '<line class="jet" x1="' + (sx + 44 + rt * 1.6) + '" y1="' + (sy + 34) + '" x2="' + (sx + 124) + '" y2="' + (sy + 34) + '" marker-end="url(#da)"/>';
  s += txt(sx + 132, sy + 38, 'sprays downstream, along the duct axis');
  s += line(sx + 44, sy + 50, sx + 44, sy + 64, 'ext') + txt(sx + 44, sy + 78, 'ring face', 'lbl', 'middle');

  const nb = notes(40, 400, [
    'Drill all twelve holes on the straight tube first, then bend to 75 mm mean diameter around a form.',
    'The hole line must finish on the face of the ring, pointing along the duct, not on its inner or outer edge.',
    'Cap the free end with a 1/4 in brass compression cap. The stem exits through the Ø12.7 bulkhead hole at the can’s 40 mm station.',
  ]);
  s += nb.s;
  return wrap(nb.y + 14, s);
};

D.holder = () => {
  let s = head(40, 34, 'Flameholder, V-gutter ring from 0.5 mm sheet');
  const fcx = 250, fcy = 185, S = 1.75;
  const Rm = 37.5 * S, Rw = 6.25 * S, Rc = 49.3 * S;
  s += txt(fcx, 70, 'front view, looking upstream', 'lbl', 'middle');
  s += circ(fcx, fcy, Rc, 'ctr');
  s += circ(fcx, fcy, Rm + Rw) + circ(fcx, fcy, Rm - Rw);
  s += line(fcx - Rc - 22, fcy, fcx + Rc + 22, fcy, 'ctr') + line(fcx, fcy - Rc - 22, fcx, fcy + Rc + 22, 'ctr');
  [60, 180, 300].forEach((dg) => {
    const a = (dg - 90) * Math.PI / 180;
    s += line(fcx + Math.cos(a) * (Rm + Rw), fcy + Math.sin(a) * (Rm + Rw), fcx + Math.cos(a) * Rc, fcy + Math.sin(a) * Rc, 'objt');
    s += circ(fcx + Math.cos(a) * (Rc - 7), fcy + Math.sin(a) * (Rc - 7), 2.2, 'hole');
  });
  s += vd(fcy - Rm - Rw, fcy + Rm + Rw, fcx - Rc - 48, 'Ø87.5', fcx - Rc - 8);
  s += lead(fcx + Math.cos(-0.6) * Rm, fcy + Math.sin(-0.6) * Rm, fcx + Rc + 28, fcy - 66, 'Ø75 mean, 12.5 wide', 'start');
  s += lead(fcx + Math.cos(0.95) * Rc, fcy + Math.sin(0.95) * Rc, fcx + Rc + 28, fcy + 70, '3 tabs at 60°, 180°, 300°', 'start');

  const vx = 560, vy = 110, VS = 4.4;
  s += txt(vx, vy - 40, 'V section, 60° included', 'lbl', 'start');
  const leg = 12.5 * VS, ax = vx + 30, ay = vy + 72;
  s += path('M' + (ax + Math.cos(-Math.PI / 6) * leg) + ' ' + (ay - Math.sin(Math.PI / 6) * leg) + 'L' + ax + ' ' + ay + 'L' + (ax + Math.cos(-Math.PI / 6) * leg) + ' ' + (ay + Math.sin(Math.PI / 6) * leg), 'objh');
  s += line(ax - 20, ay, ax + 16, ay, 'ctr') + line(ax + 52, ay, ax + leg + 28, ay, 'ctr');
  s += vd(ay - Math.sin(Math.PI / 6) * leg, ay + Math.sin(Math.PI / 6) * leg, ax + leg + 64, '12.5', ax + leg + 12);
  s += txt(ax + 24, ay + 5, '60°');
  s += lead(ax + leg * 0.6, ay - leg * 0.32, vx + 190, vy + 18, '12.5 leg, from a 25 wide strip', 'start');
  const vn = notes(vx, vy + 130, ['Vertex points upstream. The open side faces downstream, and the flame sits in that pocket.'], 60);
  s += vn.s;

  const bx = 560, by = 330, BS = 1.2;
  s += txt(bx, by - 26, 'flat strip before folding', 'lbl', 'start');
  s += rect(bx, by, 255 * BS, 25 * BS, 'sheet');
  s += line(bx, by + 12.5 * BS, bx + 255 * BS, by + 12.5 * BS, 'ctr');
  s += hd(bx, bx + 255 * BS, by + 25 * BS + 42, '255', by + 25 * BS + 8);
  s += vd(by, by + 25 * BS, bx - 32, '25', bx - 8);
  s += txt(bx + 255 * BS + 14, by + 20, 'fold line');

  const nb = notes(40, 460, [
    'Blocked area 2945 mm², which is 38.6% of the 7636 mm² bore.',
    'Tabs are 15 × 40 × 0.5, bent 90° at the 15 mm mark. Stainless rivets only, never aluminium.',
  ]);
  s += nb.s;
  return wrap(nb.y + 14, s);
};

D.igniter = () => {
  let s = head(40, 34, 'Glow plug boss, option A');
  const S = 3.2, px = 160, py = 130;
  const w = 40 * S, h = 20 * S;
  s += txt(px, 70, 'plan view', 'lbl', 'start');
  s += rect(px, py, w, h, 'steel3', 3);
  s += line(px + w / 2, py - 18, px + w / 2, py + h + 18, 'ctr') + line(px - 18, py + h / 2, px + w + 18, py + h / 2, 'ctr');
  s += circ(px + w / 2, py + h / 2, 5.5 / 2 * S, 'hole');
  [-14, 14].forEach((dd) => { s += circ(px + w / 2 + dd * S, py + h / 2, 4.5 / 2 * S, 'hole'); });
  s += hd(px, px + w, py + h + 52, '40', py + h + 10);
  s += hd(px + w / 2 - 14 * S, px + w / 2 + 14 * S, py + h + 92, '28 between bolts', py + h + 10);
  s += vd(py, py + h, px - 36, '20', px - 8);
  s += lead(px + w / 2, py + h / 2 - 5.5 / 2 * S, px + w / 2 + 34, py - 44, '1/4-32 UNF, tap drill Ø5.5', 'start');
  s += lead(px + w / 2 + 14 * S, py + h / 2 + 4.5 / 2 * S, px + w + 44, py + h + 16, '2 × Ø4.5 for M4', 'start');

  const sx = 580, sy = 140, t = 6 * S;
  s += txt(sx, 70, 'section through the boss', 'lbl', 'start');
  s += rect(sx, sy, w, t, 'steel3');
  s += rect(sx + w / 2 - 5 * S, sy + t - 4 * S, 10 * S, 4 * S, 'cbore');
  s += rect(sx, sy + t, w, 1.5 * S, 'wall');
  s += line(sx - 56, sy + t + 1.5 * S, sx + w + 30, sy + t + 1.5 * S, 'thin');
  s += txt(sx - 60, sy + t + 1.5 * S + 4, 'can wall', 'dt', 'end');
  s += vd(sy, sy + t, sx - 34, '6', sx - 8);
  s += lead(sx + w / 2 + 5 * S, sy + t - 2 * S, sx + w + 36, sy + t + 44, 'Ø10 × 4 deep counterbore', 'start');
  const sn = notes(sx, sy + 110, [
    'The counterbore lets the plug seat as close to the bore as it can. Even so the tip reaches only about 4 mm inside.',
  ], 52);
  s += sn.s;

  const ex = 160, ey = 360;
  s += txt(ex, ey, 'option B, spark electrode', 'lbl', 'start');
  s += line(ex - 26, ey + 46, ex + 210, ey + 46, 'thin');
  s += txt(ex - 32, ey + 50, 'can wall', 'dt', 'end');
  s += rect(ex + 60, ey + 34, 26, 12, 'cer', 2);
  s += line(ex + 73, ey + 16, ex + 73, ey + 98, 'elec');
  s += circ(ex + 73, ey + 98, 2.6, 'dotm');
  s += circ(ex + 110, ey + 98, 2.6, 'dotm');
  s += line(ex + 110, ey + 46, ex + 110, ey + 98, 'objt');
  s += hd(ex + 73, ex + 110, ey + 130, '3 gap', ey + 102);
  s += vd(ey + 46, ey + 98, ex + 36, '12 inside', ex + 68);
  const en = notes(ex + 300, ey - 12, [
    'Ø2 stainless rod through a ceramic insulator, tip out in the flameholder wake, with a riveted ground tab 3 mm away.',
    'Drive it with a 12 V barbecue or furnace spark module.',
  ], 58);
  s += en.s;
  return wrap(Math.max(en.y, ey + 160) + 14, s);
};

D.fuel = () => {
  let s = head(40, 34, 'Fuel train, sizes and order');
  const y = 150, bw = 150, gap = 36;
  const items = [['Tank', '20 lb upright'], ['Regulator', '0–20 psi, set 5'], ['Solenoid', 'NC 12 V, LPG'], ['Needle valve', '1/4 in metering'], ['Fuel ring', 'Ø75 in the can']];
  let x = 40;
  items.forEach((it, i) => {
    s += rect(x, y, bw, 58, 'box2', 8);
    s += txt(x + bw / 2, y + 24, it[0], 'dt', 'middle');
    s += txt(x + bw / 2, y + 43, it[1], 'lbl', 'middle');
    if (i < items.length - 1) s += '<line class="dim" x1="' + (x + bw) + '" y1="' + (y + 29) + '" x2="' + (x + bw + gap) + '" y2="' + (y + 29) + '" marker-end="url(#da)"/>';
    x += bw + gap;
  });
  s += txt(40, 100, 'Flow runs left to right. Everything downstream of the regulator is 1/4 in compression.', 'note');
  const rows = [
    ['Tube and fittings', '1/4 in (6.35 mm) compression throughout, brass'],
    ['Bulkhead hole in can', 'Ø12.7 at x = 310, at 180°'],
    ['Hose', 'Gas rated, loose loop across the thrust axis'],
    ['Kill circuit', 'Dead-man switch and e-stop in series with the solenoid'],
    ['Planned flow', '2.5 g/s at 5 psi, about 5 to 10 s per burn'],
  ];
  rows.forEach((r, i) => { s += txt(40, 268 + i * 26, r[0], 'lbl'); s += txt(250, 268 + i * 26, r[1], 'dt'); });
  s += txt(40, 268 + rows.length * 26 + 20, 'No soft solder anywhere in this path. It melts around 200 °C.', 'note');
  return wrap(268 + rows.length * 26 + 44, s);
};

const host = document.getElementById('dimdetail');
window.showDetail = function (id) {
  if (!host) return;
  const f = D[id];
  host.innerHTML = f ? f() : '';
};
})();
