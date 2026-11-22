(function () {
const SC = 1.18, X0 = 70, CY = 210;
const X = (mm) => X0 + mm * SC;
const R = (mm) => mm * SC;

const SEC = [
  { id: 'edf', name: 'Fan carrier', a: 0, b: 106, od1: 82.2, od2: 76.2, wall: 5.5 },
  { id: 'gasket', name: 'Gap', a: 106, b: 126, od1: 76.2, od2: 76.2, wall: 0 },
  { id: 'diffuser', name: 'Diffuser', a: 126, b: 276, od1: 76.2, od2: 101.6, wall: 1.5 },
  { id: 'can', name: 'Burner can', a: 276, b: 556, od1: 101.6, od2: 101.6, wall: 1.5 },
  { id: 'nozzle', name: 'Nozzle', a: 556, b: 656, od1: 101.6, od2: 88.9, wall: 1.5 },
];
const STATIONS = [
  { at: 316, label: 'Fuel ring', id: 'ring' },
  { at: 436, label: 'Flameholder', id: 'holder' },
  { at: 451, label: 'Glow plug', id: 'igniter' },
  { at: 541, label: 'Thermocouple', id: 'can' },
];

window.DIMS = {
  rig: [
    ['Datum', 'Fan carrier front face, x = 0'],
    ['Overall length', '656 mm, plus the fan guide ring in front'],
    ['Maximum OD', '110 mm at the carrier flange'],
    ['Fan carrier', 'x = 0 to 106, 3D printed'],
    ['Coupler gap', 'x = 106 to 126'],
    ['Diffuser', 'x = 126 to 276'],
    ['Burner can', 'x = 276 to 556'],
    ['Nozzle', 'x = 556 to 656'],
    ['Estimated dry mass', 'About 2.6 kg, mostly the stainless'],
  ],
  edf: [
    ['Part', '3D printed carrier, replaces the steel fan tube'],
    ['Blade diameter', '64.5 mm'],
    ['Guide ring OD', '80.5 mm, detachable, stays in front'],
    ['Housing body OD', '70.7 mm'],
    ['Across the lugs', '81.5 mm, so each lug stands 5.4 off the body'],
    ['Lug position', 'About 25 mm from the fan front face'],
    ['Wire boss', 'At 90\u00b0 to the lugs, near the rear of the body'],
    ['Motor can', '\u00d828.0 mm'],
    ['Fan overall length', '93.0 mm, duct body 50.0 mm'],
    ['Socket bore', '71.2 mm, a 0.5 slip fit on 70.7'],
    ['Socket depth', '48 mm, with a 1.5 lead-in chamfer'],
    ['Thrust stop', 'Bellmouth butts the carrier front face'],
    ['Lug slots', '2 \u00d7 13 wide, through the wall, z 0 to 44'],
    ['Wire boss slot', '16 wide, through the wall, z 0 to 44, at 90\u00b0'],
    ['Set screws', '2 \u00d7 \u00d83.4 at 45\u00b0 and 225\u00b0, z = 30'],
    ['Flange', '\u00d8110 \u00d7 6 thick at z = 54'],
    ['Flange bolts', '4 \u00d7 \u00d85.2 on a 96 bolt circle'],
    ['Spigot', '\u00d876.2 OD, to suit a 3 in coupler'],
    ['Coupler bead', '\u00d878.6 at z = 96 to 102'],
    ['Overall', '106 long, 110 across the flange'],
    ['Printed volume', 'About 161 cm\u00b3'],
    ['Material', 'ASA preferred, PETG acceptable'],
  ],
  gasket: [
    ['Gap between tubes', '20 mm, x = 100 to 120'],
    ['Coupler', '76.2 mm ID × 76 mm long'],
    ['Coupler spans', 'x = 72 to 148'],
    ['Engagement each side', '28 mm'],
    ['Hose clamps', '2, at x = 85 and x = 135'],
  ],
  diffuser: [
    ['Length', '150 mm, x = 120 to 270'],
    ['Inlet', '76.2 OD, 73.2 bore'],
    ['Outlet', '101.6 OD, 98.6 bore'],
    ['Wall', '1.5 mm'],
    ['Half-angle', '4.84°'],
    ['Included angle', '9.7°'],
    ['Area ratio', '1.81'],
  ],
  can: [
    ['Length', '280 mm, x = 270 to 550'],
    ['Tube', '101.6 OD × 1.5 wall, 98.6 bore'],
    ['Bore area', '7636 mm²'],
    ['Circumference', '319.2 mm'],
    ['Fuel feed hole', 'Ø12.7 at x = 310, 40 from inlet'],
    ['Flameholder holes', '3 × Ø4.1 at x = 430, 106.4 arc pitch'],
    ['Glow plug hole', 'Ø10 at x = 445, 175 from inlet'],
    ['Bracket bolt holes', '2 × Ø4.5 at x = 445, ±14 from centre'],
    ['Thermocouple hole', 'Ø5 at x = 535, 265 from inlet'],
    ['Keep clear', 'No holes within 20 mm of either end'],
  ],
  ring: [
    ['Ring mean diameter', '75 mm'],
    ['Ring plane', 'x = 310'],
    ['Tube', '6.35 OD (1/4 in), about 4.8 bore'],
    ['Ring circumference', '235.6 mm'],
    ['Holes', '12 × Ø1.0, facing downstream'],
    ['Hole pitch', '18 mm along the tube'],
    ['Hole span', '198 mm of the 235.6'],
    ['Stem', '90 mm straight, out through the wall'],
    ['Tube to cut', '350 mm total'],
    ['Radial position', '37.5 mm from the axis'],
  ],
  holder: [
    ['Ring mean diameter', '75 mm'],
    ['Plane', 'x = 430'],
    ['Strip', '25 × 255 × 0.5 mm'],
    ['V included angle', '60°'],
    ['Projected radial width', '12.5 mm'],
    ['Blocked area', '2945 mm², 38.6% of the bore'],
    ['Tabs', '3 × 15 × 40 × 0.5, bent 90° at 15'],
    ['Orientation', 'Vertex upstream, opening downstream'],
    ['Overlap joint', '15 mm, 2 stainless rivets'],
  ],
  igniter: [
    ['Boss', '40 × 20 × 6 mm bar'],
    ['Thread', '1/4-32 UNF, tap drill 5.5'],
    ['Counterbore', 'Ø10 × 4 deep, can side'],
    ['Bolt holes', '2 × Ø4.5, 28 mm apart'],
    ['Clearance hole in can', 'Ø10 at x = 445'],
    ['Tip reach, option A', 'About 4 mm inside the bore'],
    ['Electrode, option B', 'Ø2 mm rod, tip 12 mm in from the wall'],
    ['Spark gap, option B', '3 mm to a riveted ground tab'],
  ],
  nozzle: [
    ['Length', '100 mm, x = 550 to 650'],
    ['Inlet', '101.6 OD, 98.6 bore'],
    ['Exit', '88.9 OD, 85.9 bore'],
    ['Exit area', '5796 mm²'],
    ['Area ratio', '0.76 of the can bore'],
    ['Half-angle', '3.63°'],
    ['Wall', '1.5 mm'],
  ],
  fuel: [
    ['Tube and fittings', '1/4 in (6.35 mm) compression throughout'],
    ['Bulkhead hole in can', 'Ø12.7 at x = 310'],
    ['Regulator setting', 'Start at 5 psi'],
    ['Tank', '20 lb, about 310 dia × 450 tall'],
    ['Hose run', 'Loose loop, at right angles to the thrust axis'],
  ],
};

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

function dimH(x1, x2, y, label, cls) {
  const w = x2 - x1;
  let s = '<line class="ext" x1="' + x1 + '" y1="' + (y - 34) + '" x2="' + x1 + '" y2="' + (y + 5) + '"/>' +
          '<line class="ext" x1="' + x2 + '" y1="' + (y - 34) + '" x2="' + x2 + '" y2="' + (y + 5) + '"/>';
  if (w > 54) {
    s += '<line class="dim" x1="' + x1 + '" y1="' + y + '" x2="' + x2 + '" y2="' + y + '" marker-start="url(#da)" marker-end="url(#da)"/>';
    s += '<text class="dt ' + (cls || '') + '" x="' + ((x1 + x2) / 2) + '" y="' + (y - 6) + '" text-anchor="middle">' + esc(label) + '</text>';
  } else {
    s += '<line class="dim" x1="' + (x1 - 20) + '" y1="' + y + '" x2="' + x1 + '" y2="' + y + '" marker-start="url(#da)"/>';
    s += '<line class="dim" x1="' + x2 + '" y1="' + y + '" x2="' + (x2 + 20) + '" y2="' + y + '" marker-end="url(#da)"/>';
    s += '<text class="dt ' + (cls || '') + '" x="' + ((x1 + x2) / 2) + '" y="' + (y - 8) + '" text-anchor="middle">' + esc(label) + '</text>';
  }
  return s;
}

function build() {
  let s = '<svg id="dimsvg" class="dwg" viewBox="0 0 980 474" role="img" aria-label="Dimensioned half section of the afterburner, all sizes in millimetres">';
  s += '<defs><marker id="da" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">' +
       '<path d="M0 0L10 5L0 10z" fill="currentColor"/></marker></defs>';

  // centreline
  s += '<line class="cl" x1="' + (X(0) - 26) + '" y1="' + CY + '" x2="' + (X(656) + 36) + '" y2="' + CY + '"/>';

  // sections
  for (const sec of SEC) {
    const xa = X(sec.a), xb = X(sec.b);
    if (!sec.wall) {
      s += '<g class="sec" data-part="' + sec.id + '"><rect class="hit" x="' + xa + '" y="' + (CY - R(50)) + '" width="' + (xb - xa) + '" height="' + R(100) + '"/>';
      const rc = R(sec.od1 / 2 + 3.5);
      s += '<rect class="coupler" x="' + X(78) + '" y="' + (CY - rc) + '" width="' + (X(154) - X(78)) + '" height="' + (2 * rc) + '" rx="5"/></g>';
      continue;
    }
    const roa = R(sec.od1 / 2), rob = R(sec.od2 / 2);
    const ria = R(sec.od1 / 2 - sec.wall), rib = R(sec.od2 / 2 - sec.wall);
    s += '<g class="sec" data-part="' + sec.id + '" tabindex="0" role="button" aria-label="' + sec.name + '">';
    s += '<rect class="hit" x="' + xa + '" y="' + (CY - Math.max(roa, rob)) + '" width="' + (xb - xa) + '" height="' + (2 * Math.max(roa, rob)) + '"/>';
    s += '<polygon class="wall" points="' + xa + ',' + (CY - roa) + ' ' + xb + ',' + (CY - rob) + ' ' + xb + ',' + (CY - rib) + ' ' + xa + ',' + (CY - ria) + '"/>';
    s += '<polygon class="wall" points="' + xa + ',' + (CY + roa) + ' ' + xb + ',' + (CY + rob) + ' ' + xb + ',' + (CY + rib) + ' ' + xa + ',' + (CY + ria) + '"/>';
    s += '<line class="cap" x1="' + xa + '" y1="' + (CY - roa) + '" x2="' + xa + '" y2="' + (CY - ria) + '"/>';
    s += '<line class="cap" x1="' + xb + '" y1="' + (CY - rob) + '" x2="' + xb + '" y2="' + (CY - rib) + '"/>';
    s += '<line class="cap" x1="' + xa + '" y1="' + (CY + roa) + '" x2="' + xa + '" y2="' + (CY + ria) + '"/>';
    s += '<line class="cap" x1="' + xb + '" y1="' + (CY + rob) + '" x2="' + xb + '" y2="' + (CY + rib) + '"/>';
    s += '</g>';
  }

  // fuel ring section, flameholder, glow plug boss, thermocouple
  const rr = R(37.5), tr = R(3.18);
  s += '<g class="sec" data-part="ring"><rect class="hit" x="' + (X(316) - 10) + '" y="' + (CY - rr - 8) + '" width="20" height="' + (2 * rr + 16) + '"/>' +
       '<circle class="cu" cx="' + X(316) + '" cy="' + (CY - rr) + '" r="' + tr + '"/>' +
       '<circle class="cu" cx="' + X(316) + '" cy="' + (CY + rr) + '" r="' + tr + '"/>' +
       '<line class="cu2" x1="' + X(316) + '" y1="' + (CY + rr) + '" x2="' + X(316) + '" y2="' + (CY + R(50.8)) + '"/></g>';

  const fx = X(436), fv = R(10.8), fw = R(6.25);
  s += '<g class="sec" data-part="holder"><rect class="hit" x="' + (fx - 6) + '" y="' + (CY - rr - 14) + '" width="26" height="' + (2 * rr + 28) + '"/>';
  for (const sgn of [-1, 1]) {
    const yc = CY + sgn * rr;
    s += '<path class="steel" d="M' + fx + ' ' + yc + 'L' + (fx + fv) + ' ' + (yc - fw) + 'M' + fx + ' ' + yc + 'L' + (fx + fv) + ' ' + (yc + fw) + '"/>';
    s += '<line class="steel" x1="' + fx + '" y1="' + yc + '" x2="' + fx + '" y2="' + (CY + sgn * R(49.3)) + '"/>';
  }
  s += '</g>';

  s += '<g class="sec" data-part="igniter"><rect class="hit" x="' + (X(451) - 14) + '" y="' + (CY - R(50.8) - 24) + '" width="28" height="28"/>' +
       '<rect class="steel2" x="' + (X(451) - R(20)) + '" y="' + (CY - R(50.8) - R(6)) + '" width="' + R(40) + '" height="' + R(6) + '"/>' +
       '<line class="steel" x1="' + X(451) + '" y1="' + (CY - R(50.8)) + '" x2="' + X(451) + '" y2="' + (CY - R(45)) + '"/></g>';

  s += '<line class="steel" x1="' + X(541) + '" y1="' + (CY - R(50.8)) + '" x2="' + X(541) + '" y2="' + (CY - R(38)) + '"/>';

  // overall length
  s += dimH(X(0), X(656), 58, '656 overall', 'big');

  // diameter callouts
  const dia = [
    [X(55), CY - R(38.1), 104, 'Ø76.2'],
    [X(400), CY - R(50.8), 92, 'Ø101.6'],
    [X(650), CY - R(44.45), 118, 'Ø88.9'],
  ];
  for (const d of dia) {
    s += '<line class="ext" x1="' + d[0] + '" y1="' + d[1] + '" x2="' + d[0] + '" y2="' + (d[2] + 6) + '"/>';
    s += '<text class="dt" x="' + d[0] + '" y="' + d[2] + '" text-anchor="middle">' + d[3] + '</text>';
  }

  // section length chain
  for (const sec of SEC) s += dimH(X(sec.a), X(sec.b), 302, String(sec.b - sec.a));
  s += '<text class="lbl" x="6" y="306">sections</text>';

  // baseline station dimensions
  let y = 340;
  for (const st of STATIONS) {
    s += '<line class="ext" x1="' + X(st.at) + '" y1="' + (CY + R(52)) + '" x2="' + X(st.at) + '" y2="' + (y + 5) + '"/>';
    s += '<line class="dim" x1="' + X(0) + '" y1="' + y + '" x2="' + X(st.at) + '" y2="' + y + '" marker-start="url(#da)" marker-end="url(#da)"/>';
    s += '<text class="dt" x="' + (X(st.at) + 8) + '" y="' + (y + 4) + '">' + st.at + ' · ' + st.label + '</text>';
    y += 24;
  }
  s += '<line class="ext" x1="' + X(0) + '" y1="' + (CY + R(52)) + '" x2="' + X(0) + '" y2="' + (y - 19) + '"/>';
  s += '<text class="lbl" x="6" y="348">from datum</text>';

  s += '<text class="note" x="70" y="462">All sizes in millimetres. Drawn to scale from the datum at the fan duct inlet face. Click any part for its full dimension table.</text>';
  s += '</svg>';
  return s;
}

const host = document.getElementById('dimdraw');
if (host) {
  host.innerHTML = build();
  host.querySelectorAll('[data-part]').forEach((el) => {
    el.addEventListener('click', () => { if (window.selectPart) window.selectPart(el.dataset.part); });
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); if (window.selectPart) window.selectPart(el.dataset.part); }
    });
  });
}

const btn = document.getElementById('copydims');
if (btn) {
  btn.addEventListener('click', async () => {
    const order = ['rig', 'edf', 'gasket', 'diffuser', 'ring', 'holder', 'igniter', 'can', 'nozzle', 'fuel'];
    const names = { rig: 'Whole rig', edf: 'EDF unit', gasket: 'Thermal break', diffuser: 'Diffuser', ring: 'Fuel ring', holder: 'Flameholder', igniter: 'Igniter mount', can: 'Burner can', nozzle: 'Nozzle', fuel: 'Fuel train' };
    let out = 'EDF afterburner dimensions. All sizes in mm.\nDatum x = 0 at the fan duct inlet face.\n';
    for (const k of order) {
      out += '\n[' + names[k] + ']\n';
      for (const row of window.DIMS[k]) out += '  ' + row[0] + ': ' + row[1] + '\n';
    }
    try {
      await navigator.clipboard.writeText(out);
      btn.textContent = 'Copied';
    } catch (e) {
      btn.textContent = 'Copy blocked';
    }
    setTimeout(() => { btn.textContent = 'Copy all dimensions'; }, 1800);
  });
}
})();
