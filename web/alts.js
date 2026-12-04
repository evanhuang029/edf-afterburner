(function () {
const ALTS = [
  {
    id: 'hold',
    title: 'Flameholder',
    q: 'How do you hold a flame that travels at 0.4 m/s in air moving at 31 m/s?',
    note: 'All three work by the same trick: a blunt object sheds a wake, the gas inside the wake recirculates instead of flowing away, and that pocket of hot burnt gas becomes a pilot light that cannot blow out. What differs is how hard each is to make. Blockage has to land between 30% and 40% — below that the wake is too small to finish burning, above that the drag costs more pressure than the fan can supply.',
    opts: [
      {
        key: 'alt_hold_cross', model: 'alt_hold_cross', base: 'holder',
        name: 'Flat cruciform', status: 'build', label: 'Build this now',
        why: 'Two straight strips. No forming tools beyond a vise, and the arms reach the wall so it mounts itself.',
        nums: [['Blockage', '35.8%'], ['Strips', '2 off, 15 × 115 × 1.0–1.2 mm'], ['Flat span', '98.6 mm wall to wall'], ['Feet', '8 mm, bent 90°'], ['Blocked area', '2733 mm² of 7636']],
        make: ['Cut two 15 × 115 mm strips with a hacksaw or angle grinder.', 'Bend 8 mm at each end to 90°, same direction. Four bends, all in a vise.', 'Cross them at the centre, one rivet. Skip the half-lap.', 'Rivet the feet to the can wall at 0°, 90°, 180°, 270°.'],
        pro: ['No rolling, no V-forming', 'Self-mounting — no separate tabs', 'An arm passes the igniter at 0°, so the glow plug tip sits in its wake without any azimuth fiddling'],
        con: ['Flame spread is less even than a ring — the four quadrants have no flameholder directly above them', 'Arms grow 1.7 mm hot; two opposite foot holes must be 3 mm slots or it buckles'],
      },
      {
        key: 'alt_hold_v', model: 'alt_hold_v', base: 'holder',
        name: 'V-gutter ring', status: 'orig', label: 'Original design',
        why: 'The textbook answer and the best flame spread, but rolling a V-section into a 75 mm ring needs tooling that is not on hand.',
        nums: [['Blockage', '38.6%'], ['Strip', '25 × 255 × 0.5 mm'], ['V included angle', '60°'], ['Ring mean dia', '75 mm'], ['Projected width', '12.5 mm radial'], ['Tabs', '3 off, 15 × 40']],
        make: ['Fold the 25 mm strip along its length to a 60° V.', 'Roll that V-section into a 75 mm circle — this is the hard part, the section fights the curve.', 'Overlap 15 mm, two stainless rivets.', 'Rivet on three tabs at 60°, 180°, 300°.'],
        pro: ['Sharp trailing edges fix exactly where the flow separates, so the wake sits where you designed it', 'Every azimuth has a flameholder above it', 'Lowest drag for the blockage'],
        con: ['Rolling a folded V into a ring without a former is the whole problem', '0.5 mm is too thin — it will warp in 1300 °C gas'],
      },
      {
        key: 'alt_hold_flat', model: 'alt_hold_flat', base: 'holder',
        name: 'Flat annular ring', status: 'v2', label: 'Good v2',
        why: 'A flat disc with a hole. Two common hole saws, no bending at all, and the flame spread of the V-gutter.',
        nums: [['Blockage', '39.8%'], ['Outer', 'Ø88.9 (3½ in hole saw)'], ['Inner', 'Ø63.5 (2½ in hole saw)'], ['Band width', '12.7 mm radial'], ['Blocked area', '3040 mm² of 7636'], ['Tabs', '3 off']],
        make: ['Cut the Ø88.9 outer with a 3½ in bi-metal hole saw, slow speed and cutting oil.', 'Cut the Ø63.5 centre with a 2½ in saw.', 'Deburr both edges.', 'Rivet on three mounting tabs.'],
        pro: ['Zero bending — a flat plate normal to the flow is an excellent bluff body', 'Uniform wake all the way round, like the V-gutter', 'Blockage lands at 39.8% straight off two stock hole-saw sizes'],
        con: ['Hole-sawing stainless is slow and unpleasant', 'Back to making three mounting tabs', 'Slightly more drag than the V for the same blockage'],
      },
    ],
  },
  {
    id: 'ign',
    title: 'Igniter',
    q: 'How do you light a pocket of gas 15 mm behind the flameholder, 6–11 mm in from the wall?',
    note: 'The geometry that decides this: the can bore radius is 49.3 mm and the flameholder\'s outer edge sits at r = 43.75, so the wake starts only 5.55 mm in from the wall. Anything that reaches about 8 mm past the wall is in the recirculation zone. The original spec called for a 1/4-32 UNF plug, which is a model-engine type with the coil recessed in a cavity — that is what made this look impossible, not the distance.',
    opts: [
      {
        key: 'alt_ign_glow', model: 'alt_ign_glow', base: 'igniter',
        name: 'Diesel glow plug, M10×1', status: 'build', label: 'Chosen',
        why: 'A pencil sheath 16 mm deep puts the tip at r = 40.8, squarely in the wake. Low voltage, nothing to fabricate.',
        nums: [['Thread', 'M10×1, tap drill 9.0'], ['Fitting depth', '16 mm (target)'], ['Tip lands at', 'r = 40.8 mm'], ['Power', '11–12 V, about 13 A, 158 W'], ['Preheat', '4 s to about 1000 °C'], ['Position', 'x = 461, 15 mm downstream']],
        make: ['Tap the boss M10×1 instead of 1/4-32.', 'Stack is 6 mm boss + 1.5 mm can wall, so a 16 mm fitting depth protrudes 8.5 mm.', 'Switch 12 V through a relay or MOSFET from a 15 A supply.', 'Light, confirm flame, then cut it — these are rated for 5–20 s, not continuous duty.'],
        pro: ['A continuous ~1000 °C surface keeps trying for as long as you hold the button — this is what matters with the mixture this lean', 'No high voltage, no EMI, nothing to fabricate', 'Cheap, and stocked locally at any auto parts counter'],
        con: ['Duty-cycle limited — leave it on through a run and it burns out', 'Draws 13 A, so it needs a real supply, not a bench wall-wart'],
      },
      {
        key: 'alt_ign_model', model: null, base: 'igniter',
        name: 'Model glow plug, 1/4-32', status: 'no', label: 'Rejected',
        why: 'The coil sits recessed inside the plug body. Effectively zero protrusion, so it never reaches the wake.',
        nums: [['Thread', '1/4-32 UNF'], ['Protrusion', 'Flush to recessed'], ['Needed', 'About 8 mm'], ['Verdict', 'Cannot reach']],
        make: [],
        pro: ['Tiny, cheap, 1.5 V'],
        con: ['The heated coil is inside a cavity in the plug nose, so it heats the cavity, not the duct', 'Designed for a nitro engine combustion chamber, not a 31 m/s crossflow'],
      },
      {
        key: 'alt_ign_spark', model: 'alt_ign_spark', base: 'igniter',
        name: 'Spark electrode', status: 'no', label: 'Rejected',
        why: 'Reaches anywhere you want, but one spark deposits a few millijoules — the wrong tool for a mixture that is marginal to begin with.',
        nums: [['Electrode', 'Ø2 mm rod, tip 12 mm in'], ['Gap', '3 mm to a riveted ground tab'], ['Drive', 'Ignition coil or CDI module'], ['Energy', 'A few mJ per spark']],
        make: [],
        pro: ['Reach is a free parameter — put the gap exactly where you want it', 'High peak temperature in the kernel'],
        con: ['Needs a ceramic HV feedthrough fabricated into the can wall', 'A few millijoules once per trigger, against a glow plug that is continuously hot — with φ anywhere near 0.14 you want unlimited attempts', 'A Ø2 mm 304 rod sags and erodes at 1300 °C', 'HV noise next to the instrumentation'],
      },
    ],
  },
  {
    id: 'diff',
    title: 'Diffuser',
    q: 'How do you get 102 m/s down to about 31 m/s without the flow separating?',
    note: 'The constraint is the half-angle. Past about 8° the boundary layer detaches from the wall and the duct stops slowing the air down — you get a jet up the middle and dead gas round the edges. A longer cone is always safer, and the angle is what to buy on, not the price.',
    opts: [
      {
        key: 'alt_diff_two', model: 'alt_diff_two', base: 'diffuser',
        name: 'Two cones, 80 + 80 mm', status: 'build', label: 'As ordered',
        why: '3→3.5 then 3.5→4. Equal radial steps, so both halves come out at the same angle and there is no kink at the junction.',
        nums: [['Total length', '160 mm'], ['Half-angle', '4.54°, both halves'], ['Steps', '6.35 mm radial each'], ['Junction', 'x = 206, flow 41 m/s'], ['Area ratio', '1.81'], ['Stations aft shift', '+10 mm']],
        make: ['Check both ends are parallel before committing — a cylindrical landing makes every joint easier.', 'If slip-fitting at the junction, orient so the ~1.5 mm step faces downstream.', 'Better: butt them and sleeve the outside, so the bore stays smooth.'],
        pro: ['Gentler than the single-cone design, 4.54° against 4.84°', 'Two common sizes, easier to source than one long 3→4 cone', 'Equal lengths mean no slope discontinuity'],
        con: ['A joint lands mid-diffuser, in an adverse pressure gradient — the worst place for a step', 'One more leak path and one more chance at concentricity error', 'Pushes every station aft of it by 10 mm'],
      },
      {
        key: 'alt_diff_one', model: 'alt_diff_one', base: 'diffuser',
        name: 'Single cone, 150 mm', status: 'orig', label: 'Original design',
        why: 'One part, one angle, no mid-diffuser joint. The catch is that most stock 3→4 transitions are far too short.',
        nums: [['Length', '150 mm'], ['Half-angle', '4.84°'], ['Inlet / outlet', '76.2 → 101.6 OD'], ['Area ratio', '1.81'], ['Stations', 'x = 126 → 276']],
        make: ['Buy on length, not price.', 'A 60 mm transition gives 12° and stalls the flow — useless here.', 'A 102 mm cone gives 7.1°, which works.'],
        pro: ['Smooth bore the whole way, no step anywhere in the pressure gradient', 'One part, two joints instead of three'],
        con: ['Short stock transitions are the trap — 2.375 in is 12° and would kill the design', 'Longer 3→4 cones are harder to find than two short ones'],
      },
    ],
  },
  {
    id: 'join',
    title: 'Joining the sections',
    q: 'Four joints, only one of them in the flame. What holds them together?',
    note: 'Classifying by temperature is what collapses this problem. Only the can-to-nozzle joint at x = 566 sits downstream of the flameholder; everything forward of x = 446 is in ambient air. And a stainless band clamp is already a high-temperature part — holding exhaust together at 700–900 °C is its day job — so even the hot joint does not force welding.',
    opts: [
      {
        key: 'alt_join_band', model: null, base: null,
        name: 'Lap-joint band clamp', status: 'build', label: 'Chosen',
        why: 'Works cold and hot, needs no heat to install, and leaves every joint serviceable.',
        nums: [['Where', 'All three metal joints'], ['Overlap', '25–40 mm'], ['Temp rating', 'Exhaust duty, 700–900 °C'], ['Tools', 'A socket']],
        make: ['Needs one tube to slip inside the other.', 'Check your ends: plenty of tubing ships belled for this, plenty ships plain.', 'If they butt, sleeve the joint with a short length of larger tube and clamp both ends.'],
        pro: ['Zero welding and zero brazing on the whole assembly', 'Every joint opens, so the fuel ring and flameholder stay reachable', 'The hot slip joint absorbs the can\'s 3.8 mm of thermal growth instead of fighting it'],
        con: ['Needs slip-fitting ends', 'Seals less perfectly than a welded joint'],
      },
      {
        key: 'alt_join_vband', model: null, base: null,
        name: 'V-band clamp', status: 'v2', label: 'Nicer, needs welding',
        why: 'The purpose-built version: mating male and female rings pulled together by one band. Self-centering, which flat flanges are not.',
        nums: [['4 in kit', 'About $35–41, 304 SS'], ['Fasteners', 'One band per joint'], ['Install', 'TIG welded to the tube ends']],
        make: ['Flanges weld to the tube — about 10 minutes of shop time for all joints, $20–60 walk-in.', 'Do not buy aluminium ones: they melt at 660 °C.'],
        pro: ['Self-centering, which matters for keeping the flameholder concentric', 'One fastener instead of six', 'Quick-release — the best option if you will open joints constantly'],
        con: ['Needs welding, which is the thing being avoided', 'Wants a parallel landing, so it fits a cone end badly'],
      },
      {
        key: 'alt_join_flange', model: null, base: null,
        name: 'Flat flange + braze', status: 'no', label: 'Cold joints only',
        why: 'Handles cone ends better than a V-band, but braze strength falls away long before the filler melts.',
        nums: [['Silver braze', 'Melts 663–743 °C'], ['Service limit', 'About 400 °C'], ['Soft solder', '221 °C — never'], ['Hot joint gas', 'Up to 1300 °C']],
        make: ['A flat ring registers on the tube end and takes a fillet round the joint line — only 0.5 mm of taper across a 6 mm flange, so it seats square on a cone.', 'Black flux, not white — white plumbing flux cannot cut the chromium oxide on stainless.', 'MAP-Pro minimum; a 4 in tube is a large heat sink.'],
        pro: ['Works on a cone end, where clamps want a cylinder', 'No welder needed'],
        con: ['Fine forward of the flameholder, useless behind it', 'A butt joint has no capillary gap, so it is fillet brazing with a lot of filler and a lot of heat', 'Fluoride flux fumes need real ventilation'],
      },
      {
        key: 'alt_join_sleeve', model: null, base: null,
        name: 'Butt + external sleeve', status: 'v2', label: 'Best for the cone junction',
        why: 'Keeps the bore perfectly smooth, which matters exactly once — at the mid-diffuser joint.',
        nums: [['Bore step', 'None'], ['Sleeve', 'Short length of larger tube'], ['Clamps', 'Two per joint'], ['Heat', 'None']],
        make: ['Butt the two ends, slide a sleeve over, band-clamp each side.', 'Needs parallel ends on both parts.'],
        pro: ['No step in the bore at all — the only option that avoids disturbing the diffuser\'s pressure gradient', 'No heat, no welding'],
        con: ['Two clamps per joint instead of one', 'Adds outside diameter'],
      },
    ],
  },
];

const SC = { build: ['Build this now', 'sc-go'], orig: ['Original design', 'sc-or'], v2: ['Keep for v2', 'sc-v2'], no: ['Rejected', 'sc-no'] };
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const wrap = document.getElementById('altwrap');
if (wrap) {
  wrap.innerHTML = ALTS.map((d) => {
    const tiles = d.opts.map((o) => {
      const sc = SC[o.status] || SC.v2;
      const nums = o.nums.map((r) => '<tr><th>' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td></tr>').join('');
      const mk = o.make && o.make.length ? '<h5>How you make it</h5><ol>' + o.make.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ol>' : '';
      const btn = o.model ? '<button type="button" class="altview" data-model="' + o.model + '" data-base="' + (o.base || '') +
        '" data-name="' + esc(o.name).replace(/"/g, '&quot;') + '" data-group="' + esc(d.title) +
        '" data-why="' + esc(o.why).replace(/"/g, '&quot;') + '" data-label="' + esc(o.label || sc[0]) + '">View in 3D</button>' : '';
      return '<article class="alt ' + sc[1] + '">' +
        '<header><span class="pin">' + esc(o.label || sc[0]) + '</span><h4>' + esc(o.name) + '</h4></header>' +
        '<p class="why">' + esc(o.why) + '</p>' +
        '<table>' + nums + '</table>' + mk +
        '<h5>For</h5><ul class="pro">' + o.pro.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul>' +
        '<h5>Against</h5><ul class="con">' + o.con.map((s) => '<li>' + esc(s) + '</li>').join('') + '</ul>' +
        btn + '</article>';
    }).join('');
    return '<section class="altgroup" id="alt-' + d.id + '">' +
      '<h3>' + esc(d.title) + '</h3><p class="altq">' + esc(d.q) + '</p>' +
      '<p class="altnote">' + esc(d.note) + '</p>' +
      '<div class="altrow">' + tiles + '</div></section>';
  }).join('');

  wrap.addEventListener('click', (e) => {
    const b = e.target.closest('.altview');
    if (!b || !window.showAltModel) return;
    window.showAltModel(b.dataset.model, b.dataset.base, b.dataset);
  });

  const nav = document.getElementById('altnav');
  if (nav) {
    nav.innerHTML = ALTS.map((d) => '<button type="button" data-goto="alt-' + d.id + '">' + esc(d.title) + '</button>').join('');
    nav.addEventListener('click', (e) => {
      const b = e.target.closest('[data-goto]');
      if (b) document.getElementById(b.dataset.goto).scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
}
})();
